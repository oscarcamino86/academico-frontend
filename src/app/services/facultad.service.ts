import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Facultad } from '../models/facultad.model';
import { BaseService } from '../core/base.service';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class FacultadService extends BaseService<Facultad> {
  constructor(http: HttpClient, api: ApiService) {
    super(http, api.facultades);
  }
}
