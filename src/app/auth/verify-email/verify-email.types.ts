export type VerifyEmailStatus = 'loading' | 'success' | 'error';

export type VerifyEmailBody = {
  token: string;
};
