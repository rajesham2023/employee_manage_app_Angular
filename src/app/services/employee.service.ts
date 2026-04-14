import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EmployeeModel } from '../models/Employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  //constructor() { }
  apiurl:string="https://localhost:7298/api/";
  //apiurl:string="https://my-employeemanage-api.runasp.net/api/";
  http=inject(HttpClient)

  saveEmployee(obj:EmployeeModel){
    return this.http.post(this.apiurl+"Employee/Add",obj)
  }

  getAllEmployees(){
    return this.http.get(this.apiurl+"Employee/GetAll")
  }

  getEmployeebyId(id:number){
    return this.http.get(this.apiurl+"Employee/GetById/"+id)
  }

    updateEmployee(obj:EmployeeModel){
    return this.http.put(this.apiurl+"Employee/Update",obj)
  }


}
