import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { apiClient } from '../../api/apiClient';
import { LoginPage } from '../../pages/LoginPage';
import { type SilentServer, startSilentServer } from './silentServer';

const UNAVAILABLE = 'Não foi possível entrar. Tente novamente.';

describe('UC18 — pedido sem resposta (F15)', () => {
  const originalBaseURL = apiClient.defaults.baseURL;
  let server: SilentServer;

  beforeAll(async () => {
    server = await startSilentServer();
  });

  afterAll(async () => {
    await server.close();
  });

  // O transporte é o verdadeiro, porque é nele que o prazo existe. Só o endereço muda.
  beforeEach(() => {
    apiClient.defaults.baseURL = server.url;
  });

  afterEach(() => {
    vi.useRealTimers();
    apiClient.defaults.baseURL = originalBaseURL;
  });

  it('should show an unavailability message when the API does not answer in 10 seconds (CA20)', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByLabelText('E-mail'), 'pessoa@exemplo.com');
    await user.type(screen.getByLabelText('Senha'), crypto.randomUUID());

    // O relógio passa a ser controlado só depois de preencher: antes disso, o teste trava.
    vi.useFakeTimers();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));
    });
    await act(() => server.requestArrived);

    // Um milissegundo antes do prazo, a tela ainda espera.
    await act(() => vi.advanceTimersByTimeAsync(9_999));
    expect(screen.getByRole('button', { name: 'Entrando...' })).toBeDisabled();
    expect(screen.queryByText(UNAVAILABLE)).not.toBeInTheDocument();

    // No prazo, ela desiste, avisa e permite enviar de novo.
    await act(() => vi.advanceTimersByTimeAsync(1));
    expect(screen.queryByText(UNAVAILABLE)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled();
  });
});
