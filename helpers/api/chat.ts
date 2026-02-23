import { ContentSendMessageProps } from '../interfaces'
import { AttachmentByGroupProps } from '../interfaces/chat'
import api from './api'

export const getChatBotList = () => {
  return api({
    url: `/chat-mee/bots`,
    method: 'get',
    params: { page: 0, size: 20 },
  })
}
export const startMeeGroup = (botId: number) => {
  return api({
    url: `/chat-mee/groups/start-mee`,
    method: 'post',
    data: { botId },
  })
}
export const getCurrentGroup = () => {
  return api({
    url: `/chat-mee/groups/current`,
    method: 'get',
  })
}
export const getHistoryGroup = (groupId: number, lastId?: number) => {
  let params: any = { groupId, limit: 20 }
  if (lastId) params = { ...params, lastId }
  return api({
    url: `/chat/messages/backward`,
    method: 'get',
    params,
  })
}
export const sendMessage = (groupId: number, content: ContentSendMessageProps) => {
  return api({
    url: `/chat-mee/bots/send-message`,
    method: 'post',
    data: { groupId, content },
  })
}

export const getUserPublicInfo = (userIds: Array<string | number>) => {
  return api({
    url: `/ams/v1/users/public-info`,
    method: 'post',
    data: { ids: userIds },
  })
}
export const getGroupsChat = (param: any, cancelParams?: any) => {
  let optionsApi: any = {
    method: 'get',
    url: '/chat/v1/groups/load-more',
    params: { limit: 20, ...param },
  }
  if (cancelParams) optionsApi = { ...optionsApi, ...cancelParams }
  return api(optionsApi)
}
export const getGroupsSupportChat = (param: any, cancelParams?: any) => {
  let optionsApi: any = {
    method: 'get',
    url: '/chat/v1/groups/supporters',
    params: { limit: 20, ...param },
  }
  if (cancelParams) optionsApi = { ...optionsApi, ...cancelParams }
  return api(optionsApi)
}
export const startSupportChat = (supporterUai: string) => {
  return api({
    url: `/chat/v1/groups/supporters/start`,
    method: 'post',
    data: { supporterUai },
  })
}
export const getGroupDetail = (params: any) => {
  return api({
    url: `/chat/v1/groups/detail`,
    method: 'get',
    params,
  })
}

export const searchUserAndGroup = (params: any) => {
  return api({
    url: `/chat/v1/suggestions/search`,
    method: 'get',
    params,
  })
}

export const createGroup = (data: any) => {
  return api({
    url: `/chat/v1/groups/start`,
    method: 'post',
    data,
  })
}

export const createUploadUrlChat = async (data: any, fileType: 'files' | 'medias' = 'medias') => {
  return await api({
    url: `/assets/v1/files/create-signed-upload-url`,
    method: 'post',
    data,
    headers: {
      'x-uploader-code': fileType === 'files' ? 'chat-file-xs2' : 'chat-media-few1',
    },
  })
}

export const actionArchive = (id: number, action: string) => {
  return api({
    url: `/chat/v1/groups/do-action`,
    method: 'post',
    data: { id, action },
  })
}

// Api load messages trong group:
export const getHistoryMessageBackwardGroup = (groupId: number, lastId?: number) => {
  let params: any = { groupId, limit: 20 }
  if (lastId) params = { ...params, lastId }
  return api({
    url: `/chat/v1/messages/backward`,
    method: 'get',
    params,
  })
}

export const getHistoryMessageForwardGroup = (groupId: number, lastId?: number) => {
  let params: any = { groupId, limit: 20 }
  if (lastId) params = { ...params, lastId }
  return api({
    url: `/chat/v1/messages/forward`,
    method: 'get',
    params,
  })
}

///đếm số lượng các group chưa đọc (hiển thị trên header trang)
export const getCountMessageGroupUnread = () => {
  return api({
    url: `/chat/v1/notification/new-groups`,
    method: 'get',
  })
}
///khi ấn vào mục hộp thoại, update chưa đọc về 0
export const updateCountMessageGroupRead = () => {
  return api({
    url: `/chat/v1/notification/seen`,
    method: 'post',
  })
}
///Api lấy trạng thái online của người dùng
export const getMemberOnlineStatus = (body: Array<string>) => {
  return api({
    url: `/chat/v1/members/get-online`,
    method: 'post',
    data: { uais: body },
  })
}

export const searchSuggestionsChat = (params: any) => {
  return api({
    url: `/chat/v1/suggestions/search`,
    method: 'get',
    params,
  })
}

///Api lấy danh sach tep dinh kem trong group
export const getListAttachmentByGroup = (params: AttachmentByGroupProps) => {
  return api({
    url: `/chat/v1/groups/media/load-more?types=media&types=file`,
    method: 'get',
    params: { ...params },
  })
}

///Api lấy lession right panel group chat
export const getListLession = (params: any) => {
  return api({
    url: `/clms/v1/teaching/search-in-chat`,
    method: 'get',
    params: { ...params },
  })
}

///Api lấy get group member detail
export const getGroupMemberDetail = (params: any) => {
  return api({
    url: `/chat/v1/groups/member-detail`,
    method: 'get',
    params,
  })
}

// /chat/v1/notification/new-groups
export const getNewGroups = (params?: any) => {
  return api({
    url: '/chat/v1/notification/new-groups',
    method: 'get',
    params: params ? params : {},
  })
}
export const startGroupChat = (data: any) => {
  return api({
    url: `/chat/v1/groups/start`,
    method: 'post',
    data,
  })
}
