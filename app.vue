<script lang="ts" setup>
import { useUserStore } from './core/modules/login/store/UserStore';


const store = useUserStore();
onMounted(async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    navigateTo('/login');
  } else {
    await store.getProfile();
    setTimeout(() => {
      if (store.user!.role === "ADMIN") {
        navigateTo('/administrator');
      } else {
        navigateTo('/');
      }
    }, 1500);
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
