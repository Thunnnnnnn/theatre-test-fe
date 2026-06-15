<script setup lang="ts">
import AdministratorDashboard from '../../core/modules/administratorDashboard/ui/AdministratorDashboard.vue'

definePageMeta({
    middleware: ['admin']
})

useHead({
    title: 'Admin Dashboard',
})
</script>
<template>
    <AdministratorDashboard />
</template>