import { defineStore } from "pinia";
import type { IUser } from "../infrastructure/UserModel";
import { login, getProfile } from "../infrastructure/UserService";

interface IState {
  user: IUser | null;
}

export const useUserStore = defineStore("user", {
  state: (): IState => ({
    user: {
      id: "",
      full_name: "",
      email: "",
      first_name: "",
      surname: "",
      google_id: "",
      picture: "",
      verified_email: false,
      role: "",
    },
  }),
  actions: {
    async userLogin(credential: string) {
      const res = await login(credential);

      if (res.status) {
        this.user = res.data.user;

        localStorage.setItem("token", res.data.accessToken);

        navigateTo("/");
      } else {
        console.log("Login Failed:", res.message);
      }
    },

    async getProfile() {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("No token found");
        return;
      }
      const res = await getProfile();

      if (res.status) {
        this.user = res.data;
      }
    },
  },
  getters: {},
});
