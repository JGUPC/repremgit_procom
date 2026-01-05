import { Component } from '@angular/core';
import { Project as ProjectModel} from '../../services/project.service';
import { ActivatedRoute } from '@angular/router';
import { Params } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project',
  imports: [CommonModule],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  constructor (
    private readonly ps: ProjectModel,
    
    //para tomar los parámetros usamos el ActivatedRoute
    private ar: ActivatedRoute

  ) {}

  //dado que el API nos devuelve el elemento denominado lista
  //creamos una propiedad denominada project que es una lista
  project: any = []

  //ahora crearemos el Método __obtenerProyecto que invocará al Método en el servicio
  //el Método necesita un parámetro que es el id del proyecto
  __obtenerProyecto(id: any){
    //rest será la respuesta del API
    //data es el parámetro que contiene la data
    this.ps.obtenerProyecto(id).subscribe((rest: any) => {
      //asignamos la data recibida a la propiedad project
      this.project = rest.data
      //lo escribimos en la consola para verificar
      console.log(this.project)
    })
  }

  //ngOnInit se ejecuta al iniciar el componente leyendo sus parámetros
  ngOnInit(): void {
    this.ar.params.subscribe((params: Params) => {
      if(params['id']){
        this.__obtenerProyecto(params['id'])
      }
    })
  }
}
