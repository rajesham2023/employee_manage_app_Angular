import { Component, inject, OnInit } from '@angular/core';
import { DepartmentModel } from '../../models/Department.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../services/master.service';

@Component({
  selector: 'app-department',
  imports: [CommonModule,FormsModule],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent implements OnInit {

department: DepartmentModel=new DepartmentModel();
/*   department = {
     departmentId:0,
      name: '',
      isActive: false
  };
  */

  masterservice=inject(MasterService);

  departments: any[] = [];

  ngOnInit(): void {
    debugger;
    this.getAllDepartments();
  }

  Reset(){
    this.department=new DepartmentModel();
  }

  save() {
   
   debugger;
   this.masterservice.savedepartment(this.department).subscribe({
    next:(result:any)=>{
      debugger;
      alert("Department Created Successfully");
      this.getAllDepartments();
      this.Reset();
    },
    error:(error:any)=>{
      debugger;
      alert(error.error);
    }
   });
  }

  delete(depid: number) {
    //this.departments.splice(index, 1);

    debugger;
    const isdelete=confirm("Are you want to delete?");
    if(isdelete){
      this.masterservice.deletedepartment(depid).subscribe({
    next:(result:any)=>{
      debugger;
      alert("Department Deleted Successfully");
      this.getAllDepartments();
      this.Reset();
    },
    error:(error:any)=>{
      debugger;
      alert(error.error);
    }
   });

    }
   

  }

  getAllDepartments(){
    this.masterservice.getAllDepartment().subscribe({
      next:(result:any)=>{
        this.departments=result;
      }
    });
  }

  edit(data:DepartmentModel){
     //alert(data.name);
     const streditdata=JSON.stringify(data);
     const strparseeditdate=JSON.parse(streditdata);
     this.department=strparseeditdate;
  }


    update() {
   
   debugger;
   this.masterservice.updatedepartment(this.department).subscribe({
    next:(result:any)=>{
      debugger;
      alert("Department Updated Successfully");
      this.getAllDepartments();
      this.Reset();
    },
    error:(error:any)=>{
      debugger;
      alert(error.error);
    }
   });
  }




}
