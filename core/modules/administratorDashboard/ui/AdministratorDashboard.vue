<script lang="ts" setup>
import { useAdminDashboardStore } from '../store/AdminDashboardStore';

let ws: WebSocket
const { $swal } = useNuxtApp()

const store = useAdminDashboardStore();
const userOptions = ref<{ value: string | null, text: string }[]>([])
const theatreOptions = ref<{ value: string | null, text: string }[]>([])
const movieOptions = ref<{ value: string | null, text: string }[]>([])

const search = ref('')

const fields = [
    { key: 'theatreName', label: 'โรงหนัง' },
    { key: 'movieName', label: 'ภาพยนตร์' },
    { key: 'userName', label: 'ผู้ใช้' },
    { key: 'seatNo', label: 'เลขที่นั่ง' },
    { key: 'isBooked', label: 'สถานะ' },
];

const reset = async () => {
    search.value = ''


    await store.getSeatByIsBooked()
}

const searchData = async () => {
    await store.getSeatByIsBooked(search.value)
}
onMounted(async () => {
    ws = new WebSocket('ws://localhost:8080/ws')

    ws.onopen = () => {
        console.log('Connected')
    }

    ws.onmessage = async (event) => {
        const data: { event: string, seatId: string, seatIds?: string[] } = JSON.parse(event.data)

        if (data.event === 'booking_success') {
            // @ts-ignore
            $swal.fire({
                html: 'มีการชำระเงินเรียบร้อย!',
                icon: 'info',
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

            await store.getSeatByIsBooked()
        }
    }

    ws.onclose = () => {
        console.log('Disconnected')
    }

    await store.getSeatByIsBooked()
    await store.fetchData()

    userOptions.value = store.users.map(user => ({ value: user.id, text: user.full_name }))
    userOptions.value.unshift({ value: null, text: 'ค้นหาผู้ใช้' })
    theatreOptions.value = store.theatres.map(theatre => ({ value: theatre.id, text: theatre.theatre_name }))
    theatreOptions.value.unshift({ value: null, text: 'ค้นหาโรงหนัง' })
    movieOptions.value = store.movies.map(movie => ({ value: movie.id, text: movie.name }))
    movieOptions.value.unshift({ value: null, text: 'ค้นหาภาพยนตร์' })
})


onUnmounted(() => {
    ws?.close()
})
</script>

<template>
    <div class="w-100 h-100 p-3">
        <span class="fs-3 fw-bold">Dashboard</span>
        <div class="d-flex flex-md-row flex-column gap-3 mt-3">

            <div class="w-md-75 w-100">
                <BFormInput v-model="search" placeholder="ค้นหาชื่อโรงหนังหรือชื่อหนัง"></BFormInput>
            </div>

            <div class="w-md-25 w-100 d-flex gap-2 align-items-center justify-content-end">
                <BButton variant="primary" @click="searchData()">
                    ค้นหา
                </BButton>
                <BButton variant="outline-secondary" @click="reset()">
                    รีเซ็ต
                </BButton>
            </div>
        </div>
        <div class="card mt-3">
            <span class="fs-5 fw-bold m-3">ข้อมูลการจอง</span>
            <hr class="my-0">
            <div class="row mt-3">
                <div class="col-12">
                    <BTable striped hover :items="store.seats" :fields="fields">
                        <template #cell(seatNo)="data">
                            {{ String.fromCharCode(64 + data.item.row) }}{{ data.item.number }}
                        </template>
                        <template #cell(theatreName)="data">
                            {{ data.item.theatre.theatre_name }}
                        </template>
                        <template #cell(movieName)="data">
                            {{ data.item.theatre.movie.name }}
                        </template>
                        <template #cell(userName)="data">
                            {{ data.item.booked_by?.full_name || '-' }}
                        </template>
                        <template #cell(isBooked)="data">
                            <span v-if="data.item.is_booked" class="text-success">จองแล้ว</span>
                            <span v-else class="text-danger">ยังไม่จอง</span>
                        </template>
                    </BTable>
                </div>
            </div>
        </div>
    </div>
</template>