import api from "~/services/http";
import type { IUser } from "./UserModel";
import type { IResponse } from "~/models/http";

interface IUserResponse {
  accessToken: string;
  user: IUser;
}

const login = async (token: string): Promise<IResponse<IUserResponse>> => {
  try {
    const response = await api.post("/auth/google", { credential: token });
    return response.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};

const getProfile = async (): Promise<IResponse<IUser>> => {
  try {
    const response = await api.get("/users/profile");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    throw error;
  }
};

export { login, getProfile };
