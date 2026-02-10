<template>
  <div class="page-container">
    <h2>Dicas de Saúde</h2>
    <div class="cards-grid">
      <div class="card">
        <img src="@/assets/img/zzz.webp" alt="Dica 1"></img>
        <h3>Hidratação</h3>
        <p>A água ajuda a manter o foco.</p>
      </div>
      <div class="card">
        <img src="@/assets/img/dentes.webp" alt="Dica 1"></img>
        <h3>Sono</h3>
        <p>Durma pelo menos 7h por noite.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-container { padding: 20px; }
.cards-grid { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; }
.card { background: white; width: 250px; padding: 15px; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
.card img { width: 100%; height: 150px; object-fit: cover; border-radius: 5px; }
</style>