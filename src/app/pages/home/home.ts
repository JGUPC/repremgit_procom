import { Component } from '@angular/core';
import { Project } from '../../services/project.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  //incorporamos CommonModule para usar directivas como *ngFor
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(
    private readonly ps: Project
  ) {}

  //dado que el servicio devuelve una lista con registros, creamos la lista vacia proyectos
  //como el elemento data del Recurso es de tipo Lista, entonces proyectos es un Array
  proyectos: any [] = [];

  //creamos el Método __listarProyectos
  __listarProyectos() {
    //suscribe significa que el Método está esperando Datos que vengan del Servicio
    this.ps.listarProyectos().subscribe((rest : any) => {
      //rest es toda la respuesta del Servicio contenida entre llaves {}
      //dado que el Recurso devuelve un elemento denominado data hacemos rest.data
      this.proyectos = rest.data;
      //ahora escribimos en la consola los datos que vienen del Servicio
      console.log(this.proyectos);
      }
    );
  }

  //llamamos al Método listarProyectos dentro del Método ngOnInit
  //ngOnInit se ejecuta automáticamente al iniciar la página
  ngOnInit(): void {
    this.__listarProyectos();
  }
}
