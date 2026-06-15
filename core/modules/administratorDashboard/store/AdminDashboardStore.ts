import { defineStore } from "pinia";
import {
  getAllMovies,
  getAllTheatres,
  getAllUsers,
  getSeatByIsBooked,
} from "../infrastructure/AdminDashboardService";
import type { ISeatResponse } from "~/models/Seat";
import type { IUserResponse } from "~/models/User";
import type { ITheatreResponse } from "~/models/Theatre";
import type { IMovieResponse } from "~/models/Movie";

interface IState {
  seats: ISeatResponse[];
  theatres: ITheatreResponse[];
  movies: IMovieResponse[];
  users: IUserResponse[];
}

export const useAdminDashboardStore = defineStore("admin-dashboard", {
  state: (): IState => ({
    seats: [],
    theatres: [],
    movies: [],
    users: [],
  }),
  actions: {
    async getSeatByIsBooked(search: string = "") {
      const response = await getSeatByIsBooked(search);
      if (response.status) {
        this.seats = response.data ? response.data : [];
      } else {
        console.error("Failed to fetch seats:", response.message);
      }
    },

    async getAllMovies() {
      const response = await getAllMovies();
      if (response.status) {
        this.movies = response.data;
      } else {
        console.error("Failed to fetch movies:", response.message);
      }
    },

    async getAllTheatres() {
      const response = await getAllTheatres();
      if (response.status) {
        this.theatres = response.data;
      } else {
        console.error("Failed to fetch theatres:", response.message);
      }
    },

    async getAllUsers() {
      const response = await getAllUsers();
      if (response.status) {
        this.users = response.data;
      } else {
        console.error("Failed to fetch users:", response.message);
      }
    },

    async fetchData() {
      try {
        await Promise.all([
          this.getAllMovies(),
          this.getAllTheatres(),
          this.getAllUsers(),
        ]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    },
  },
  getters: {},
});
