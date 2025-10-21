import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from '../core/base.service';
import { Carrera } from '../models/carrera.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class CarreraService extends BaseService<Carrera> {
  constructor(http: HttpClient, api: ApiService) {
    super(http, api.carreras);
  }
}

