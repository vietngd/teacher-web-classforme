import queryString from 'query-string'
import api from './api'
import { ICreateTeacherProfile, IUpdateTeacherProfile } from '../interfaces/teacherProfile'

export const getMyClass = (param: any, cancelParams?: any) => {
  let optionsApi: any = {
    url: `/clms/v1/teachers/my-lesson?${queryString.stringify({
      size: 500,
      ...param,
    })}`,
    method: 'get',
  }
  if (cancelParams) optionsApi = { ...optionsApi, ...cancelParams }
  return api(optionsApi)
}
export const getSignatureLesson = (data: any) => {
  return api({
    url: `/clms/classes/lessons/get-join-signature`,
    method: 'post',
    data,
  })
}
export const getSignatureEvent = (data: any) => {
  return api({
    url: `/css/v1/fly-courses/get-join-signature`,
    method: 'post',
    data,
  })
}
export const getSignatureCourse = (data: any) => {
  return api({
    url: `/css/v1/course-sale/get-join-signature`,
    method: 'post',
    data,
  })
}
export const getLiveLink = (data: any) => {
  return api({
    url: `/clms/classes/lessons/get-live-link`,
    method: 'post',
    data,
  })
}
export const getZoomInfo = (id: number | string) => {
  return api({
    url: `/clms/v1/live-lesson/meeting-info`,
    method: 'get',
    params: { id },
  })
}

///(để lấy Trạng thái hồ sơ, trạng thái xét duyệt hồ sơ, Trình độ, môn học, chủ đề, ngôn ngữ, tỉnh thành phố, múi giờ dropdown)
export const getGeneralInfo = () => {
  return api({
    url: `/tns/v1/my-profile/general-info`,
    method: 'get',
  })
}

///API lấy quận, huyện, phường xã
export const getGeneralGeoData = (params?: any) => {
  return api({
    url: `/tns/v1/my-profile/geographic-data`,
    method: 'get',
    params,
  })
}

export const getDistrictsInfo = async (params: any) => {
  return api({
    url: '/utilities/v2/locations/districts',
    method: 'get',
    params,
  })
}

export const getWardsInfo = async (params: any) => {
  return api({
    url: '/utilities/v2/locations/wards',
    method: 'get',
    params,
  })
}

export const getProvincesInfo = async () => {
  return api({
    url: '/utilities/v2/locations/provinces',
    method: 'get',
  })
}

export const getTeacherProfile = () => {
  return api({
    url: `/tns/v1/my-profile/detail`,
    method: 'get',
  })
}

export const createTeacherProfile = (data: ICreateTeacherProfile) => {
  return api({
    url: `/tns/v1/my-profile/create`,
    method: 'post',
    data,
  })
}

export const updateTeacherProfile = (data: IUpdateTeacherProfile) => {
  return api({
    url: `/tns/v1/my-profile/update`,
    method: 'post',
    data,
  })
}

export const registerForApproval = () => {
  return api({
    url: `/tns/v1/my-profile/submit-for-approval`,
    method: 'post',
  })
}

export const listRequestApproval = (params: any) => {
  return api({
    url: `/tns/v1/my-submissions`,
    method: 'get',
    params,
  })
}

export const getDetailRequestApproval = (params: any) => {
  return api({
    url: `/tns/v1/my-submissions/detail`,
    method: 'get',
    params,
  })
}

export const getMyLessonIncome = (params: any) => {
  return api({
    url: '/tns/v1/my-lesson-income',
    method: 'get',
    params,
  })
}
