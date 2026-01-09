import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../service/master';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  isLoginFormVisible  = signal<boolean>(false);
  http = inject(HttpClient)
  router = inject(Router);
  masterService = inject(Master);

  registerObj : any = {
  "fullName": "",
  "email": "",
  "password": "",
  "collegeName": "",
  "role": ""
}

loginObj : any = {

  "email": "",
  "password": ""
}
  

  toggleForm(){
    this.isLoginFormVisible.set(!this.isLoginFormVisible())
  }

  onRegister(){
    debugger;
    this.http.post("https://api.freeprojectapi.com/api/ProjectCompetition/register",this.registerObj).subscribe({
    next:(result) =>{
      debugger;
    alert("Registration Success")
    },
    error:(error)=>{
      debugger;
    alert(error.error)
    }
    })
  }

  onLogin(){
    debugger;
    this.http.post("https://api.freeprojectapi.com/api/ProjectCompetition/login",this.loginObj).subscribe({
    next:(result) =>{
      debugger;
      localStorage.setItem("hackathon",JSON.stringify(result));  // Object convert into string
      this.router.navigateByUrl("/home");
      this.masterService.$loginJone.next();
    alert("LoggedIn Success")
    },
    error:(error)=>{
      debugger;
    alert(error.error)
    }
    })
  }

}
