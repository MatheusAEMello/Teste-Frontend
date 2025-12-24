import { environment } from '../../../../environments/environment';

export enum ApiProvider {
  GOREST = 'gorest',
  PHP = 'php'
}

export interface ApiConfig {
  baseUrl: string;
  apiKey?: string;
  timeout?: number;
  provider: ApiProvider;
}

export const getApiConfig = (): ApiConfig => {
  const provider = (environment.apiProvider as ApiProvider) || ApiProvider.GOREST;
  
  return {
    baseUrl: environment.apiUrl,
    apiKey: environment.apiToken,
    timeout: environment.apiTimeout || 30000,
    provider
  };
};

export const isGoRestProvider = (): boolean => {
  return getApiConfig().provider === ApiProvider.GOREST;
};

export const isPhpProvider = (): boolean => {
  return getApiConfig().provider === ApiProvider.PHP;
};

