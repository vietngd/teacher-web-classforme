import api from "./api";
export const getOverview = () => {
  return api({
    url: `/tns/v1/teaching/overview`,
    method: "get",
  });
};
export const getBanner = (params: any) => {
  return api({
    url: `/marketing/v1/banner/search`,
    method: "get",
    params,
  });
};
