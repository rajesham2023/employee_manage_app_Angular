import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DepartmentModel } from '../models/Department.model';
import { DesignationModel } from '../models/Designation.model';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  apiurl:string="https://localhost:7298/api/";
  //apiurl:string="https://my-employeemanage-api.runasp.net/api/";
  //constructor() { }
  http=inject(HttpClient);
  getAllDepartment(){
    return this.http.get(this.apiurl+"Department/GetAll");
  }

  savedepartment(obj:DepartmentModel){
    return this.http.post(this.apiurl+"Department/Add",obj);
  }

  updatedepartment(obj:DepartmentModel){
    return this.http.put(this.apiurl+"Department/Update",obj);
  }

  deletedepartment(depid:number){
    return this.http.delete(this.apiurl+"Department/Delete/"+depid);
  }
  
    getAllDesignation(){
    return this.http.get(this.apiurl+"Designation/GetAll");
  }

    saveDesignation(obj:DesignationModel){
    return this.http.post(this.apiurl+"Designation/Add",obj);
  }

  updateDesignation(obj:DesignationModel){
    return this.http.put(this.apiurl+"Designation/Update",obj);
  }
  deleteDesignation(desid:number){
    return this.http.delete(this.apiurl+"Designation/Delete/"+desid);
  }
  

}
