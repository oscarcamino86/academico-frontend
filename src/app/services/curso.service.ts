import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from '../core/base.service';
import { Curso } from '../models/curso.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class CursoService extends BaseService<Curso> {
  constructor(http: HttpClient, api: ApiService) {
    super(http, api.cursos);
  }
}

