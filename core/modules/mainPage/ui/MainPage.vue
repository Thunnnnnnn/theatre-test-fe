<script setup lang="ts">
import { useMainPageStore } from "../store/MainPageStore";

const store = useMainPageStore()

const bookSeat = (theatreId: string) => {
    navigateTo(`/theatres/${theatreId}/booking`)
}

onMounted(async () => {
    await store.getTheatres()
})


</script>

<template>
    <div class="card w-100 h-100">
        <div class="card-body d-flex flex-column align-items-center justify-content-center gap-3">
            <h3 class="card-title">Main Page</h3>

            <BButton variant="primary" size="lg" @click="navigateTo('/theatres')">
                จองที่นั่ง
            </BButton>
        </div>
    </div>
</template>
