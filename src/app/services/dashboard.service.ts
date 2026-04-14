import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  apiurl:string="https://localhost:7298/api/";
  //apiurl:string="https://my-employeemanage-api.runasp.net/api/"
  http=inject(HttpClient);

  constructor() { }


  getDashboard(){
    return this.http.get(this.apiurl+"Dashboard/GetDashboard");
  }
}
