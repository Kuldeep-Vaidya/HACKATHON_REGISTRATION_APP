import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Master } from './service/master';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('HACKATHON_REGISTRATION_APP');

  loggedData : any ;
  masterService =  inject(Master);

  constructor(){
  this.readLocalData();  // on page call this func
  this.masterService.$loginJone.subscribe((res:any) =>{
  debugger;
  this.readLocalData();
  })
  }

  readLocalData(){
   const localData =  localStorage.getItem("hackathon");
  if(localData != null){
     this.loggedData = JSON.parse(localData);  // String data converted into object
  }
  }

  logOut(){
    localStorage.removeItem("hackathon");
    this.loggedData = undefined;
  }
}
