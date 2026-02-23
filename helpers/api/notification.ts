import api from "./api";

const headers = {
  "x-msg-app": "CFM",
};

export const registerNotification = (firebaseToken: string) => {
  return api({
    headers,
    url: "/messaging/notifications/register",
    method: "post",
    data: { token: firebaseToken },
  });
};

export const seenNotification = () => {
  return api({
    headers,
    url: "/messaging/notifications/seen",
    method: "post",
  });
};

export const getCountNotSeenNotification = () => {
  return api({
    headers,
    url: "/messaging/notifications/count-not-seen",
    method: "get",
  });
};

export const getListNotifications = (params: any) => {
  return api({
    headers,
    url: "/messaging/notifications/load-more",
    method: "get",
    params,
  });
};

export const getNotificationDetail = (params: any) => {
  return api({
    headers,
    url: "/messaging/notifications/detail",
    method: "get",
    params,
  });
};

export const markReadNotification = (data: any) => {
  return api({
    headers,
    url: "/messaging/notifications/mark-read",
    method: "post",
    data,
  });
};
