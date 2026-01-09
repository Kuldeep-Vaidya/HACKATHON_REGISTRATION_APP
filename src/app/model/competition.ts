export class CompetitionModel{

  competitionId: number;
  title: string;
 description: string;
  startDate: string;
  endDate: string;
  status: string

  constructor(){
    this.competitionId = 0,
    this.title = "",
    this.description = "",
    this.startDate = "",
    this.endDate = "",
    this.status = ""
  }
}

export class dashboardModel{

  totalUsers: number;
  totalCompetitions: number;
  ongoingCompetitions: number;
  completedCompetitions: number;
  upcomingCompetitions: number;
  totalProjectSubmissions: number;
  pendingSubmissions: number;
  approvedSubmissions: number;
  rejectedSubmissions: number;
  winnersDeclared: number

  constructor(){

    this.totalUsers = 0,
    this.totalProjectSubmissions = 0,
    this.ongoingCompetitions = 0,
    this.completedCompetitions = 0,
    this.totalCompetitions=0,
    this.upcomingCompetitions=0,
    this.pendingSubmissions = 0,
    this.approvedSubmissions=9,
    this.rejectedSubmissions=0,
    this.winnersDeclared=0
  }
}