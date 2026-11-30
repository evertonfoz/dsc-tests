import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { AxiosAdapter } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { API_BASE_URL, apiClient } from '../api/apiClient';
import { LoginPage } from './LoginPage';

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
  // Troca somente o transporte: nenhuma requisição sai da máquina.
  const transport = vi.fn<AxiosAdapter>(async (config) => ({
    data: {},
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  }));
  const originalAdapter = apiClient.defaults.adapter;
  let submitted: Event | undefined;
  const watchSubmit = (event: Event) => {
    submitted = event;
  };

  beforeEach(() => {
    transport.mockClear();
    submitted = undefined;
    apiClient.defaults.adapter = transport;
    // No documento, o evento chega depois do tratamento feito pela tela.
    document.addEventListener('submit', watchSubmit);
  });

  afterEach(() => {
    apiClient.defaults.adapter = originalAdapter;
    document.removeEventListener('submit', watchSubmit);
  });

  it('should send the credentials when the filled form is submitted (CA06)', async () => {
    // Gerada na execução; os espaços das pontas devem seguir como digitados (RN01).
    const password = ` ${crypto.randomUUID()} `;
    const user = userEvent.setup();
    render(<LoginPage />);

    await user.type(screen.getByLabelText('E-mail'), 'pessoa@exemplo.com');
    await user.type(screen.getByLabelText('Senha'), password);
    await user.click(screen.getByRole('button', { name: 'Entrar' }));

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
  const transport = vi.fn<AxiosAdapter>(async (config) => ({
    data: response,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  }));
  const originalAdapter = apiClient.defaults.adapter;
  const methods = ['log', 'info', 'debug', 'warn', 'error', 'trace', 'dir', 'table'] as const;
  let consoleSpies: { mock: { calls: unknown[][] }; mockRestore: () => void }[] = [];
  // Tudo o que foi passado a qualquer método do console.
  const written = () => consoleSpies.flatMap((spy) => spy.mock.calls.flat());

  beforeEach(() => {
    transport.mockClear();
    apiClient.defaults.adapter = transport;
    consoleSpies = methods.map((method) => vi.spyOn(console, method).mockImplementation(() => {}));
  });

  afterEach(() => {
    apiClient.defaults.adapter = originalAdapter;
    consoleSpies.forEach((spy) => spy.mockRestore());
    vi.unstubAllEnvs();
  });

  async function submitFilledForm() {
    const user = userEvent.setup();
    render(<LoginPage />);

    await user.type(screen.getByLabelText('E-mail'), 'pessoa@exemplo.com');
    await user.type(screen.getByLabelText('Senha'), crypto.randomUUID());
    await user.click(screen.getByRole('button', { name: 'Entrar' }));
    await waitFor(() => expect(transport).toHaveBeenCalledOnce());
    // Uma volta do laço de eventos, para a tela tratar a resposta recebida.
    await new Promise((resolve) => setTimeout(resolve, 0));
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
