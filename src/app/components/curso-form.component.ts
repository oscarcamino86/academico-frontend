import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CursoService } from '../services/curso.service';

@Component({
  selector: 'app-curso-form',
  template: `
  <div class="container mt-3">
    <div class="d-flex justify-content-between align-items-center">
      <h2>{{editing ? 'Editar' : 'Nuevo'}} Curso</h2>
      <a routerLink="/" class="btn btn-secondary">Back</a>
    </div>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div class="mb-3"><label class="form-label">Nombre</label><input formControlName="nombre" class="form-control" /></div>
      <div class="mb-3"><label class="form-label">Código</label><input formControlName="codigo" class="form-control" /></div>
      <div class="mb-3"><label class="form-label">Créditos</label><input formControlName="creditos" type="number" class="form-control" /></div>
      <div class="mb-3"><label class="form-label">Carrera ID</label><input formControlName="carreraId" type="number" class="form-control" /></div>
      <button class="btn btn-primary" type="submit">Guardar</button>
      <a class="btn btn-secondary ms-2" routerLink="/cursos">Cancelar</a>
    </form>
  </div>
  `
})
export class CursoFormComponent implements OnInit {
  form: FormGroup; editing=false; id?: number;
  constructor(private fb: FormBuilder, private service: CursoService, private route: ActivatedRoute, private router: Router){
    this.form = this.fb.group({ nombre: ['', Validators.required], codigo: [''], creditos: [''], carreraId: [''] });
  }
  ngOnInit(): void {
    this.route.params.subscribe(p=>{ if(p['id']) { this.editing=true; this.id=+p['id']; this.service.get(this.id).subscribe(c=>this.form.patchValue(c)); } });
  }
  submit(){ if(this.form.invalid) return; const val=this.form.value; if(this.editing && this.id){ const payload={...val, cursoId: this.id}; this.service.update(this.id, payload).subscribe({ next:_=>this.router.navigate(['/cursos']), error:err=>alert('Error al actualizar: '+(err?.message||JSON.stringify(err))) }); } else { this.service.create(val).subscribe({ next:_=>this.router.navigate(['/cursos']), error:err=>alert('Error al crear: '+(err?.message||JSON.stringify(err))) }); } }
}
