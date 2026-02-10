<template>
  <div class="page-container">
    <h2>Meus Hábitos Diários</h2>
    
    <div class="input-group">
      <input v-model="novoHabito" @keyup.enter="adicionar" placeholder="Digite um novo hábito...">
      <button @click="adicionar">Adicionar</button>
    </div>

    <div class="lista">
      <HabitItem 
        v-for="(h, index) in habitos" 
        :key="index"
        :titulo="h.texto"
        :concluido="h.feito"
        @toggle="alternarStatus(index)"
        @remover="removerHabito(index)"
      />
      <p v-if="habitos.length === 0">Nenhum hábito na lista. Adicione um!</p>
    </div>
  </div>
</template>

<script>
import HabitItem from '../components/HabitItem.vue'

export default {
  components: { HabitItem },
  data() {
    return {
      novoHabito: '',
      // Começa com a lista do "caderninho" (localStorage) ou vazia
      habitos: JSON.parse(localStorage.getItem('meus-habitos')) || [
        { texto: 'Beber 2L de água', feito: false },
        { texto: 'Ler 10 páginas', feito: true }
      ]
    }
  },
  methods: {
    // Salva a lista atual no "caderninho" do navegador
    salvarNoStorage() {
      localStorage.setItem('meus-habitos', JSON.stringify(this.habitos));
    },

    adicionar() {
      if (this.novoHabito.trim()) {
        this.habitos.push({ texto: this.novoHabito, feito: false });
        this.novoHabito = '';
        this.salvarNoStorage(); // Salva após adicionar
      }
    },

    removerHabito(index) {
      this.habitos.splice(index, 1);
      this.salvarNoStorage(); // Salva após remover
    },

    alternarStatus(index) {
      this.habitos[index].feito = !this.habitos[index].feito;
      this.salvarNoStorage(); // Salva após marcar/desmarcar
    }
  }
}
</script>

<style scoped>
.page-container { max-width: 600px; margin: 0 auto; padding: 20px; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
.input-group input { flex: 1; padding: 10px; border-radius: 5px; border: 1px solid #ddd; font-size: 1rem; }
.input-group button { background: #2c3e50; color: white; border: none; padding: 0 20px; border-radius: 5px; cursor: pointer; font-weight: bold; }
.input-group button:hover { background: #42b983; }
</style>