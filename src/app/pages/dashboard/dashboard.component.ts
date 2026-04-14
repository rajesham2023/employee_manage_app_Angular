import { Component, inject, OnInit } from '@angular/core';
import { DashboardModel } from '../../models/Dashboard.model';
import { DashboardService } from '../../services/dashboard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  dashboard:DashboardModel=new DashboardModel();
  dashboardServ=inject(DashboardService)

  ngOnInit(): void {
    this.getDashboard();
  }

  getDashboard(){
    this.dashboardServ.getDashboard().subscribe({
      next:(result:any)=>{
        this.dashboard=result;
      }
    })
  }

}
