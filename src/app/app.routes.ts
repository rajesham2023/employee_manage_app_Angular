import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HeaderComponent } from './pages/header/header.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EmployeeFormComponent } from './pages/employee-form/employee-form.component';
import { EmployeeListComponent } from './pages/employee-list/employee-list.component';
import { DepartmentComponent } from './pages/department/department.component';
import { DesignationComponent } from './pages/designation/designation.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginComponent
    },
    {
        path:'',
        component:HeaderComponent,
        children:[
            {
                path:'dashboard',
                component:DashboardComponent
            },
            {
                path:'new-employee/:id',
                component:EmployeeFormComponent
            },
            {
                path:'employees',
                component:EmployeeListComponent
            },
            {
                path:'department',
                component:DepartmentComponent
            },
            {
                path:'designation',
                component: DesignationComponent
            }
        ]
    }
];
