import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Master } from '../../service/master';

@Component({
  selector: 'app-register-event',
  imports: [ReactiveFormsModule],
  templateUrl: './register-event.html',
  styleUrl: './register-event.css',
})
export class RegisterEvent {

  submissionForm : FormGroup =  new FormGroup({
  submissionId: new FormControl(0),
  competitionId: new FormControl(0),
  userId: new FormControl(0),
  projectTitle: new FormControl(""),
  description: new FormControl(""),
  githubLink: new FormControl("",[Validators.required]),
  submissionDate: new FormControl(new Date()),
  status: new FormControl(""),
  rank: new FormControl(0)

  })

  masterService = inject(Master);

  constructor(private activateRoute : ActivatedRoute){
   this.activateRoute.params.subscribe((res:any)=>{
    debugger;
    this.submissionForm.controls['competitionId'].setValue(res.id);
   })
   const localData = localStorage.getItem("hackathon"); // we read the data from localstorage
   debugger;
   if(localData != null){
    const parseData = JSON.parse(localData);
    this.submissionForm.controls['userId'].setValue(parseData.userId);
   }
  }

  onSubmit(){
    const formValue = this.submissionForm.value;
    this.masterService.onSubmitProject(formValue).subscribe((res:any)=>{
    alert("Registration success");
   })
  }
}
