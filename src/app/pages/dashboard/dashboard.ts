import { Component, inject, OnInit } from '@angular/core';
import { Master } from '../../service/master';
import { CompetitionModel, dashboardModel } from '../../model/competition';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{

  masterService = inject(Master);
  dashboardCard: dashboardModel [] = [];

  ngOnInit(): void {
    this.dashboardData();
  }

  dashboardData(){
    debugger;
    this.masterService.getDashboardData().subscribe((res) =>{
      this.dashboardCard = res;
    })
      
  
      
  
}
}
