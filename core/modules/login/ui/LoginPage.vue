<script lang="ts" setup>
import { useUserStore } from '../store/UserStore';

const showBtn = ref(false)
const store = useUserStore();

const onSuccess = async (response: any) => {
    await store.userLogin(response.credential);
}

const onFailure = (response: any) => {
    console.log('Login Failed:', response);
}

onMounted(() => {
    const token = localStorage.getItem('token');

    const timer = setInterval(() => {
        if (window.google?.accounts?.id) {
            showBtn.value = true
            clearInterval(timer)
        }

        if (token) {
            navigateTo('/')
        } else {
            store.user = null;
            showBtn.value = true; // Show the login button if no token
        }
    }, 100)

})

</script>

<template>
    <div class="p-3 m-3 w-100 h-100">
        <div class="card w-100 h-100 d-flex align-items-center justify-content-center">
            <div class="d-flex flex-column gap-3">
                <span class="fs-3 fw-bold text-center">เข้าสู่ระบบ</span>
                <GoogleLogin v-if="showBtn" :callback="onSuccess" :error="onFailure" />
                <BButton variant="outline-primary" style="width: 100%; height: 38px"
                    @click="navigateTo('/administrator/login')">เข้าสู่ระบบผู้ดูแลระบบ</BButton>
            </div>
        </div>
    </div>
</template>
