import { Component, OnInit } from '@angular/core';
import { Carrera } from '../models/carrera.model';
import { CarreraService } from '../services/carrera.service';

@Component({
  selector: 'app-carrera-list',
  template: `
  <div class="container mt-3">
    <div class="d-flex justify-content-between align-items-center">
      <h2>Carreras</h2>
      <a routerLink="/" class="btn btn-secondary">Back</a>
    </div>
    <a routerLink="/carreras/new" class="btn btn-primary mb-2">Nueva</a>
    <table class="table table-striped">
      <thead>
        <tr><th>ID</th><th>Nombre</th><th>Duración Semestre</th><th>Facultad</th><th></th></tr>
      </thead>
      <tbody>
        <tr *ngFor="let c of carreras">
          <td>{{c.carreraId ?? c.id}}</td>
          <td>{{c.nombre}}</td>
          <td>{{c.duracionSemestres}}</td>
          <td>{{c.facultadId}}</td>
          <td>
            <a [routerLink]="['/carreras', (c.carreraId ?? c.id), 'edit']" class="btn btn-sm btn-secondary">Editar</a>
            <button (click)="remove(c.carreraId ?? c.id)" class="btn btn-sm btn-danger">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div *ngIf="error" class="alert alert-danger">{{error}}</div>
  </div>
  `
})
export class CarreraListComponent implements OnInit {
  carreras: Carrera[] = [];
  error?: string;
  constructor(private service: CarreraService) {}
  ngOnInit(): void {
    this.service.list().subscribe({ next: data => this.carreras = data, error: err => this.error = err?.message || 'Error al cargar carreras' });
  }
  remove(id?: number) {
    if (!id) return;
    this.service.delete(id).subscribe({ next: _ => this.carreras = this.carreras.filter(c => (c.carreraId ?? c.id) !== id), error: err => alert('Error al eliminar: ' + (err?.message || JSON.stringify(err))) });
  }
}
