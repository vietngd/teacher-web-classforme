import api from "@mfc/helpers/api/api";

export const getMyPayments = async (data?: any) => {
  let optionsApi: any = {
    url: `/accounts/v1/payment-info`,
    method: "get",
    data: { ...data },
  };
  return await api(optionsApi);
};

export const getBanks = async () => {
  let optionsApi: any = {
    url: `/accounts/v1/banks`,
    method: "get",
  };
  return await api(optionsApi);
};

export const createMyPayment = async (data: any) => {
  return await api({
    url: `/accounts/v1/payment-info`,
    method: "post",
    data,
  });
};

export const updateMyPayment = async (id: number, data: any) => {
  return await api({
    url: `/accounts/v1/payment-info/${id}`,
    method: "put",
    data,
  });
};

export const deletePayment = async (id: number) => {
  return await api({
    url: `/accounts/v1/payment-info/${id}`,
    method: "delete",
  });
};

export const getDetailContract = async () => {
  return await api({
    url: `/tns/v1/my-contract/detail`,
    method: "get",
  });
};

export const updateDetailContract = async (data: any) => {
  return await api({
    url: `/tns/v1/my-contract/update`,
    method: "post",
    data,
  });
};
