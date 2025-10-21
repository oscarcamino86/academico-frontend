import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  get baseUrl() {
    return environment.apiBaseUrl;
  }
  // Backend exposes facultades under /api/facultads

  // Use relative /api paths so the dev proxy can forward requests to the backend
  // In production you may want to use an absolute URL or inject a config.
  get facultades() { return `/api/facultads`; }
  get carreras() { return `/api/carreras`; }
  get cursos() { return `/api/cursos`; }
}