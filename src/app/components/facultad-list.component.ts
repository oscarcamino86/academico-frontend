import { Component, OnInit } from '@angular/core';
import { Facultad } from '../models/facultad.model';
import { FacultadService } from '../services/facultad.service';

@Component({
  selector: 'app-facultad-list',
  template: `
  <div>
    <div class="d-flex justify-content-between align-items-center">
      <h2>Facultades</h2>
      <a routerLink="/" class="btn btn-secondary">Back</a>
    </div>
    <a routerLink="/facultades/new" class="btn btn-primary mb-2">Nueva</a>
    <div *ngIf="loading">Cargando...</div>
    <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
    <table *ngIf="!loading && !error" class="table table-striped">
      <thead><tr><th>ID</th><th>Nombre</th><th>Acciones</th></tr></thead>
      <tbody>
        <tr *ngFor="let f of facultades">
          <td>{{f.facultadId}}</td>
          <td>{{f.nombre}}</td>
          <td>
            <a [routerLink]="['/facultades', f.facultadId, 'edit']" class="btn btn-sm btn-secondary">Editar</a>
            <button (click)="remove(f.facultadId)" class="btn btn-sm btn-danger">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  `
})
export class FacultadListComponent implements OnInit {
  facultades: Facultad[] = [];
  loading = false;
  error: string | null = null;
  constructor(private service: FacultadService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = null;
    this.service.list().subscribe({
      next: data => {
        console.log('Facultades GET response:', data);
        this.facultades = data;
        this.loading = false;
      },
      error: err => {
        console.error('Facultades GET error:', err);
        this.error = err?.message || 'Error al cargar facultades';
        this.loading = false;
      }
    });
  }

  remove(id?: number) {
    if (!id) return;
    if (!confirm('Eliminar?')) return;
    this.service.delete(id).subscribe(() => this.load(), err => {
      console.error('Delete error:', err);
      alert('Error al eliminar');
    });
  }
}
