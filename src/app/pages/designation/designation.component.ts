import { CommonModule } from '@angular/common';
import { Component,inject,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DesignationModel } from '../../models/Designation.model';
import { DepartmentModel } from '../../models/Department.model';
import { MasterService } from '../../services/master.service';

@Component({
  selector: 'app-designation',
  imports: [CommonModule,FormsModule],
  templateUrl: './designation.component.html',
  styleUrl: './designation.component.css'
})
export class DesignationComponent implements OnInit {

  designation:DesignationModel=new DesignationModel();

  designationlist: DesignationModel[] = [];

  departmentList:DepartmentModel[]=[];
  masterservice=inject(MasterService);

    isEdit = false;


  ngOnInit(): void {
    debugger;
    this.getAllDepartments();
    this.getAllDesignations();
  }


    getAllDepartments(){
    this.masterservice.getAllDepartment().subscribe({
      next:(result:any)=>{
        this.departmentList=result;
      }
    });
  }


      getAllDesignations(){
    this.masterservice.getAllDesignation().subscribe({
      next:(result:any)=>{
        this.designationlist=result;
      }
    });
  }


  saveDesignation() {

    if (this.isEdit) {
      this.masterservice.updateDesignation(this.designation)
        .subscribe(() => {
          this.resetForm();
          this.getAllDesignations();
        });
    } else {
      this.masterservice.saveDesignation(this.designation)
        .subscribe(() => {
          this.resetForm();
          this.getAllDesignations();
        });
    }
  }


   editDesignation(item: DesignationModel) {
    this.designation = { ...item };
    this.isEdit = true;
  }

   deleteDesignation(id: number) {
    if (confirm('Are you sure to delete?')) {
      this.masterservice.deleteDesignation(id).subscribe(() => {
        this.getAllDesignations();
      });
    }
  }

   resetForm() {
    this.designation = {
      designationId: 0,
      name: '',
      departmentId: 0
    };

    this.isEdit = false;
  }

  getDepartmentName(departmentId: number): string {
    const dept = this.departmentList.find(x => x.departmentId === departmentId);
    return dept ? dept.name : '';
  }



}
