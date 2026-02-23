export interface UserAccount {
  name: string;
  phone: string;
  password: string;
}
export interface DataLoginProps {
  clientId: string;
  userType: string;
  grantType: string;
  username: string;
  password: string;
  token?: string;
}

export interface DataLoginPropsV2 {
  clientId: string;
  grantType: string;
  username?: string;
  password?: string;
  token?: string;
}
export interface DataRegisterProps {
  name?: string;
  phone?: string;
  password?: string;
  passwordCheck?: string;
  referenceCode?: string;
  email?: string;
}
export interface DataResendOtpProps {
  token: string;
  ownerId: string;
  featureType: string;
}
export interface DataSubmitRegistrationProps {
  token: string;
  ownerId?: string;
  secret: string;
  password?: string;
}

export interface UserUpdateProps {
  avatar: string;
  name: string;
  sex: string;
  dateOfBirth: string;
  address: string;
}

export interface DeleteDataProps {
  password: string;
  reason: string;
}

export interface DataSettingsNotiProps {
  settings: {
    ["zalo.lessonSchedule"]: string;
    ["zalo.generalReminder"]: string;
    ["zalo.courseAndNews"]: string;
    ["email.lessonSchedule"]: string;
    ["email.generalReminder"]: string;
    ["email.courseAndNews"]: string;
  };
}

export interface ChangePasswordAccountProps {
  oldPassword: string;
  newPassword: string;
  token?: string;
  secret?: string;
}

export interface AddLoginTypeAccountProps {
  type: string;
  token?: string;
  context?: any;
}

export interface RemoveLoginTypeAccountProps {
  type: string;
}

///FORGOT-PASSWORD
export interface SendOtpForgotPasswordProps {
  email?: string;
  phone?: number;
}

export interface OtpAuthenForgotPasswordProps {
  token: string;
  secret: string;
}

export interface SetPasswordProps {
  password: string;
  token: string;
  secret: string;
}

export interface userUpdatePhoneProds {
  auth: DataSubmitRegistrationProps;
  data: DataRegisterProps;
}
export interface DataRegisterPropsV2 {
  name?: string;
  phone?: string;
  password?: string;
  passwordCheck?: string;
  referenceCode?: string;
}

export interface AddLoginTypeAccountProps {
  token?: string;
  type: string;
}
