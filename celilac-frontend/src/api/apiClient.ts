import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Instância única para as chamadas à API.
// Sem resposta em 10 segundos, o pedido falha (CA20, ADR-006).
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000,
});
