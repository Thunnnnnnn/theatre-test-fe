export interface IUserResponse {
  id: string;
  full_name: string;
  email: string;
  first_name: string;
  surname: string;
  google_id: string;
  picture: string;
  verified_email: boolean;
  role: "USER" | "ADMIN";
  created_at: string;
  updated_at: string;
}
