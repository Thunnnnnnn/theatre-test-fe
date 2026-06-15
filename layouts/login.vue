<template>
    <div class="layout">
        <div class="w-100 h-100 d-flex align-items-center justify-content-center">
            <slot />
        </div>
    </div>
</template>

<style>
.cinema-image img {
    filter: brightness(0.7);
}

.login-layout {
    width: 50%;
}

.layout {
    display: flex;
    flex-direction: row;
    height: 100vh;
}

@media (max-width: 882px) {
    .cinema-image {
       display: none;
    }

    .login-layout {
        width: 100%;
    }

    .layout {
        flex-direction: column;
    }
}
</style>