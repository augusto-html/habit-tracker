<template>
  <nav class="navbar">
    <div class="logo">✅ HabitTracker</div>
    <div class="links">
      <router-link to="/">Início</router-link>
      <router-link to="/dashboard">Painel</router-link>
      <router-link to="/estatisticas">Progresso</router-link>
      <router-link to="/dicas">Dicas</router-link>
      <router-link to="/sobre">Sobre</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #42b983;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.logo { font-size: 1.5rem; font-weight: bold; }
.links a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  font-weight: 500;
}
.links a:hover { text-decoration: underline; }
</style>