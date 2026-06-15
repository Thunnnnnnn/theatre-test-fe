import api from "~/services/http";
import type { IResponse } from "~/models/http";
import type { IUser } from "../../login/infrastructure/UserModel";

interface IUserResponse {
  accessToken: string;
  user: IUser;
}

const login = async (
  username: string,
  password: string,
): Promise<IResponse<IUserResponse>> => {
  try {
    const response = await api.post("/auth/admin", { username, password });
    return response.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};

export { login };
