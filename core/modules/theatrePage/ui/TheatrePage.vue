<script setup lang="ts">
import { useMainPageStore } from "../store/TheatrePageStore";

// let ws: WebSocket

const store = useMainPageStore()

const bookSeat = (theatreId: string) => {
    navigateTo(`/theatres/${theatreId}/booking`)
}

onMounted(async () => {
    // ws = new WebSocket('ws://localhost:8080/ws')

    // ws.onopen = () => {
    //     console.log('Connected')
    // }

    // ws.onmessage = (event) => {
    //     const data = JSON.parse(event.data)

    //     console.log(data)
    // }

    // ws.onclose = () => {
    //     console.log('Disconnected')
    // }

    await store.getTheatres()
})

// onUnmounted(() => {
//     ws?.close()
// })
</script>

<template>

    <div class="row">
        <div class="col-12">
            <h4 class="my-4">โรงภาพยนตร์</h4>
        </div>
        <div v-for="theatre in store.theatres" class="col-12 col-md-4" :key="theatre.id">
            <div class="card card-body m-1">
                <h5 class="card-title">{{ theatre.theatre_name }}</h5>
                <span class="card-text">กำลังฉาย: {{ theatre.movie.name }}</span>
                <span class="card-text">จำนวนที่เหลือ: {{ theatre.available_seats }}/{{ theatre.total_seats
                }}</span>

                <BButton variant="primary" class="w-100 mt-3" @click="bookSeat(theatre.id)">จองที่นั่ง</BButton>
            </div>
        </div>
    </div>
    
</template>
