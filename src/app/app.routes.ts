import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Aboutus } from './pages/aboutus/aboutus';
import { Contactus } from './pages/contactus/contactus';
import { Project } from './pages/project/project';
import { ProjectNew } from './admin/project/project-new/project-new';
import { ProjectList } from './admin/project/project-list/project-list';

export const routes: Routes = [
    {path: "", redirectTo: "home", pathMatch: "full"},
    {path: "home", component: Home},
    {path: "aboutus", component: Aboutus},
    {path: "contactus", component: Contactus},
    //creamos el path para el nuevo componente "project"
    //el componente project necesita de un parámetro para que al hacer clic en un proyecto específico nos lleve a la plantilla correspondiente
    //en ANGULAR los parámetros se indican con "/:nombreParametro"
    {path: "project/:id", component: Project},
    //creamos el path para el nuevo componente "project-new"
    {path: "admin/project-new", component: ProjectNew},
    //creamos el path para el nuevo componente "project-list"
    {path: "admin/project-list", component: ProjectList}
];
