import api from "./api";

export const getStatistic = (params: any) => {
  return api({
    url: `/tns/v1/teaching/statistic-report`,
    method: "get",
    params,
  });
};
