import { CONFIG } from '@/config';
import { ApiAuthService } from './ApiAuthService';
import { LocalAuthService } from './LocalAuthService';
import type { AuthService } from './types';

export * from './types';

export const authService: AuthService =
  CONFIG.AUTH_PROVIDER === 'api' ? new ApiAuthService(CONFIG.API_BASE_URL) : new LocalAuthService();
