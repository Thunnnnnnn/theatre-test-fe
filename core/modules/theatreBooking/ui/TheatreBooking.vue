<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useTheatreBookingStore } from '../store/theatreBookingStore';

let ws: WebSocket

const route = useRoute();
const store = useTheatreBookingStore();
const showModal = ref(false);
const selectedSeatId = ref<string | null>(null);

const checkStatusColor = (isBooked: boolean, isHolded: boolean) => {
    if (isHolded && !isBooked) {
        return 'outline-secondary';
    } else if (isBooked && isHolded) {
        return 'danger';
    } else {
        return 'outline-primary';
    }

}

const selectSeat = (seatId: string) => {
    selectedSeatId.value = seatId;
    showModal.value = true;
}

const holdSeat = async () => {
    const res = await store.holdSeat(selectedSeatId.value!);

    const { $swal } = useNuxtApp()

    if (res?.status) {
        // @ts-ignore
        $swal.fire({
            html: 'จองที่นั่งสำเร็จ กรุณาทำการชำระเงินภายใน 5 นาที เพื่อยืนยันการจอง ที่เมนู "การจองของฉัน"',
            // html: `This is the message description with some details.`,
            icon: 'success',
            showConfirmButton: false,
            toast: true,
            timer: 3000,
            timerProgressBar: true,
            position: 'top-end',
            customClass: {
                popup: 'my-toast',
                icon: 'icon-center',
                title: 'left-gap',
                content: 'left-gap',
            }
        })
    } else {
        // @ts-ignore
        $swal.fire({
            html: 'จองที่นั่งไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
            icon: 'error',
            showConfirmButton: false,
            toast: true,
            timer: 3000,
            timerProgressBar: true,
            position: 'top-end',
            customClass: {
                popup: 'my-toast',
                icon: 'icon-center',
                title: 'left-gap',
                content: 'left-gap',
            }
        })
    }
    showModal.value = false;
}

const hideModal = () => {
    selectedSeatId.value = null;
    showModal.value = false;
}


onMounted(async () => {
    ws = new WebSocket('ws://localhost:8080/ws')

    ws.onopen = () => {
        console.log('Connected')
    }

    ws.onmessage = async (event) => {
        const data: { event: string, seatId: string, seatIds?: string[] } = JSON.parse(event.data)

        if (data.event) {
            await store.getSeatsByTheatreId(route.params.id as string);
        }
    }

    ws.onclose = () => {
        console.log('Disconnected')
    }

    await store.getTheatre(route.params.id as string);
    await store.getSeatsByTheatreId(route.params.id as string);
})


onUnmounted(() => {
    ws?.close()
})
</script>

<template>
    <div>

        <BButton variant="outline-danger" class="mb-3" @click="$router.back()">
            <svg xmlns="http://www.w3.org/2000/svg" id="Outline" viewBox="0 0 24 24" width="16" height="16"
                fill="currentColor" class="mb-1 me-1">
                <path
                    d="M17.17,24a1,1,0,0,1-.71-.29L8.29,15.54a5,5,0,0,1,0-7.08L16.46.29a1,1,0,1,1,1.42,1.42L9.71,9.88a3,3,0,0,0,0,4.24l8.17,8.17a1,1,0,0,1,0,1.42A1,1,0,0,1,17.17,24Z" />
            </svg>
            ย้อนกลับ
        </BButton>
        <h3 class="my-3">จองที่นั่ง</h3>
        <h5 class="mb-3">{{ store.theatre.theatre_name }} - {{ store.theatre.movie ? store.theatre.movie.name : '' }}
        </h5>
        <div class="d-flex mb-4 gap-3 align-items-center">
            <div class="d-flex gap-1 align-items-center">
                <div style="color: #0d6efd; height: 20px; width: 20px; background-color: #0d6efd; border-radius: 50%;">
                </div>
                <span>ว่าง</span>
            </div>
            <div class="d-flex gap-1 align-items-center">
                <div style="color: #6c757d; height: 20px; width: 20px; background-color: #6c757d; border-radius: 50%;">
                </div>
                <span>กำลังถูกจอง</span>
            </div>
            <div class="d-flex gap-1 align-items-center">
                <div style="color: #dc3545; height: 20px; width: 20px; background-color: #dc3545; border-radius: 50%;">
                </div>
                <span>ถูกจองแล้ว</span>
            </div>
        </div>

        <div class="card p-3" style="overflow-x: auto;">
            <div v-for="row in store.theatre.rows" :key="row"
                class="d-flex gap-3 align-items-center my-1 justify-content-center">
                <div v-for="seat in store.theatre.seats_per_row" :key="seat" class="">
                    <BButton
                        :variant="checkStatusColor(store.seats.find(s => s.row === row && s.number === seat)?.is_booked!, store.seats.find(s => s.row === row && s.number === seat)?.is_holded!)"
                        size="sm" style="width: 52px; height: 52px;"
                        :disabled="store.seats.find(s => s.row === row && s.number === seat)?.is_booked! || store.seats.find(s => s.row === row && s.number === seat)?.is_holded!"
                        @click="selectSeat(store.seats.find(s => s.row === row && s.number === seat)!.id)">

                        {{ String.fromCharCode(64 + row) }}{{ seat }}
                    </BButton>
                </div>
            </div>
        </div>
    </div>

    <BModal v-model="showModal" id="hold-seat-modal" title="จองที่นั่ง" hide-footer @ok="holdSeat()"
        @hidden="hideModal()">
        <p class="">คุณต้องการจองที่นั่งนี้หรือไม่?</p>
    </BModal>

</template>

<style scoped>

</style>