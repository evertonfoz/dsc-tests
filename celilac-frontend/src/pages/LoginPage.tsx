import { isAxiosError } from 'axios';
import { type SubmitEvent, useState } from 'react';

import { login } from '../api/authService';

// Envia as credenciais à API. O JWT recebido não é guardado (RN03 do UC18).
export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Sem isto, o navegador recarregaria a página (CA06).
    event.preventDefault();
    // Um novo envio apaga o erro anterior (CA11).
    setErrorMessage('');
    // Vazio ou só com espaços: nada é enviado (CA07). A senha não é alterada (RN01).
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Preencha todos os campos');
      return;
    }
    // Bloqueia o botão até o pedido terminar (CA09).
    setLoading(true);
    try {
      const response = await login({ email, password });
      // A resposta traz o token: só em desenvolvimento (CA17, ADR-009).
      if (import.meta.env.DEV) {
        console.log(response);
      }
    } catch (error) {
      // Só o 401 é recusa (CA08). Qualquer outra falha é indisponibilidade (CA10, ADR-004).
      if (isAxiosError(error) && error.response?.status === 401) {
        setErrorMessage('E-mail ou senha inválidos');
      } else {
        setErrorMessage('Não foi possível entrar. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Login</h1>

        <p>
          Informe suas credenciais para acessar o dashboard.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            E-mail
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              placeholder="Sua senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {errorMessage && <p className="error">{errorMessage}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </section>
    </main>
  );
}
