export interface LessonOverview {
  id: number;
  index: number;
  title: string;
  workingFrom: string;
  workingTo: string;
  liveClass: {
    id: number;
    name: string;
    imageUrl: string;
    startDate: string;
    endDate: string;
    status: string;
  };
  role: string;
  status: string;
  platform: string;
  joinNow: boolean;
  clazz : {
    id: number;
    imageUrl:string;
    name:string;
    status:string;
    type:string
  }
}