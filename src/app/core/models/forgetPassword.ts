export interface IForgetPassword {
  email: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface IConfirmEmail {
  email: string;
}

export interface ISendOTP {
  email: string;
  otp: string;
}
