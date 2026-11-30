import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AxiosError, type AxiosAdapter } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { API_BASE_URL, apiClient } from '../api/apiClient';
import { LoginPage } from './LoginPage';

// Resposta de sucesso, como o axios a entrega.
function succeedWith(data: unknown = {}): AxiosAdapter {
  return async (config) => ({ data, status: 200, statusText: 'OK', headers: {}, config });
}

// Troca somente o transporte nos testes do bloco que a chama: nenhuma requisição sai da máquina.
function fakeTransport(data: unknown = {}) {
  const transport = vi.fn<AxiosAdapter>(succeedWith(data));
  const originalAdapter = apiClient.defaults.adapter;

  beforeEach(() => {
    transport.mockClear();
    apiClient.defaults.adapter = transport;
  });

  afterEach(() => {
    apiClient.defaults.adapter = originalAdapter;
  });

  return transport;
}

// Falha como o axios a entrega: um erro, com a resposta somente quando há código.
function failWith(status?: number): AxiosAdapter {
  return async (config) => {
    const response =
      status === undefined ? undefined : { data: {}, status, statusText: '', headers: {}, config };
    throw new AxiosError('falha simulada', undefined, config, undefined, response);
  };
}

// Segura o resultado do pedido até o teste liberá-lo.
function holdUntilReleased(outcome: AxiosAdapter) {
  let release = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const adapter: AxiosAdapter = async (config) => {
    await gate;
    return outcome(config);
  };
  return { adapter, release: () => release() };
}

// Abre a tela, preenche e clica em "Entrar". Texto vazio deixa o campo sem preencher.
async function fillAndSubmit(email: string, password: string) {
  const user = userEvent.setup();
  render(<LoginPage />);

  if (email) await user.type(screen.getByLabelText('E-mail'), email);
  if (password) await user.type(screen.getByLabelText('Senha'), password);
  await user.click(screen.getByRole('button', { name: 'Entrar' }));

  return user;
}

// Uma volta do laço de eventos, para o pedido e a resposta serem tratados.
const nextTurn = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('Formulário de login (F02)', () => {
  it('should show the e-mail and password fields and the submit button (CA02)', () => {
    render(<LoginPage />);

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute('type', 'submit');
  });
});

describe('UC18 — envio do login (F06)', () => {
  const transport = fakeTransport();
  let submitted: Event | undefined;
  const watchSubmit = (event: Event) => {
    submitted = event;
  };

  beforeEach(() => {
    submitted = undefined;
    // No documento, o evento chega depois do tratamento feito pela tela.
    document.addEventListener('submit', watchSubmit);
  });

  afterEach(() => {
    document.removeEventListener('submit', watchSubmit);
  });

  it('should send the credentials when the filled form is submitted (CA06)', async () => {
    // Gerada na execução; os espaços das pontas devem seguir como digitados (RN01).
    const password = ` ${crypto.randomUUID()} `;

    await fillAndSubmit('pessoa@exemplo.com', password);

    expect(transport).toHaveBeenCalledOnce();
    const [request] = transport.mock.calls[0];
    expect(request.method).toBe('post');
    // Sem endereço definido, a comparação seguinte passaria com os dois valores ausentes.
    expect(API_BASE_URL).toBeDefined();
    expect(request.baseURL).toBe(API_BASE_URL);
    expect(request.url).toBe('/auth/login');
    expect(JSON.parse(request.data as string)).toStrictEqual({
      email: 'pessoa@exemplo.com',
      password,
    });
    // Envio cancelado no navegador: a página não é recarregada.
    expect(submitted?.defaultPrevented).toBe(true);
  });
});

