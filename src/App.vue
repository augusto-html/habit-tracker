<template>
  <div class="app-container">
    <Navbar />
    <div class="content">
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
body { margin: 0; font-family: 'Avenir', sans-serif; background-color: #f4f7f6; color: #333; }
.app-container { display: flex; flex-direction: column; min-height: 100vh; }
.content { flex: 1; padding: 20px; }
</style>