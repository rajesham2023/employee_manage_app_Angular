import { Component, inject } from '@angular/core';
import { EmployeeModel } from '../../models/Employee.model';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { MasterService } from '../../services/master.service';
import { Observable } from 'rxjs';
import { DesignationModel } from '../../models/Designation.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent {

  employeeobj: EmployeeModel=new EmployeeModel();
  employeeser=inject(EmployeeService)
  masterser=inject(MasterService)

  //$designationList: Observable<DesignationModel[]>=new Observable<DesignationModel[]>
  designationlist: DesignationModel[] = [];
  activeroute=inject(ActivatedRoute)

  loggedempdata:EmployeeModel=new EmployeeModel();

  constructor(){
    debugger;
    const localdata=localStorage.getItem("empLoginUser");
    if(localdata!=null){
        this.loggedempdata=JSON.parse(localdata);
       // console.log(localdata);
      }

    this.employeeobj=new EmployeeModel();
    this.activeroute.params.subscribe((res:any)=>{
      if(res.id !=0){
        this.employeeobj.employeeId=res.id;
        this.getEmpbyId(this.employeeobj.employeeId);
      }
    })
    this.getAllDesignations();
  }


    getAllDesignations(){
    this.masterser.getAllDesignation().subscribe({
      next:(result:any)=>{
        this.designationlist=result;
      }
    });
  }

  getEmpbyId(id:number){
    this.employeeser.getEmployeebyId(id).subscribe({
      next:(result:any)=>{
        this.employeeobj=result;
      }
    })
  }

  saveemp(){
    debugger;
    this.employeeser.saveEmployee(this.employeeobj).subscribe({
      next:(result)=>{
        debugger;
        alert("Employee created Suceesfully");
        this.employeeobj=new EmployeeModel();
      },
      error:(error)=>{
        debugger;
        
      }
    })
  }

updateemp(obj:EmployeeModel){
  debugger;
    this.employeeser.updateEmployee(obj).subscribe({
      next:(result)=>{
        debugger;
        alert("Employee updated Suceesfully");
        if(this.loggedempdata.role=="HR")
        {
          this.employeeobj=new EmployeeModel();
        }
        
        
      },
      error:(error)=>{
        debugger;
        
      }
    })

}


resetemp(){
  this.employeeobj=new EmployeeModel();
}

}
