import { defineStore } from "pinia";

import type { ITheatreResponse } from "~/models/Theatre";
import {
  getOneTheatre,
  getSeatsByTheatreId,
  holdSeat,
} from "../infrastructure/TheatreBookingService";
import type { ISeatResponse } from "~/models/Seat";

interface IState {
  theatre: ITheatreResponse;
  seats: ISeatResponse[];
}

export const useTheatreBookingStore = defineStore("theatre-booking", {
  state: (): IState => ({
    theatre: {} as ITheatreResponse,
    seats: [],
  }),
  actions: {
    async getTheatre(id: string) {
      const res = await getOneTheatre(id);

      if (res.status) {
        this.theatre = res.data;
      }
    },

    async getSeatsByTheatreId(id: string) {
      const res = await getSeatsByTheatreId(id);

      if (res.status) {
        this.seats = res.data;
      }
    },

    async holdSeat(seatId: string) {
      const res = await holdSeat(seatId);

      if (res.status) {
        // await this.getSeatsByTheatreId(this.theatre.id);

        return res;
      }
    },
  },
  getters: {},
});
