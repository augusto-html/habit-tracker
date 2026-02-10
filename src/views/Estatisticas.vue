<template>
  <div class="page">
    <h2>Estatísticas</h2>
    <div class="card-stats">
      <h3>Seu Progresso Hoje</h3>
      <div class="progress-bar">
        <div class="fill" style="width: 70%">70%</div>
      </div>
      <ul>
        <li>Dias consecutivos: <strong>5</strong></li>
        <li>Hábitos completados: <strong>12</strong></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.page { padding: 20px; text-align: center; }
.card-stats { background: #f8f9fa; padding: 30px; border-radius: 10px; display: inline-block; width: 100%; max-width: 500px; }
.progress-bar { background: #e0e0e0; height: 25px; border-radius: 15px; margin: 20px 0; overflow: hidden; }
.fill { background: #42b983; height: 100%; text-align: center; color: white; line-height: 25px; }
ul { list-style: none; padding: 0; text-align: left; margin-top: 20px; }
li { margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px; }
</style>