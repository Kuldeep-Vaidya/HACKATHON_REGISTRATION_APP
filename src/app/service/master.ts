import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { CompetitionModel, dashboardModel } from '../model/competition';

@Injectable({
  providedIn: 'root',
})
export class Master {
  $loginJone: Subject<void> = new Subject<void>();
  apiUrl: string = 'https://api.freeprojectapi.com/api/ProjectCompetition/';

  constructor(private http: HttpClient) {}

  onSaveCompetition(data: CompetitionModel) {
    return this.http.post(this.apiUrl + "competition",data);
  }

  onSubmitProject(data: any) {
    return this.http.post(this.apiUrl + "project" ,data);
  }

  getDashboardData(){
   return this.http.get<dashboardModel[]>(`${this.apiUrl}GetDashboardSummary`)
  }

  getAllCompetition() {
    return this.http.get<CompetitionModel[]>(`${this.apiUrl}GetAllCompetition`);
  }

  getAllSubmissionsByCompetitionId(competitionId: number) {
    return this.http.get<CompetitionModel[]>(`${this.apiUrl}project/byCompetition/${competitionId}`);
  }

  approveProjects(projeSubId : number){
    return this.http.put<CompetitionModel[]>(`${this.apiUrl}project/approve/${projeSubId}`,{})
  }

  rejectProjects(projeSubId:number){
    return this.http.put<CompetitionModel[]>(`${this.apiUrl}project/reject/${projeSubId}`,{})
  }

  winnerProjects(projeSubId:number){
    return this.http.put<CompetitionModel[]>(`${this.apiUrl}projects/winner/${projeSubId}`,{})
  }
}
