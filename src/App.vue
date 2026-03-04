<script setup>
import NavBar from './component/NavBar.vue'
import Footer from './component/Footer.vue'
import { RouterView } from 'vue-router';

</script>

<template>
  <NavBar />
  <RouterView></RouterView>
  <Footer></Footer>
</template>

<style>
/* Offset cho navbar fixed-top */
section {
  scroll-margin-top: 80px;
}

@media print {
  nav,
  button {
    display: none !important;
  }
}

</style>
