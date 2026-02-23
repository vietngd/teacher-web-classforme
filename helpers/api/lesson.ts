import api from "./api";
export const getUpcomingLesson = async (params: {
  fromDate?: string;
  toDate?: string;
  page: number;
  size: number;
  sort?: string;
}) => {
  return await api({
    url: `/clms/v1/classes/lessons/upcoming`,
    method: "get",
    params,
  });
};

export const updateMaterialPublishTime = async (params: {
  lessonId: string;
  materialPublishTime: string;
}) => {
  return await api({
    url: `/clms/v1/teaching/lessons/materials/material-publish-time`,
    method: "put",
    data: params,
  });
};

export const uploadLessonMaterial = async (body: {
  lessonId: any;
  id?: any;
  materials?: {
    id?: any;
    name?: any;
    fileName?: any;
    url?: any;
    contentType?: any;
    fileSize?: any;
  }[];
}) => {
  return await api({
    url: `/clms/v1/teaching/lessons/materials`,
    method: "post",
    data: body,
  });
};

export const uploadLessonAssignment = async (body: {
  lessonId: string;
  id?: string;
  assignment: {
    id?: string;
    name: string;
    endAt: string;
    files: {
      id?: string;
      name: string;
      fileName?: string;
      url: string;
      contentType: string;
      fileSize: string;
    }[];
  };
}) => {
  return await api({
    url: `/clms/v1/teaching/lessons/assignments`,
    method: "post",
    data: body,
  });
};
export const getLessonAssignment = async (assignmentId: any) => {
  return await api({
    url: `/clms/v1/teaching/lessons/assignments/detail`,
    method: "get",
    params: {
      assignmentId,
    },
  });
};

export const getReportAssignment = async (lessonId: number) => {
  return await api({
    url: `/clms/v1/teaching/lessons/report`,
    method: "get",
    params: {
      lessonId,
    },
  });
};

export const updateReport = async (data: {
  lessonId: number;
  content: string;
  details: {
    id: number;
    userId: string;
    evaluation: string;
    note: string;
  }[];
}) => {
  return await api({
    url: `/clms/v1/teaching/lessons/report`,
    method: "post",
    data,
  });
};
