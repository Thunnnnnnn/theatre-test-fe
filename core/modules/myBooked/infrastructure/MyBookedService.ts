import api from "~/services/http";
import type { IResponse } from "~/models/http";
import type { ISeatResponse } from "~/models/Seat";

const getUserBooked = async (): Promise<
  IResponse<{ seats: ISeatResponse[] }>
> => {
  try {
    const response = await api.get("/seats/user-booked");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch user booked seats:", error);
    throw error;
  }
};

const putBookSeat = async (
  seatId: string,
): Promise<IResponse<ISeatResponse>> => {
  try {
    const response = await api.put(`/seats/booked/${seatId}`);
    return response.data;
  } catch (error) {
    console.error("Failed to book seat:", error);
    throw error;
  }
};

export { getUserBooked, putBookSeat };
