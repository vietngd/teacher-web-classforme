export interface StudentClassParams {
  term?: string;
  page: number;
  size: number;
  statuses?: string;
  types?: string;
}

export interface IMyCourses {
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

export interface IMyCoursesDetail {
  id: number;
  name: string;
  assignments: Array<Assignment>;
  status: string;
  progress: Progress;
  lessons: Array<LessonItem>;
  schedules: Array<any>;
  students: Array<any>;
  startDate: string;
  endDate: string;
  upcomingLesson: any;
}
export interface LessonItem {
  id: number;
  index: number;
  materials: Array<MaterialItem>;
  material: any;
  status: string;
  title: string;
  workingFrom: string;
  workingTo: string;
}

export interface MaterialItem {
  id: number;
  url: string;
  contentType: string;
  name: string;
  fileName: string;
  fileSize: number;
}

export interface Assignment {
  id: number;
  files: Array<any>;
  endAt: string;
  lessonTitle: any;
  name: string;
  lessonId: string;
  status: string;
  studentSubmissions: Array<StudentSubmission>;
}

export interface StudentSubmission {
  student: Student;
  studentAssignment: StudentAssignment;
  submissionStatus: string;
}

export interface Student {
  id: number;
  name: string;
}

export interface StudentAssignment {
  id: number;
  assignmentId: number;
  submitStatus: string;
  score: number;
  teacherComment: string;
  submitAt?: string;
  teacherSuggestion: string;
  createdAt: string;
  files: Array<any>;
  suggestionFiles: Array<any>;
}

export interface IClassesStudent {
  student: Student;
  classes: Array<Class>;
}
export interface Class {
  lessons: Array<LessonClass>;
  name: string;
  id: string | number;
}

export interface LessonClass {
  assignments: Array<AssignmentClass>;
  title: string;
  id: number;
}

export interface AssignmentClass {
  id: number;
  files: Array<any>;
  endAt: string;
  lessonTitle: any;
  name: string;
  studentAssignment: StudentAssignment;
  submissionStatus: string;
}

export interface StudentAssignment {
  id: number;
  assignmentId: number;
  submitStatus: string;
  score: number;
  teacherComment: string;
  teacherSuggestion: string;
  createdAt: string;
  files: Array<any>;
  suggestionFiles: Array<any>;
}
export interface IEvaluate {
  studentAssignmentId: string;
  score: number;
  teacherComment: string;
  teacherSuggestion: string;
  suggestionFiles: {
    id?: string;
    name: string;
    label?: string;
    url: string;
    contentType: string;
    fileSize: number;
  }[];
}
