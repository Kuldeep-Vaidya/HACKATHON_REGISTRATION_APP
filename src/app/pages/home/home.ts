import { Component, inject } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Observable } from 'rxjs';
import { CompetitionModel } from '../../model/competition';
import { Master } from '../../service/master';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink,AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {


  $eventList : Observable<CompetitionModel[]> = new Observable<CompetitionModel[]>
  masterService = inject(Master);

  constructor(){
    this.$eventList = this.masterService.getAllCompetition();
  }
}
