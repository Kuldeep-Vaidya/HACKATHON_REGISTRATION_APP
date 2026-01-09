import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Master } from '../../service/master';

@Component({
  selector: 'app-project-submission',
  imports: [],
  templateUrl: './project-submission.html',
  styleUrl: './project-submission.css',
})
export class ProjectSubmission {

  masterService = inject(Master);
  submissionList : any[] = [];

  currentCompetitionId: number = 0;
  constructor(private activateRoute : ActivatedRoute){
   this.activateRoute.params.subscribe((res:any)=>{
    debugger;
    this.currentCompetitionId =  res.id;
    this.getAllSubmissions();
   })
}

getAllSubmissions(){
this.masterService.getAllSubmissionsByCompetitionId(this.currentCompetitionId).subscribe({
  next:(res:any) =>{
  this.submissionList = res;
  }
});
}

onApprove(submissionId : number){
  this.masterService.approveProjects(submissionId).subscribe((res) =>{
  this.getAllSubmissions();
  },error =>{
    this.getAllSubmissions();
  }
)
}

onReject(submissionId:number){
  this.masterService.rejectProjects(submissionId).subscribe((Res)=>{
    this.getAllSubmissions();
  },error =>{
    this.getAllSubmissions();
  })
}

makeWinner(submissionId:number){
  debugger;
  this.masterService.winnerProjects(submissionId).subscribe((res) =>{
    debugger;
    this.getAllSubmissions();
  },error =>{
    debugger;
    this.getAllSubmissions();
  })
}
}
