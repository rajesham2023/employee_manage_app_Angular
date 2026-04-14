import { Component, inject } from '@angular/core';
import { EmployeeModel } from '../../models/Employee.model';
import { EmployeeService } from '../../services/employee.service';
import { MasterService } from '../../services/master.service';
import { DesignationModel } from '../../models/Designation.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink,RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [FormsModule,CommonModule,RouterLink,RouterModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent {

  employeelist: EmployeeModel[]=[];
  employeeser=inject(EmployeeService)
  masterser=inject(MasterService)
  designationlist: DesignationModel[] = [];

  

  constructor(){
    
    this.getAllDesignations();
    this.getAllEmployees();
  }

    getAllEmployees(){
    this.employeeser.getAllEmployees().subscribe({
      next:(result:any)=>{
        this.employeelist=result;
      }
    });
  }

      getAllDesignations(){
    this.masterser.getAllDesignation().subscribe({
      next:(result:any)=>{
        this.designationlist=result;
      }
    });
  }

  getDesignationtName(designationId: number): string {
    const design = this.designationlist.find(x => x.designationId === designationId);
    return design ? design.name : '';
  }


  editemployee(){

  }

  deleteemployee(){

  }


}
