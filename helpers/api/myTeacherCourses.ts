import {
  GetCoursesParams,
  GetSubmissionsParams,
  MyCoursesDetail,
} from "../interfaces/myTeacherCourses";
import api from "./api";

export const GetCourses = (params: GetCoursesParams) => {
  return api({
    url: `/tns/v1/my-courses`,
    method: "get",
    params: { ...params },
  });
};
export const getTeacherApproved = () => {
  return api({
    url: `/tns/v1/my-profile/isApproved`,
    method: "get",
  });
};

export const CreateCourse = (params: GetCoursesParams) => {
  return api({
    url: `/tns/v1/my-courses`,
    method: "get",
    params: { ...params },
  });
};

export const GetGeneralInfo = () => {
  return api({
    url: `/tns/v1/my-courses/general-info`,
    method: "get",
    params: {},
  });
};

export const createMyCourses = async (body: MyCoursesDetail) => {
  return await api({
    url: `/tns/v1/my-courses/create`,
    method: "post",
    data: body,
  });
};

export const deleteTeacherCourse = async (teacherCourseId: number) => {
  return await api({
    url: `/tns/v1/my-courses/${teacherCourseId}`,
    method: "delete",
  });
};

export const updateMyCourses = async (body: MyCoursesDetail) => {
  return await api({
    url: `/tns/v1/my-courses/update`,
    method: "post",
    data: body,
  });
};

export const submitForApproval = async (body: any) => {
  return await api({
    url: `/tns/v1/my-courses/submit-for-approval`,
    method: "post",
    data: body,
  });
};

export const getCourseDetail = (params: any) => {
  return api({
    url: `/tns/v1/my-courses/detail`,
    method: "get",
    params: { ...params },
  });
};

export const getListingSubmission = (params: GetSubmissionsParams) => {
  return api({
    url: `/tns/v1/my-submissions`,
    method: "get",
    params: { ...params },
  });
};
export const getSubmissionDetail = (params: any) => {
  return api({
    url: `/tns/v1/my-submissions/detail`,
    method: "get",
    params: { ...params },
  });
};

export const getCommentRates = (params: any) => {
  return api({
    url: `/tns/v1/teacher/comment-rates/list`,
    method: "get",
    params,
  });
};

export const getCommentRatesDetail = (params: any) => {
  return api({
    url: `/tns/v1/teacher/comment-rates/detail`,
    method: "get",
    params: params,
  });
};

export const replyCommentRates = (id: string | number, data: any) => {
  return api({
    url: `/tns/v1/teacher/comment-rates/${id}/reply`,
    method: "post",
    data,
  });
};

export const updateDisplayedCommentRates = (id: string | number, data: any) => {
  return api({
    url: `/tns/v1/teacher/comment-rates/${id}/update-displayed`,
    method: "post",
    data,
  });
};

export const updateStatusCommentRates = (id: string | number) => {
  return api({
    url: `/tns/v1/teacher/comment-rates/${id}/update-status`,
    method: "post",
  });
};
