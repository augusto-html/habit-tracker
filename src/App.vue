<template>
  <div class="app-container">
    <Navbar />
    <div class="main-content">
      <router-view />
    </div>
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  components: { Navbar, Footer }
}
</script>

<style>
/* Estilos Globais */
body { margin: 0; font-family: Avenir, Helvetica, Arial, sans-serif; color: #2c3e50; }
.app-container { display: flex; flex-direction: column; min-height: 100vh; }
.main-content { flex: 1; }
</style>