import { useUserStore } from "~/core/modules/login/store/UserStore";

export default defineNuxtRouteMiddleware(() => {
  const store = useUserStore();

  if (!store.user?.id) {
    return navigateTo("/login");
  }

  if (store.user?.role !== "ADMIN") {
    return navigateTo("/administrator/login");
  }
});
