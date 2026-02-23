import {
  ChangePasswordAccountProps,
  DataLoginProps,
  DataLoginPropsV2,
  DataRegisterProps,
  DataResendOtpProps,
  DataSettingsNotiProps,
  DataSubmitRegistrationProps,
  DeleteDataProps,
  OtpAuthenForgotPasswordProps,
  RemoveLoginTypeAccountProps,
  SendOtpForgotPasswordProps,
  SetPasswordProps,
  userUpdatePhoneProds,
  UserUpdateProps
} from "../interfaces/acoount";
import api from "./api";

// SUBJECT
export const getProfile = async () => {
  return await api({
    url: `/mid/v1/users/profile`,
    method: "get",
  });
};
export const login = async (data: DataLoginProps) => {
  return await api({
    url: `/mid/v1/auth/login`,
    method: "post",
    data,
  });
};
export const logout = async () => {
  return await api({
    url: `/mid/v1/auth/logout`,
    method: "post",
  });
};
export const actionRefreshToken = async (data: any) => {
  return await api({
    url: `/mid/v1/auth/refresh-token`,
    method: "post",
    data,
  });
};
export const registerByPhone = async (data: DataRegisterProps) => {
  return await api({
    url: `/mid/v1/users/register-by-phone`,
    method: "post",
    data,
  });
};
export const resendOtp = async (data: DataResendOtpProps) => {
  return await api({
    url: `/mid/v1/users/resend-otp`,
    method: "post",
    data,
  });
};
export const submitRegistration = async (data: DataSubmitRegistrationProps) => {
  return await api({
    url: `/mid/v1/users/submit-registration`,
    method: "post",
    data: {
      ...data,
      userTypes: ["TEACHER"],
    },
  });
};

export const updateUser = async (data: UserUpdateProps) => {
  return await api({
    url: `/ams/v1/users/profile`,
    method: "put",
    data,
  });
};

export const requestIdentify = async (data: DataRegisterProps) => {
  return await api({
    url: `/mid/v1/users/profile/request-identify`,
    method: "post",
    data,
  });
};

export const profileIdentity = async (data: userUpdatePhoneProds) => {
  return await api({
    url: `/mid/v1/users/profile/identity`,
    method: "put",
    data,
  });
};

export const deleteAccount = async (data: DeleteDataProps) => {
  return await api({
    url: "/mid/v1/users/delete",
    method: "post",
    data,
  });
};

export const createUploadUrl = async (data: any) => {
  return await api({
    url: `/assets/v1/files/create-signed-upload-url`,
    method: "post",
    data,
    headers: {
      "x-uploader-code": "user-avatar-quiz!456",
    },
  });
};
export const getAchievement = async (params: any) => {
  return await api({
    url: `/adaptive-learning/v1/watch-mee/user-achievement`,
    method: "get",
    params,
  });
};

export const getSettingsNoti = async (cancelParams?: any) => {
  let optionsApi: any = {
    url: `/messaging/v1/notifications/settings/mine`,
    method: "get",
  };
  if (cancelParams) optionsApi = { ...optionsApi, ...cancelParams };
  return await api(optionsApi);
};

export const updateSettingsNoti = async (data: DataSettingsNotiProps) => {
  return await api({
    url: `/messaging/v1/notifications/settings/mine`,
    method: "PATCH",
    data,
  });
};

export const changePasswordAccount = async (
  data: ChangePasswordAccountProps
) => {
  return await api({
    url: `/mid/v2/users/change-password`,
    method: "post",
    data,
  });
};

export const removeLoginTypeAccount = async (
  data: RemoveLoginTypeAccountProps
) => {
  return await api({
    url: `/mid/v1/users/remove-login-type`,
    method: "post",
    data,
  });
};

///FORGOT-PASSWORD
export const sendOtpForgotPassword = async (
  data: SendOtpForgotPasswordProps
) => {
  return await api({
    url: `/mid/v1/users/forgot-password`,
    method: "post",
    data,
  });
};

export const otpAuthenForgotPassword = async (
  data: OtpAuthenForgotPasswordProps
) => {
  return await api({
    url: `/mid/v1/users/validate-2fa-token`,
    method: "post",
    data,
  });
};

export const setPassword = async (data: SetPasswordProps) => {
  return await api({
    url: `/mid/v1/users/set-password`,
    method: "post",
    data,
  });
};

export const loginV2 = async (data: DataLoginPropsV2) => {
  return await api({
    url: `/mid/v1/auth/login`,
    method: "post",
    data,
  });
};

export interface DataLoginZaloProps {
  clientId: string;
  type: string;
  context: any;
}

export const loginZalo = async (data: DataLoginZaloProps) => {
  return await api({
    url: `/mid/v1/auth/login/oauth2/handler`,
    method: "post",
    data,
  });
};

export const validateOTP = async (data: DataSubmitRegistrationProps) => {
  return await api({
    url: `/mid/v1/users/validate-2fa-token`,
    method: "post",
    data,
  });
};

export const forgotPassword = async (data: DataRegisterProps) => {
  return await api({
    url: `/mid/v1/users/forgot-password`,
    method: "post",
    data,
  });
};

export const fetSetPassword = async (data: DataSubmitRegistrationProps) => {
  return await api({
    url: `/mid/v1/users/set-password`,
    method: "post",
    data,
  });
};

export const addLoginTypeAccount = async (data: any) => {
  return await api({
    url: `/mid/v1/auth/login/oauth2/openid`,
    method: "post",
    data,
  });
};

export const addLoginTypeAccountOauth2 = async (data: any) => {
  return await api({
    url: `/mid/v1/auth/login/oauth2/handler`,
    method: "post",
    data,
  });
};
export const checkSubmission = async () => {
  return await api({
    url: `/tns/v1/my-profile/check-submission`,
    method: "get",
  });
};
