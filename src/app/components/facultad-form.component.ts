import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacultadService } from '../services/facultad.service';

@Component({
  selector: 'app-facultad-form',
  template: `
  <div>
    <h2>{{editing ? 'Editar' : 'Nueva'}} Facultad</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div class="mb-3">
        <label class="form-label">Nombre</label>
        <input formControlName="nombre" class="form-control" />
      </div>
      <div class="mb-3">
        <label class="form-label">Descripción</label>
        <input formControlName="descripcion" class="form-control" />
      </div>
  <button class="btn btn-primary" type="submit">Guardar</button>
  <a class="btn btn-secondary ms-2" routerLink="/">Back</a>
    </form>
  </div>
  `
})
export class FacultadFormComponent implements OnInit {
  form: FormGroup;
  editing = false;
  id?: number;

  constructor(
    private fb: FormBuilder,
    private service: FacultadService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['']
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(p => {
      if (p['id']) {
        this.editing = true;
        this.id = +p['id'];
        this.service.get(this.id).subscribe(f => {
          // backend returns facultadId; patch form with matching fields
          this.form.patchValue({
            nombre: (f as any).nombre,
            descripcion: (f as any).descripcion
          });
        });
      }
    });
  }

  submit() {
    if (this.form.invalid) return;
    const val = this.form.value;
    if (this.editing && this.id) {
      // include facultadId in payload in case backend expects it in body
      const payload = { ...val, facultadId: this.id };
      this.service.update(this.id, payload).subscribe({
        next: res => {
          console.log('Update response:', res);
          this.router.navigate(['/facultades']);
        },
        error: err => {
          console.error('Update error:', err);
          alert('Error al actualizar: ' + (err?.message || JSON.stringify(err)));
        }
      });
    } else {
      this.service.create(val).subscribe({
        next: _ => this.router.navigate(['/facultades']),
        error: err => {
          console.error('Create error:', err);
          alert('Error al crear: ' + (err?.message || JSON.stringify(err)));
        }
      });
    }
  }
}
