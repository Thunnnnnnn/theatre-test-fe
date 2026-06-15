import api from "~/services/http";
import type { IResponse } from "~/models/http";
import type { ITheatreResponse } from "~/models/Theatre";

const getAllTheatres = async (): Promise<IResponse<ITheatreResponse[]>> => {
  try {
    const response = await api.get("/theatres");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export { getAllTheatres };
