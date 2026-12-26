import { CONFIG } from '@/config';
import { FirebaseAuthService } from './FirebaseAuthService';
import { LocalAuthService } from './LocalAuthService';
import type { AuthService } from './types';

export * from './types';

export const authService: AuthService = CONFIG.CLOUD ? new FirebaseAuthService() : new LocalAuthService();
