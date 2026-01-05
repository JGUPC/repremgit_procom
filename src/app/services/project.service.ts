import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Project {
  
  constructor(
    //creamos un servicio http para hacer peticiones al backend
    //creamos la propiedad http de tipo HttpClient
    private readonly http: HttpClient
  ) {}

  //ahora creamos los Métodos
  //Método para obtener todos los proyectos: listarProyectos()
  listarProyectos() {
    //get tiene 2 parámetros: la url y un objeto de opciones
    //la url es la ruta del API donde se encuentran los proyectos
    //el objeto de opciones será json porque la respuesta será en formato json
    return this.http.get('https://a6dewu0luf.execute-api.us-east-2.amazonaws.com/v1/proyectos', {responseType: 'json'});
  }

  //Método para obtener un proyecto por su id: obtenerProyecto (id: any)
  obtenerProyecto(id: any) {
    //completamos la url con el id del proyecto mediante ?id_proyecto= + id
    return this.http.get('https://a6dewu0luf.execute-api.us-east-2.amazonaws.com/v1/proyecto?id_proyecto=' + id, {responseType: 'json'});
  }

  //Método para crear un nuevo proyecto: insertarProyecto (data: any)
  insertarProyecto(data: any) {
    return this.http.post('https://a6dewu0luf.execute-api.us-east-2.amazonaws.com/v1/proyecto', data, {responseType: 'json'});
  }

}