export interface DataOverView {
  classes: Array<Classes>;
  stats: Stats;
  upcomingLessons: Array<UpcomingLessons>;
  monthlyReports: Array<monthlyReports>;
  recentWeekStat: recentWeekStat;
  recentMonthStat: any;
}
export interface recentWeekStat {
  totalIncome: number;
  incomeGrowthRate: number;
  totalTaughtHours: number;
  taughtHoursGrowthRate: number;
  totalStudents: number;
  totalStudentsGrowthRate: number;
  totalReviews: number;
  averageRating: number;
  publicContributedLessonNo: number;
  publicContributedLessonNoGrowthRate: number;
  activeStudentNo: number;
  activeStudentNoGrowthRate: number;
  scheduledStudentNo: number;
  scheduledStudentNoGrowthRate: number;
  inactiveStudentNo: number;
  inactiveStudentNoGrowthRate: number;
}
export interface UpcomingLessons {
  category: string;
  description: string;
  endAt: string;
  id: string;
  name: string;
  ownerUai: string;
  refId: string;
  startAt: string;
  type: string;
  refData: refData;
}
export interface refData {
  clazz: Clazz;
  lesson: Lesson;
}
export interface Clazz {
  id: number;
  imageUrl: string;
  name: string;
  status: string;
  type: string;
}
export interface Lesson {
  id: number;
  index: number;
  name: string;
}
export interface Stats {
  completedLessons: number;
  totalStudiedTimeInMinutes: string;
  classId2StudiedTimePercent: any;
}
export interface Teacher {
  id: number;
  uai: string;
  name: string;
  avatar?: string | null;
}
export interface Progress {
  total: number;
  current: number;
  percent: number;
}
export interface Classes {
  id: number;
  code: string;
  name: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  progress: Progress;
  status: string;
  teachers: Array<Teacher>;
}
export interface monthlyReports {
  activeStudentNo: number;
  estimate: boolean;
  inactiveStudentNo: number;
  income: number;
  month: string;
  scheduledStudentNo: number;
  taughtHours: number;
}