describe('UC18 — resposta do login no console (F12)', () => {
  // Dados fictícios; o token é gerado na execução.
  const response = {
    access_token: crypto.randomUUID(),
    user: {
      id: crypto.randomUUID(),
      name: 'Pessoa de Teste',
      email: 'resposta@exemplo.com',
      role: 'user',
    },
  };
  const transport = fakeTransport(response);
  const methods = ['log', 'info', 'debug', 'warn', 'error', 'trace', 'dir', 'table'] as const;
  let consoleSpies: { mock: { calls: unknown[][] }; mockRestore: () => void }[] = [];
  // Tudo o que foi passado a qualquer método do console.
  const written = () => consoleSpies.flatMap((spy) => spy.mock.calls.flat());

  beforeEach(() => {
    consoleSpies = methods.map((method) => vi.spyOn(console, method).mockImplementation(() => {}));
  });

  afterEach(() => {
    consoleSpies.forEach((spy) => spy.mockRestore());
    vi.unstubAllEnvs();
  });

  async function submitFilledForm() {
    await fillAndSubmit('pessoa@exemplo.com', crypto.randomUUID());
    await waitFor(() => expect(transport).toHaveBeenCalledOnce());
    await nextTurn();
  }

  it('should write the login response to the console when running in development (CA17)', async () => {
    vi.stubEnv('DEV', true);

    await submitFilledForm();

    expect(written()).toContainEqual(response);
  });

  it('should not write the login response when running outside development (CA17)', async () => {
    vi.stubEnv('DEV', false);

    await submitFilledForm();

    const text = JSON.stringify(written());
    expect(text).not.toContain(response.access_token);
    expect(text).not.toContain(response.user.id);
    expect(text).not.toContain(response.user.name);
    expect(text).not.toContain(response.user.email);
  });
});

describe('UC18 — campos obrigatórios na tela (F07)', () => {
  const transport = fakeTransport();

  // Gerada na execução, para não haver senha escrita no código.
  const filled = crypto.randomUUID();

  // Cada caso informa o que é digitado no e-mail e na senha.
  it.each([
    ['e-mail vazio', '', filled],
    ['e-mail só com espaços', '   ', filled],
    ['senha vazia', 'pessoa@exemplo.com', ''],
    ['senha só com espaços', 'pessoa@exemplo.com', '   '],
    ['os dois vazios', '', ''],
  ])(
    'should show a required fields message when a field is blank (CA07): %s',
    async (_case, email, password) => {
      await fillAndSubmit(email, password);
      // Dá tempo de um pedido indevido chegar ao transporte.
      await nextTurn();

      // As duas conferências são avaliadas mesmo que a primeira falhe.
      expect.soft(screen.queryByText('Preencha todos os campos')).toBeInTheDocument();
      expect.soft(transport).not.toHaveBeenCalled();
    },
  );

  it('should not show the required fields message when both fields are filled (CA07)', async () => {
    await fillAndSubmit('pessoa@exemplo.com', filled);
    await nextTurn();

    expect(screen.queryByText('Preencha todos os campos')).not.toBeInTheDocument();
  });
});

describe('UC18 — recusa do login na tela (F08)', () => {
  const transport = fakeTransport();

  // Gerada na execução, para não haver senha escrita no código.
  const filled = crypto.randomUUID();

  it('should show an invalid credentials message when the login is refused (CA08)', async () => {
    transport.mockImplementationOnce(failWith(401));

    await fillAndSubmit('pessoa@exemplo.com', filled);

    expect(await screen.findByText('E-mail ou senha inválidos')).toBeInTheDocument();
    expect(transport).toHaveBeenCalledOnce();
  });

  // Só o 401 é recusa (ADR-004). A mensagem das demais falhas é da F10.
  it.each([
    ['pedido inválido', 400],
    ['erro interno', 500],
    ['sem resposta', undefined],
  ])(
    'should not show the invalid credentials message when the failure is not a refusal (CA08): %s',
    async (_case, status) => {
      transport.mockImplementationOnce(failWith(status));

      await fillAndSubmit('pessoa@exemplo.com', filled);
      await nextTurn();

      expect(transport).toHaveBeenCalledOnce();
      expect(screen.queryByText('E-mail ou senha inválidos')).not.toBeInTheDocument();
    },
  );
});

