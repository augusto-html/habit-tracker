<template>
  <div class="page-container">
    <h2>Seu Progresso</h2>
    <div class="stats-box">
      <div class="stat">
        <h3>5</h3>
        <p>Dias seguidos</p>
      </div>
      <div class="stat">
        <h3>12</h3>
        <p>Hábitos Feitos</p>
      </div>
    </div>
    <div class="chart-mockup">
      <p>Progresso da Semana</p>
      <div class="bar" style="width: 80%">80%</div>
    </div>
  </div>
</template>

<style scoped>
.page-container { max-width: 600px; margin: 0 auto; text-align: center; }
.stats-box { display: flex; justify-content: center; gap: 20px; margin-bottom: 30px; }
.stat { background: white; padding: 20px; border-radius: 10px; width: 100px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
.stat h3 { color: #42b983; margin: 0; font-size: 2rem; }
.chart-mockup { background: white; padding: 20px; border-radius: 10px; }
.bar { background: #42b983; height: 30px; color: white; line-height: 30px; border-radius: 5px; }
</style>