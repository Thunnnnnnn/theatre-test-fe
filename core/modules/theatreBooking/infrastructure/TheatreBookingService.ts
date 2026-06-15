import api from "~/services/http";
import type { IResponse } from "~/models/http";
import type { ITheatreResponse } from "~/models/Theatre";
import type { ISeatResponse } from "~/models/Seat";

const getOneTheatre = async (
  id: string,
): Promise<IResponse<ITheatreResponse>> => {
  try {
    const response = await api.get(`/theatres/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const getSeatsByTheatreId = async (
  id: string,
): Promise<IResponse<ISeatResponse[]>> => {
  try {
    const response = await api.get(`/seats/theatre/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const holdSeat = async (seatId: string): Promise<IResponse<null>> => {
  try {
    const response = await api.put(`/seats/hold/${seatId}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export { getOneTheatre, getSeatsByTheatreId, holdSeat };
