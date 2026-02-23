import api from "./api";

export const getCode = () => {
  return api({
    url: "ams/v1/user-references/my-code",
    method: "get",
  });
};

export const postCode = (code: string) => {
  return api({
    url: "ams/v1/user-references/reference",
    method: "post",
    data:{
      referenceCode:code
    },
  });
};
