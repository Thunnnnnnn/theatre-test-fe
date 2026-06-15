<script setup lang="ts">
import AdministratorLoginPage from '../../core/modules/administratorLogin/ui/AdministratorLoginPage.vue'

definePageMeta({
    layout: 'login',
})

useHead({
    title: 'Admin Login',
})
</script>

<template>
    <AdministratorLoginPage />
</template>