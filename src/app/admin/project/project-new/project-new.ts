import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Project } from '../../../services/project.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-project-new',
  //para poder asociar el formulario en el html debemos importar ReactiveFormsModule
  imports: [ReactiveFormsModule],
  templateUrl: './project-new.html',
  styleUrl: './project-new.css',
})
export class ProjectNew {
  //para invocar al servicio hay que referenciarlo en el constructor
  //a nivel de constructor creamos 3 propiedades privadas
  constructor(
    private fb: FormBuilder,
    private readonly ps: Project,
    private router: Router    
  ) { }

  //ahora creamos el formulario reactivo
  projectForm = this.fb.group({
    //los campos deben ser exactamente los que necesita el LAMBDA
    idProyecto: [''],
    nombre: ['', [Validators.required]],
    precio: [0.0, [Validators.required, Validators.min(0)]],
    direccion: ['', [Validators.required]],
    ubicacion: ['', [Validators.required]],
    imagenNombre: ['', [Validators.required]],
    imagenRuta: ['', [Validators.required]],
    //lo ideal es que tome el id del usuario logueado
    usuarioCrea: [1]
  });

  //ahora creamos un método
  __insertarProyecto(data:any){
    //hacemos la invocación al servicio
    this.ps.insertarProyecto(data).subscribe((rest:any)=>{
      //una vez que inserta mostraremos una alerta "segun estructura es msg"
      alert(rest.msg);
      //luego llamamos al enrutador
      this.router.navigate(["home"])
    })
  }

  //método para el submit del formulario
  __submit(){
    if(this.projectForm.valid){
      this.__insertarProyecto(this.projectForm.value);
    } else {
      alert("Formulario no válido");
    }
  }
}
