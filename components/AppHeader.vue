<script lang="ts" setup>
const isShowMenu = ref(false)

const emit = defineEmits(["toggle-menu"])

const toggleMenu = () => {
  isShowMenu.value = !isShowMenu.value;
  emit("toggle-menu", isShowMenu.value);
};

const logout = () => {
  localStorage.removeItem('token');
  navigateTo('/login');
}
</script>

<template>
  <header class="header">
    <div class="d-flex gap-3 align-items-center">
      <div class="logo mb-6">
        <span class="font-bold ps-3 text-2xl">
          Theatre
        </span>

      </div>
    </div>


    <button class="text-white fs-2 cursor-pointer menu ms-2" style="background-color: transparent; border: none;"
      @click="toggleMenu()">
      ☰
    </button>

    <button class="logout-btn" @click="logout()">
      Logout
    </button>

  </header>
</template>

<style scoped>
@media (min-width: 905px) {
  .header {
    width: calc(100vw - 200px);
    left: 200px;
  }

  .header .logo {
    display: none;
    font-size: 16px;
  }
}

@media (max-width: 905px) {
  .header {
    width: 100vw;
    left: 0;
  }
}

@media (max-width: 460px) {
  .header .text-brand {
    display: none;
  }
}

.logo {
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-block: 12px;
}

.header {
  height: 72px;
  background: black;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  width: 100vw;
  z-index: 1000;
}

@media (min-width: 905px) {
  .menu {
    display: none;
  }
}

.logout-btn {
  background-color: transparent;
  border: white solid 1px;
  border-radius: 4px;
  padding: 4px 8px;
  color: white;
  font-size: 16px;
  cursor: pointer;
  position: fixed;
  z-index: 1001;
  right: 24px;
}

@media (max-width: 905px) {
  .logout-btn {
    right: 68px;
  }
}
</style>