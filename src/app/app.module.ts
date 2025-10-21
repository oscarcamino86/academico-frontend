import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { FacultadListComponent } from './components/facultad-list.component';
import { FacultadFormComponent } from './components/facultad-form.component';
import { HomeComponent } from './components/home.component';
import { CarreraListComponent } from './components/carrera-list.component';
import { CarreraFormComponent } from './components/carrera-form.component';
import { CursoListComponent } from './components/curso-list.component';
import { CursoFormComponent } from './components/curso-form.component';

@NgModule({
  declarations: [AppComponent, HomeComponent, FacultadListComponent, FacultadFormComponent, CarreraListComponent, CarreraFormComponent, CursoListComponent, CursoFormComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot([
      { path: '', component: HomeComponent },
      { path: 'facultades', component: FacultadListComponent },
      { path: 'facultades/new', component: FacultadFormComponent },
      { path: 'facultades/:id/edit', component: FacultadFormComponent },
      { path: 'carreras', component: CarreraListComponent },
      { path: 'carreras/new', component: CarreraFormComponent },
      { path: 'carreras/:id/edit', component: CarreraFormComponent },
      { path: 'cursos', component: CursoListComponent },
      { path: 'cursos/new', component: CursoFormComponent },
      { path: 'cursos/:id/edit', component: CursoFormComponent }
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
