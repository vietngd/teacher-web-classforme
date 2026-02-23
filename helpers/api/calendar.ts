import api from "./api";
export const getListEvent = async (params: {
  from: string;
  to: string;
  category?: string;
}) => {
  return await api({
    url: `/utilities/calendar/mine`,
    method: "get",
    params,
  });
};
export const createEvent = async (body: {
  name: string;
  startAt: string;
  description: string;
}) => {
  return await api({
    url: `/utilities/calendar/reminder`,
    method: "post",
    data: body,
  });
};
export const updateEvent = async (
  id: string,
  body: {
    name: string;
    startAt: string;
    description: string;
  }
) => {
  return await api({
    url: `/utilities/calendar/reminder/${id}`,
    method: "put",
    data: body,
  });
};
export const deleteEvent = async (id: string) => {
  return await api({
    url: `/utilities/calendar/reminder/${id}`,
    method: "delete",
  });
};
