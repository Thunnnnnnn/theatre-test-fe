import { defineStore } from "pinia";
import { login } from "../infrastructure/AdminService";
import { useUserStore } from "../../login/store/UserStore";

interface IState {}

export const useAdminStore = defineStore("admin", {
  state: (): IState => ({}),
  actions: {
    async adminLogin(username: string, password: string) {
      const res = await login(username, password);
      const store = useUserStore();
      if (res.status) {
        store.user = res.data.user;

        localStorage.setItem("token", res.data.accessToken);

        navigateTo("/administrator");
      } else {
        console.log("Login Failed:", res.message);
      }
    },
  },
  getters: {},
});
