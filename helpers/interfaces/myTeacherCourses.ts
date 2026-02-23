export interface GetCoursesParams {
  term?: string;
  page: number;
  size: number;
  statuses?: string;
  sortBy?: string;
  sort?: string;
}

export interface MyCoursesData {
  total: number;
  items: Array<MyCoursesItem>;
}

export interface MyCoursesItem {
  id: number;
  name: string;
  level: string;
  status: string;
  updatedAt: string;
  hasSubmission?: boolean;
}

export interface MyCoursesDetail {
  name: string;
  level: string;
  description: string;
  objectives: string;
  imageUrl: string;
  previewVideoUrl: string;
  languages: Array<any>;
  durationPerLessonInMinute: number;
  minAge: number;
  maxAge: number;
  categoryIds: Array<number>;
  lessons: Array<Lessons>;
  schedules: Array<Schedules>;
  pricings: Array<Pricings>;
  subCategories?: Array<any>;
  id?: any;
}

export interface Lessons {
  index: number;
  name: string;
  description: string;
}

export interface Schedules {
  index: number;
  startDate: string;
  scheduleDays: Array<any>;
}

export interface ScheduleDays {
  dayOfWeek: string;
  startTime: {
    hour: number;
    minute: number;
    second: number;
    nano: number;
  };
  endTime: {
    hour: number;
    minute: number;
    second: number;
    nano: number;
  };
}

export interface Pricings {
  scheduleIndex: number;
  totalPrice: number;
  totalLessons: number;
  minClassSize: number;
  maxClassSize: number;
}

export interface GetSubmissionsParams {
  page: number;
  size: number;
  term?: string;
  submissionType?: string;
  refIds?: string;
}
