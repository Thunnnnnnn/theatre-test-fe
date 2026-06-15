import { defineStore } from "pinia";

import type { ITheatreResponse } from "~/models/Theatre";
import { getAllTheatres } from "../infrastructure/MainPageService";

interface IState {
  theatres: ITheatreResponse[];
}

export const useMainPageStore = defineStore("main-page", {
  state: (): IState => ({
    theatres: [],
  }),
  actions: {
    async getTheatres() {
      const res = await getAllTheatres();

      if (res.status) {
        this.theatres = res.data;
      }
    },
  },
  getters: {},
});
