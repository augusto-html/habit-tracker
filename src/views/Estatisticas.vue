<template>
  <div class="page-container">
    <h2>Seu Progresso Real</h2>
    <div class="stats-box">
      <div class="stat">
        <h3>{{ totalHabitos }}</h3>
        <p>Total de Hábitos</p>
      </div>
      <div class="stat">
        <h3>{{ concluidos }}</h3>
        <p>Hábitos Feitos</p>
      </div>
    </div>
    
    <div class="chart-mockup">
      <p>Progresso Geral: {{ porcentagem }}%</p>
      <div class="progress-bar-bg">
        <div class="bar" :style="{ width: porcentagem + '%' }">
          {{ porcentagem }}%
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      habitos: []
    }
  },
  mounted() {
    // Busca os hábitos que você salvou lá no Dashboard
    const salvos = localStorage.getItem('meus-habitos');
    if (salvos) {
      this.habitos = JSON.parse(salvos);
    }
  },
  computed: {
    totalHabitos() {
      return this.habitos.length;
    },
    concluidos() {
      return this.habitos.filter(h => h.feito).length;
    },
    porcentagem() {
      if (this.totalHabitos === 0) return 0;
      return Math.round((this.concluidos / this.totalHabitos) * 100);
    }
  }
}
</script>

<style scoped>
.page-container { max-width: 600px; margin: 0 auto; text-align: center; padding: 20px; }
.stats-box { display: flex; justify-content: center; gap: 20px; margin-bottom: 30px; }
.stat { background: white; padding: 20px; border-radius: 10px; width: 140px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
.stat h3 { color: #42b983; margin: 0; font-size: 2.5rem; }
.chart-mockup { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
.progress-bar-bg { background: #eee; border-radius: 10px; height: 30px; overflow: hidden; margin-top: 10px; }
.bar { background: #42b983; height: 100%; color: white; line-height: 30px; transition: width 0.5s ease-in-out; font-weight: bold; }
</style>