describe('UC18 — botão durante o envio (F09)', () => {
  const transport = fakeTransport();

  // Gerada na execução, para não haver senha escrita no código.
  const filled = crypto.randomUUID();

  it.each([
    ['até a resposta', succeedWith()],
    ['até a recusa', failWith(401)],
    ['até a falha sem resposta', failWith()],
  ])('should disable the button when a login request is pending (CA09): %s', async (_case, outcome) => {
    const held = holdUntilReleased(outcome);
    transport.mockImplementationOnce(held.adapter);

    const user = await fillAndSubmit('pessoa@exemplo.com', filled);
    const button = screen.getByRole('button');

    // Enquanto o pedido não termina.
    expect.soft(button).toBeDisabled();
    expect.soft(button).toHaveTextContent(/^Entrando\.\.\.$/);
    // Nova tentativa pelo teclado: nada é enviado de novo.
    await user.type(screen.getByLabelText('Senha'), '{Enter}');
    await nextTurn();
    expect.soft(transport).toHaveBeenCalledOnce();

    held.release();

    // Depois que ele termina.
    await waitFor(() => expect(button).toBeEnabled());
    await waitFor(() => expect(button).toHaveTextContent(/^Entrar$/));
  });

  it('should keep the button enabled when the form is not sent (CA09)', async () => {
    await fillAndSubmit('', '');

    const button = screen.getByRole('button');
    expect(button).toBeEnabled();
    expect(button).toHaveTextContent(/^Entrar$/);
  });
});

describe('UC18 — limpeza do erro no novo envio (F11)', () => {
  const transport = fakeTransport();

  // Gerada na execução, para não haver senha escrita no código.
  const filled = crypto.randomUUID();

  // Cada função leva a tela a uma mensagem de erro, com os dois campos prontos para um novo envio.
  async function reachRefusal() {
    transport.mockImplementationOnce(failWith(401));
    const user = await fillAndSubmit('pessoa@exemplo.com', filled);
    await screen.findByText('E-mail ou senha inválidos');
    return user;
  }

  async function reachBlankFields() {
    const user = await fillAndSubmit('', '');
    await user.type(screen.getByLabelText('E-mail'), 'pessoa@exemplo.com');
    await user.type(screen.getByLabelText('Senha'), filled);
    return user;
  }

  it.each([
    ['depois da recusa', reachRefusal, 'E-mail ou senha inválidos'],
    ['depois do aviso de campos obrigatórios', reachBlankFields, 'Preencha todos os campos'],
  ])(
    'should clear the previous error when the form is submitted again (CA11): %s',
    async (_case, reachError, message) => {
      const user = await reachError();
      expect(screen.getByText(message)).toBeInTheDocument();
      const held = holdUntilReleased(succeedWith());
      transport.mockImplementationOnce(held.adapter);

      await user.click(screen.getByRole('button', { name: 'Entrar' }));

      // Some já no envio, antes de qualquer resposta.
      expect.soft(screen.queryByText(message)).not.toBeInTheDocument();

      held.release();

      await waitFor(() => expect(screen.getByRole('button')).toBeEnabled());
      expect.soft(screen.queryByText(message)).not.toBeInTheDocument();
    },
  );

  it('should keep the error while the form is not submitted again (CA11)', async () => {
    const user = await reachRefusal();

    await user.type(screen.getByLabelText('E-mail'), 'x');
    await user.type(screen.getByLabelText('Senha'), 'x');

    expect(screen.getByText('E-mail ou senha inválidos')).toBeInTheDocument();
  });
});

describe('UC18 — API indisponível na tela (F10)', () => {
  const transport = fakeTransport();

  // Gerada na execução, para não haver senha escrita no código.
  const filled = crypto.randomUUID();
  const unavailable = 'Não foi possível entrar. Tente novamente.';

  it.each([
    ['sem resposta', undefined],
    ['pedido inválido', 400],
    ['erro interno', 500],
    ['serviço indisponível', 503],
  ])('should show an unavailability message when the API fails (CA10): %s', async (_case, status) => {
    transport.mockImplementationOnce(failWith(status));

    const user = await fillAndSubmit('pessoa@exemplo.com', filled);

    expect(await screen.findByText(unavailable)).toBeInTheDocument();
    // É possível enviar de novo.
    await user.click(screen.getByRole('button', { name: 'Entrar' }));
    await nextTurn();
    expect(transport).toHaveBeenCalledTimes(2);
  });

  it.each([
    ['sucesso', succeedWith()],
    ['recusa', failWith(401)],
  ])(
    'should not show the unavailability message when the API answers the login (CA10): %s',
    async (_case, outcome) => {
      transport.mockImplementationOnce(outcome);

      await fillAndSubmit('pessoa@exemplo.com', filled);
      await nextTurn();

      expect(transport).toHaveBeenCalledOnce();
      expect(screen.queryByText(unavailable)).not.toBeInTheDocument();
    },
  );
});
