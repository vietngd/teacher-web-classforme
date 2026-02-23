import api from "./api";

export const postFeedback = async (body: {
  lessonId: string;
  rating: number;
  note: string;
}) => {
  return api({
    method: "post",
    data: body,
    url: "/clms/v1/my-classes/lessons/feedback",
  });
};
