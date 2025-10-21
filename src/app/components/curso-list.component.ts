import { Component, OnInit } from '@angular/core';
import { Curso } from '../models/curso.model';
import { CursoService } from '../services/curso.service';

@Component({
  selector: 'app-curso-list',
  template: `
  <div class="container mt-3">
    <div class="d-flex justify-content-between align-items-center">
      <h2>Cursos</h2>
      <a routerLink="/" class="btn btn-secondary">Back</a>
    </div>
    <a routerLink="/cursos/new" class="btn btn-primary mb-2">Nuevo</a>
    <table class="table table-striped">
      <thead>
        <tr><th>ID</th><th>Nombre</th><th>Código</th><th>Créditos</th><th>Carrera</th><th></th></tr>
      </thead>
      <tbody>
        <tr *ngFor="let c of cursos">
          <td>{{c.cursoId ?? c.id}}</td>
          <td>{{c.nombre}}</td>
          <td>{{c.codigo}}</td>
          <td>{{c.creditos}}</td>
          <td>{{c.carreraId}}</td>
          <td>
            <a [routerLink]="['/cursos', (c.cursoId ?? c.id), 'edit']" class="btn btn-sm btn-secondary">Editar</a>
            <button (click)="remove(c.cursoId ?? c.id)" class="btn btn-sm btn-danger">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div *ngIf="error" class="alert alert-danger">{{error}}</div>
  </div>
  `
})
export class CursoListComponent implements OnInit {
  cursos: Curso[] = [];
  error?: string;
  constructor(private service: CursoService) {}
  ngOnInit(): void { this.service.list().subscribe({ next: data => this.cursos = data, error: err => this.error = err?.message || 'Error al cargar cursos' }); }
  remove(id?: number) { if (!id) return; this.service.delete(id).subscribe({ next: _ => this.cursos = this.cursos.filter(c => (c.cursoId ?? c.id) !== id), error: err => alert('Error al eliminar: ' + (err?.message || JSON.stringify(err))) }); }
}
