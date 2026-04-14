import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { EmployeeModel } from '../../models/Employee.model';

@Component({
  selector: 'app-header',
  imports: [CommonModule,RouterOutlet,RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

    isSidebarCollapsed = false;
    router=inject(Router)
    loggedempdata:EmployeeModel=new EmployeeModel();

    constructor(){
      const localdata=localStorage.getItem("empLoginUser");
      if(localdata!=null){
        this.loggedempdata=JSON.parse(localdata);
       // console.log(localdata);
      }
    }

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  onlogoff(){
      localStorage.removeItem("empLoginUser");
      this.router.navigateByUrl("/login");
  }
}
