import type { Role } from './types';

/** Route d'accueil par rôle après authentification. */
export function getHomeRouteForRole(role: Role | undefined): '/' | '/admin' | '/client' | '/driver' {
  if (role === 'Admin') return '/admin';
  if (role === 'Client') return '/client';
  return '/driver';
}

/** Rôle principal : Admin prioritaire, puis Client, puis Driver. */
export function getPrimaryRole(roles: readonly Role[] | undefined): Role {
  if (roles?.includes('Admin')) return 'Admin';
  if (roles?.includes('Client')) return 'Client';
  return 'Driver';
}