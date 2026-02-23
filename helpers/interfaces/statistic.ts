export interface DataStatistic{
  achievement:Achievement,
  classes: Array<Classes>,
  openClassStat: OpenClassStat,
  monthlyReports: MonthlyReports,
  myStudentStat: MyStudentStat,
}

export interface Achievement{
  totalIncome : number,
  incomePerHour: number,
  totalTaughtHours:number,
  totalStudents: number,
  totalReviews: number,
  averageRating: number,
  lessonCancellationNo: number,
  publicContributedLessonNo:number,
}
export interface MyStudentStat{
  activeStudentNo : number,
  activeStudentNoGrowthRate: number,
  inactiveStudentNo:number,
  inactiveStudentNoGrowthRate: number,
  scheduledStudentNo: number,
  scheduledStudentNoGrowthRate: number,
}
export interface Progress {
  total: number,
  current: number,
  percent: number,
}
export interface Classes{
  id: number,
  code: string,
  name: string,
  imageUrl: string,
  startDate: string,
  endDate: string,
  progress: Progress,
  status: string,
  schedules: Array<Schedules>
}
export interface Schedules{
  dayOfWeek: string,
  startTime:string,
  endTime:string,
}
export interface OpenClassStat{
  followToTrialConversionRate: number,
  trialToMemberConversionRate: number,
  newStudentNo: number
}
export interface MonthlyReports {
  activeStudentNo: number;
  estimate: boolean;
  inactiveStudentNo: number;
  income: number;
  month: string;
  scheduledStudentNo: number;
  taughtHours: number
}