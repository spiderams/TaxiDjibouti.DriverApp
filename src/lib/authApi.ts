import { API_BASE_URL } from './config';
import type { AuthResponse } from './types';

/** Erreur HTTP renvoyée par l'API d'authentification. */
export class AuthApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'AuthApiError';
  }
}

/** Connecte un utilisateur avec son numéro de téléphone et son mot de passe. */
export async function login(phoneNumber: string, password: string): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
    },
    body: JSON.stringify({ phoneNumber, password }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new AuthApiError(response.status, message || response.statusText);
  }

  return (await response.json()) as AuthResponse;
}
