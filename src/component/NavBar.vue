<template>
  <nav class="navbar navbar-expand-lg smart-navbar rounded-2 sticky-top px-3 py-2">
    <div class="container-fluid">

      <!-- LOGO -->
      <img class="me-4" style="height: 38px;" src="../asset/img/logo-nav.png" alt="Smart Green Hub" />

      <!-- TOGGLER -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- MENU -->
      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav ms-auto gap-4">
          <router-link class="nav-link smart-link" to="/">
            Trang chủ
          </router-link>

          <router-link class="nav-link smart-link" to="/process">
            Quy trình
          </router-link>

          <router-link class="nav-link smart-link" to="/register-waste" v-if="isLoggedIn">
            Khai báo
          </router-link>

          <router-link class="nav-link smart-link" to="/dashboard" v-if="isLoggedIn">
            Dashboard
          </router-link>

          <router-link class="nav-link smart-link" to="/report" v-if="isLoggedIn">
            Báo cáo
          </router-link>

          <router-link v-if="!isLoggedIn" class="nav-link smart-link" style="text-decoration: underline;" to="/login">
            Đăng nhập / Đăng ký
          </router-link>

          <button v-if="isLoggedIn" class="nav-link smart-link" style="text-decoration: underline;" @click="logout">
            Đăng xuất
          </button>

        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>

import { RouterLink } from 'vue-router';
import { ref, onMounted } from 'vue'
import { auth } from '@/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { signOut } from 'firebase/auth'


const isLoggedIn = ref(false)

onMounted(() => {
  onAuthStateChanged(auth, user => {
    isLoggedIn.value = !!user
  })
})

const router = useRouter()

const logout = async () => {
  await signOut(auth)
  router.push('/login')
}


</script>

<style>
/* NỀN + BLUR + BO GÓC */
.smart-navbar {
  background: rgba(255, 255, 240, 0.85);
  /* beige nhẹ */
  backdrop-filter: blur(10px);
  border-radius: 0 0 16px 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

/* LINK MỀM */
.smart-link {
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: 500;
  transition: all 0.25s ease;
  cursor: pointer;
}

/* HOVER */
.smart-link:hover {
  background-color: rgba(25, 135, 84, 0.15);
  color: #198754 !important;
}

/* MOBILE */
@media (max-width: 991px) {
  .smart-link {
    text-align: center;
  }
}
</style>
