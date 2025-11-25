export interface ResponseDataModel<T> {
  body?: T | null;
  message: string;
  status_code: number;
  success: boolean;
}