<template>
  <div class="page home">
    <h1>Bem-vindo ao HabitTracker</h1>
    <p>Organize sua rotina, alcance suas metas.</p>
    <img src="@/assets/img/teste.webp" alt="Início" class="img-responsive"></img>
    <div class="actions">
      <router-link to="/dashboard" class="btn-start">Começar Agora</router-link>
    </div>
  </div>
</template>

<style scoped>
.home { text-align: center; padding: 40px; }
.img-responsive { max-width: 100%; height: auto; margin: 30px 0; border-radius: 10px; }
.btn-start {
  background: #42b983; color: white; padding: 15px 30px;
  text-decoration: none; border-radius: 5px; font-size: 1.2rem;
}
</style>