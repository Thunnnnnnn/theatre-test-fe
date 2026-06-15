<script setup lang="ts">
import { useAdminStore } from '../store/AdminStore';

const username = ref('admin');
const password = ref('admin');

const store = useAdminStore();

const adminLogin = async () => {
    await store.adminLogin(username.value, password.value);
}

onMounted(() => {
    const token = localStorage.getItem('token');
    if (token) {
        navigateTo('/');
    }
})

</script>

<template>
    <div class="p-3 m-3 w-100 h-100">
        <div class="card w-100 h-100 d-flex align-items-center justify-content-center">
            <div class="d-flex flex-column gap-3">
                <span class="fs-3 fw-bold text-center">เข้าสู่ระบบผู้ดูแลระบบ</span>
                <BFormInput v-model="username" placeholder="Enter your username"></BFormInput>
                <BFormInput v-model="password" type="password" placeholder="Enter your password"></BFormInput>
                <label for="input-live">Mock user (admin-admin)</label>
                <BButton variant="primary" style="width: 100%; height: 38px" @click="adminLogin()">
                    เข้าสู่ระบบ</BButton>
                <BButton variant="outline-primary" style="width: 100%; height: 38px" @click="navigateTo('/login')">
                    เข้าสู่ระบบผู้ใช้ทั่วไป</BButton>
            </div>
        </div>
    </div>
</template>