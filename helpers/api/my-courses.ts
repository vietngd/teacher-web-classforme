import api from "./api";
import {
  IEvaluate,
  StudentClassParams,
} from "@mfc/helpers/interfaces/my-courses";
export const getTeachingClass = (params: StudentClassParams) => {
  return api({
    url: `/clms/v1/teaching/classes`,
    method: "get",
    params: { ...params },
  });
};
export const getDetailTeachingClass = (id: string) => {
  return api({
    url: `/clms/v1/teaching/classes/${id}`,
    method: "get",
  });
};

export const getDetailTeachingClassTeacher = (id: string) => {
  return api({
    url: `/clms/v1/teaching/classes/detail`,
    method: "get",
    params: { classId: id },
  });
};

export const getLessonDocumentDetail = (lessonId: string) => {
  return api({
    url: `/clms/v1/teaching/lessons/document/detail`,
    method: "get",
    params: { lessonId: lessonId },
  });
};
export const updateLessonDocument = (data: any) => {
  return api({
    url: "/clms/v1/teaching/lessons/documents",
    method: "post",
    data,
  })
    .then((res) => res.data)
    .catch((err) => {
      throw err.data;
    });
};

export const getDetailStudent = (id: string) => {
  return api({
    url: `/clms/v1/teaching/classes/student-detail/${id}`,
    method: "get",
  });
};

export const getDetailStudentClass = (id: string) => {
  return api({
    url: `/clms/v1/enrollments/classes/${id}`,
    method: "get",
  });
};
export const getAssignmentDetail = (id: string) => {
  return api({
    url: `/clms/v1/enrollments/assignments/${id}`,
    method: "get",
  });
};

export const submitAssignment = (data: {
  assignmentId: string;
  files: any[];
}) => {
  return api({
    url: `/clms/v1/enrollments/assignments/submit`,
    method: "post",
    data,
  });
};

export const getStudentAssignment = (params: string) => {
  return api({
    url: `/clms/v1/teaching/student-assignment/${params}`,
    method: "get",
  });
};

export const evaluateAssignment = (body: IEvaluate) => {
  return api({
    url: `/clms/v1/teaching/student-assignment/evaluate`,
    method: "post",
    data: body,
  });
};

export const getDownloadUrl = (urlFile: string) => {
  return api({
    url: `clms/storage-files/download-url`,
    method: "get",
    params: {
      url: urlFile,
    },
  });
};

export const getDetailLessonById = (id: string) => {
  return api({
    url: `/clms/v1/my-classes/lessons/${id}`,
    method: "get",
  });
};

export const feedBackLesson = (data: any) => {
  return api({
    url: `/clms/v1/my-classes/lessons/feedback`,
    method: "post",
    data: data,
  });
};

export const feedBackClass = (data: any) => {
  return api({
    url: `/clms/v1/my-classes/feedback`,
    method: "post",
    data: data,
  });
};

export const getFeedbackByClass = (id: string) => {
  return api({
    url: `/clms/v1/my-classes/feedback/detail`,
    method: "get",
    params: { classId: id },
  });
};

export const getFeedbackByLesson = (id: string) => {
  return api({
    url: `/clms/v1/my-classes/lessons/feedback/detail`,
    method: "get",
    params: { lessonId: id },
  });
};

export const getTutorClass = (params: any) => {
  return api({
    url: "/clms/v1/teaching/tutor-classes",
    method: "get",
    params: params ? { ...params } : {},
  });
};
// clms/v1/teaching/classes/927
export const getTutorClassDetail = (classId: string | number) => {
  return api({
    url: `/clms/v1/teaching/classes/${classId}`,
    method: "get",
  });
};
export const cancelTutorLesson = (data: {
  classId: string; //'1143'
  lessonId: string; //'4499'
  // teacherId: string //'100550'
  reason: string; //'abcdxwzt'
}) => {
  return api({
    url: "/tns/v1/tutor-serving-teacher/cancel",
    method: "post",
    data,
  });
};
export const getStudentList = (params: any) => {
  return api({
    url: `/clms/v1/teaching/students`,
    method: "get",
    params,
  });
};
