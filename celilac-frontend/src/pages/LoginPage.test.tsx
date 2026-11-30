import { render, screen } from '@testing-library/react';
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
