import { CourseCategoryParams } from "../interfaces/courses";
import api from "./api";

export const createUploadUrlDocument = async (data: any) => {
  return await api({
    url: `/assets/v1/files/create-signed-upload-url`,
    method: "post",
    data,
    headers: {
      "x-uploader-code": "cfm-document-zz",
    },
  });
};
export const getCourseSuggestion = (isServer?: boolean) => {
  let optionsApi: any = {
    url: "/css/v1/course-sale/suggestion",
    method: "get",
  };
  return api(optionsApi, isServer);
};

export const getCourseSale = (
  param: CourseCategoryParams,
  cancelParams?: any
) => {
  let optionsApi: any = {
    url: "/lms-dc/api/v3/digital-class/teacher/search",
    method: "post",
    data: param,
  };
  if (cancelParams) optionsApi = { ...optionsApi, ...cancelParams };
  return api(optionsApi);
};
export const getCourseSaleDetail = (
  id: string | number,
  headers?: any,
  preview?: string,
  signature?: string
) => {
  let configs: any = {
    url: `/lms-dc/api/v3/digital-class/teacher/detail?id=${id}`,
    method: "get",
    params: {
      preview: preview,
      signature: signature,
    },
  };
  if (headers) configs = { ...configs, headers };
  return api(configs);
};
export const getCourseSaleReviews = (
  id: string | number,
  params: any,
  headers?: any
) => {
  let configs: any = {
    url: `/css/v1/course-sale/${id}/reviews`,
    method: "get",
    params,
  };
  if (headers) configs = { ...configs, headers };
  return api(configs);
};
export const getCourseSaleTopByTeacher = (params: any) => {
  return api({
    url: `/css/v1/course-sale/top-by-teacher`,
    method: "get",
    params: { size: 50, ...params },
  });
};
export const getTeacherDetail = (id: string | number) => {
  return api({
    url: `/tns/v1/teachers/${id}`,
    method: "get",
  });
};
export const fetAddToCard = (data: any) => {
  return api({
    url: `/carts/v1/items`,
    method: "post",
    data: data,
  });
};

export const getLessonDetail = (id: string | number) => {
  return api({
    url: `/lms-dc/api/v3/digital-lesson/teacher/detail?id=${id}`,
    method: "get",
  });
};

export const getMaterialDetail = async (id: string) => {
  return api({
    method: "get",
    url: `/lms-dc/api/v3/materials/${id}`,
  });
};

export const getMaterialDownload = async (id: string) => {
  return api({
    method: "post",
    url: `/lms-upload/api/v3/file/download?materialsId=${id}`,
  });
};