import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginobj:any={
    Email:'',
    ContactNo:''
  }

  apiurl:string="https://localhost:7298/api/";
  //apiurl:string="https://my-employeemanage-api.runasp.net/api/";

  http=inject(HttpClient);
  router=inject(Router);

  onLogin(){
    debugger;
    
    this.http.post(this.apiurl+"Employee/login",this.loginobj).subscribe({
      next:(result:any)=>{
        debugger;
        
        localStorage.setItem("empLoginUser",JSON.stringify(result.data));
        if(result.data.role=="Employee")
        {
            this.router.navigateByUrl("new-employee/"+result.data.employeeId);
        }
        else{
            this.router.navigateByUrl("dashboard");
        }

        
      },
      error:(error:any)=>{
        debugger;
        alert(error.error.message);
      }
    })
  }

}
