import api from "~/services/http";
import type { IResponse } from "~/models/http";
import type { IUserResponse } from "~/models/User";
import type { ITheatreResponse } from "~/models/Theatre";
import type { IMovieResponse } from "~/models/Movie";
import type { ISeatResponse } from "~/models/Seat";

const getSeatByIsBooked = async (
  search: string = "",
): Promise<IResponse<ISeatResponse[]>> => {
  try {
    const response = await api.get(`/seats/booked?keyword=${search}`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch booked seats:", error);
    throw error;
  }
};

const getAllMovies = async (): Promise<IResponse<IMovieResponse[]>> => {
  try {
    const response = await api.get("/movies");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch movies:", error);
    throw error;
  }
};

const getAllTheatres = async (): Promise<IResponse<ITheatreResponse[]>> => {
  try {
    const response = await api.get("/theatres");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch theatres:", error);
    throw error;
  }
};

const getAllUsers = async (): Promise<IResponse<IUserResponse[]>> => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch users:", error);
    throw error;
  }
};

export { getSeatByIsBooked, getAllMovies, getAllTheatres, getAllUsers };
