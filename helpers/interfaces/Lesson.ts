export interface Lesson {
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
  expiredVideoTime: string;
  videoUrl: string;
  role: string;
  status: string;
  platform: string;
  joinNow: boolean;
}
