import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export abstract class BaseService<T> {
  protected constructor(protected http: HttpClient, protected baseUrl: string) {}

  list(params?: any): Observable<T[]> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(k => httpParams = httpParams.set(k, params[k]));
    }
    // Accept either an array response or an object { value: T[] }
    return this.http.get<any>(this.baseUrl, { params: httpParams }).pipe(
      map((res: any) => {
        if (Array.isArray(res)) return res as T[];
        if (res && Array.isArray(res.value)) return res.value as T[];
        // fallback: try to find first array property
        const arr = Object.values(res).find(v => Array.isArray(v));
        return (arr as T[]) || [];
      })
    );
  }

  get(id: number): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${id}`);
  }

  create(entity: T): Observable<T> {
    return this.http.post<T>(this.baseUrl, entity);
  }

  update(id: number, entity: T): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${id}`, entity);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}