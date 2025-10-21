import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CarreraService } from '../services/carrera.service';

@Component({
  selector: 'app-carrera-form',
  template: `
  <div class="container mt-3">
    <div class="d-flex justify-content-between align-items-center">
      <h2>{{editing ? 'Editar' : 'Nueva'}} Carrera</h2>
      <a routerLink="/" class="btn btn-secondary">Back</a>
    </div>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div class="mb-3">
        <label class="form-label">Nombre</label>
        <input formControlName="nombre" class="form-control" />
      </div>
      <div class="mb-3">
        <label class="form-label">Duración Semestre</label>
        <input formControlName="duracionSemestres" type="number" class="form-control" />
      </div>
      <div class="mb-3">
        <label class="form-label">Facultad ID</label>
        <input formControlName="facultadId" class="form-control" type="number" />
      </div>
      <button class="btn btn-primary" type="submit">Guardar</button>
      <a class="btn btn-secondary ms-2" routerLink="/carreras">Cancelar</a>
    </form>
  </div>
  `
})
export class CarreraFormComponent implements OnInit {
  form: FormGroup;
  editing = false;
  id?: number;
  constructor(private fb: FormBuilder, private service: CarreraService, private route: ActivatedRoute, private router: Router) {
  this.form = this.fb.group({ nombre: ['', Validators.required], duracionSemestres: [''], facultadId: [''] });
  }
  ngOnInit(): void {
    this.route.params.subscribe(p => {
      if (p['id']) { this.editing = true; this.id = +p['id']; this.service.get(this.id).subscribe(c => this.form.patchValue(c)); }
    });
  }
  submit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    if (this.editing && this.id) {
      const payload = { ...val, carreraId: this.id };
      this.service.update(this.id, payload).subscribe({ next: _ => this.router.navigate(['/carreras']), error: err => alert('Error al actualizar: ' + (err?.message || JSON.stringify(err))) });
    } else {
      this.service.create(val).subscribe({ next: _ => this.router.navigate(['/carreras']), error: err => alert('Error al crear: ' + (err?.message || JSON.stringify(err))) });
    }
  }
}
