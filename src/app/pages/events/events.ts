import { Component, inject, OnInit } from '@angular/core';
import { CompetitionModel } from '../../model/competition';
import { FormsModule } from '@angular/forms';
import { Master } from '../../service/master';
import { DatePipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-events',
  imports: [FormsModule, DatePipe, RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events implements OnInit {
  competitionObj: CompetitionModel = new CompetitionModel();
  masterService = inject(Master);
  gridData: CompetitionModel[] = [];

  ngOnInit(): void {
    this.getAllData();
  }

  onSave() {
    debugger;
    this.masterService.onSaveCompetition(this.competitionObj).subscribe({
      next: (res) => {
        debugger;
        alert('Competition created');
      },
      error: (error) => {
        debugger;
      },
    });
  }

  getAllData() {
    this.masterService.getAllCompetition().subscribe({
      next: (res) => {
        this.gridData = res;
      },
    });
  }
}
