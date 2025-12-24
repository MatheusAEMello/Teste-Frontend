import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { isGoRestProvider } from '../infrastructure/config/api.config';
import { getApiConfig } from '../infrastructure/config/api.config';

export const httpInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const headers: { [key: string]: string } = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  const config = getApiConfig();
  const isGoRestRequest = isGoRestProvider() && req.url.includes(config.baseUrl);
  
  if (isGoRestRequest && config.apiKey) {
    headers['Authorization'] = `Bearer ${config.apiKey}`;
  }

  const clonedRequest = req.clone({
    setHeaders: headers
  });

  return next(clonedRequest);
};

