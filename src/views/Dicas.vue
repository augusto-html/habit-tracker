<template>
  <div class="page">
    <h2>Dicas de Bem-estar</h2>
    <div class="dicas-grid">
      <div class="card">
        <img src="@/assets/img/dica1.png" alt="Sono">
        <h3>Durma Bem</h3>
        <p>O sono regula o humor e ajuda na produtividade.</p>
      </div>
      <div class="card">
        <img src="@/assets/img/dica2.png" alt="Água">
        <h3>Hidrate-se</h3>
        <p>Beber água melhora o foco e a saúde da pele.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { padding: 20px; }
.dicas-grid { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
.card { border: 1px solid #ddd; padding: 15px; width: 250px; border-radius: 8px; text-align: center; }
.card img { width: 100%; height: 150px; object-fit: cover; border-radius: 5px; }
</style>