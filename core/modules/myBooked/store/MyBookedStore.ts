import { defineStore } from "pinia";
import { getUserBooked, putBookSeat } from "../infrastructure/MyBookedService";
import type { ISeatResponse } from "~/models/Seat";

interface IState {
  bookedSeats: ISeatResponse[];
}

export const useMyBookedStore = defineStore("my-booked", {
  state: (): IState => ({
    bookedSeats: [],
  }),
  actions: {
    async fetchUserBooked() {
      const res = await getUserBooked();
      if (res.status) {
        this.bookedSeats = res.data.seats;
      } else {
        console.log("Failed to fetch user booked seats:", res.message);
      }
    },

    async bookSeat(seatId: string) {
      const res = await putBookSeat(seatId);
      if (res.status) {
        return res;
      } else {
        console.log("Failed to book seat:", res.message);
      }
    },
  },
  getters: {},
});
