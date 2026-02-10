<template>
  <div class="page home">
    <h1>Transforme sua rotina</h1>
    <p>O melhor lugar para gerenciar seus hábitos diários.</p>
    <img src="@/assets/img/hero.png" alt="Capa" class="hero-img" />
    <router-link to="/dashboard" class="btn-cta">Começar Agora</router-link>
  </div>
</template>

<style scoped>
.home { text-align: center; padding: 40px; }
.hero-img { max-width: 400px; margin: 30px 0; border-radius: 10px; }
.btn-cta {
  background: #42b983; color: white; padding: 12px 24px;
  text-decoration: none; border-radius: 5px; font-weight: bold;
}
</style>