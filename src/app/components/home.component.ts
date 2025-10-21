import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
  <div class="container mt-4">
    <h1>Administración Académica</h1>
    <div class="d-flex gap-2 mt-3">
        <a routerLink="/facultades" class="btn btn-primary">Facultades</a>
        <a routerLink="/carreras" class="btn btn-primary">Carreras</a>
        <a routerLink="/cursos" class="btn btn-primary">Cursos</a>
    </div>
  </div>
  `
})
export class HomeComponent {}
