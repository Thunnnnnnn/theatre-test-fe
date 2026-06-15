<script lang="ts" setup>
import { useMyBookedStore } from "../store/MyBookedStore";

let ws: WebSocket
const { $swal } = useNuxtApp()

const store = useMyBookedStore();
const showModal = ref(false);
const selectedSeatId = ref<string | null>(null);
const fields = [
    { key: "theatre", label: "ชื่อโรงภาพยนตร์" },
    { key: "movie", label: "ชื่อภาพยนต์", formatter: (value: any) => value.theatre },
    { key: "seat_name", label: "ชื่อที่นั่ง" },
    { key: "row", label: "แถว" },
    { key: "number", label: "เลขที่นั่ง" },
    { key: "status", label: "สถานะ" },
    { key: "action", label: "" },
];

const hideModal = () => {
    showModal.value = false;
}

const pay = (seatId: string) => {
    selectedSeatId.value = seatId;
    showModal.value = true;
}

const bookSeat = async () => {
    const res = await store.bookSeat(selectedSeatId.value!);

    if (res?.status) {
        // @ts-ignore
        $swal.fire({
            html: 'ชำระเงินสำเร็จ การจองของคุณได้รับการยืนยันแล้ว',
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
        await store.fetchUserBooked();
    } else {
        // @ts-ignore
        $swal.fire({
            html: 'ชำระเงินไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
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
}

onMounted(async () => {
    ws = new WebSocket('ws://localhost:8080/ws')

    ws.onopen = () => {
        console.log('Connected')
    }

    ws.onmessage = async (event) => {
        const data: { event: string, seatId: string, seatIds?: string[] } = JSON.parse(event.data)

        if (data.event === 'seat_released') {
            const releaseSeatIds = data.seatIds;

            if (store.bookedSeats.some(seat => releaseSeatIds?.includes(seat.id))) {
                // @ts-ignore
                $swal.fire({
                    html: 'ที่นั่งบางส่วนถูกปล่อยแล้ว กรุณาทำการจองใหม่อีกครั้ง',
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
                await store.fetchUserBooked();
            }
        }
    }

    ws.onclose = () => {
        console.log('Disconnected')
    }
    await store.fetchUserBooked();
});

onUnmounted(() => {
    ws?.close()
})
</script>

<template>
    <div>
        <h4 class="my-4">การจองของฉัน</h4>
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-body">
                        <p class="text-center" v-if="store.bookedSeats.length === 0">คุณยังไม่มีการจองใดๆ</p>
                        <BTable striped hover :items="store.bookedSeats" :fields="fields">
                            <template #cell(action)="data">
                                <BButton v-if="!data.item.is_booked" size="sm" @click="pay(data.item.id)">ชำระเงิน
                                </BButton>
                            </template>
                            <template #cell(movie)="data">
                                {{ data.item.theatre.movie ? data.item.theatre.movie.name : "ไม่มีข้อมูลภาพยนต์" }}
                            </template>
                            <template #cell(theatre)="data">
                                {{ data.item.theatre ? data.item.theatre.theatre_name : "ไม่มีข้อมูลโรงภาพยนตร์" }}
                            </template>
                            <template #cell(seat_name)="data">
                                {{ String.fromCharCode(64 + data.item.row) }}{{ data.item.number }}
                            </template>
                            <template #cell(status)="data">
                                {{ data.item.is_booked ? "จองสำเร็จ" : "รอการชำระเงิน" }}
                            </template>
                        </BTable>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <BModal v-model="showModal" id="book-seat-modal" title="ยืนยันจองที่นั่ง" hide-footer @ok="bookSeat()"
        @hidden="hideModal()">
        <p class="">หากชำระเงินสำเร็จ ให้กดตกลงเพื่อยืนยันการจองที่นั่ง</p>
    </BModal>
</template>