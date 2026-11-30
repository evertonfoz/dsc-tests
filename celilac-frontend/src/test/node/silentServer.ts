// Servidor local que recebe o pedido e nunca responde, para testar o prazo de espera.
// Usa recursos do Node: esta pasta é compilada por tsconfig.nodetest.json.
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';

export interface SilentServer {
  url: string;
  // Resolvida quando o primeiro pedido chega.
  requestArrived: Promise<void>;
  close: () => Promise<void>;
}

export async function startSilentServer(): Promise<SilentServer> {
  let signalArrival = () => {};
  const requestArrived = new Promise<void>((resolve) => {
    signalArrival = resolve;
  });

  // Nenhuma resposta é escrita.
  const server = createServer(() => signalArrival());
  // Porta 0: o sistema escolhe uma livre. Somente a própria máquina alcança o endereço.
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${port}`,
    requestArrived,
    close: () =>
      new Promise<void>((resolve) => {
        server.closeAllConnections();
        server.close(() => resolve());
      }),
  };
}
