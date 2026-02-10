<template>
  <div class="page">
    <h2>Meus Hábitos</h2>
    
    <div class="add-box">
      <input v-model="novoHabito" @keyup.enter="adicionar" placeholder="Novo hábito (ex: Beber água)" />
      <button @click="adicionar">Adicionar</button>
    </div>

    <div class="list">
      <HabitItem 
        v-for="(h, index) in habitos" 
        :key="index"
        :titulo="h.texto"
        :feito="h.feito"
        @toggle="h.feito = !h.feito"
        @remover="habitos.splice(index, 1)"
      />
    </div>
    
    <p v-if="habitos.length === 0">Nenhum hábito cadastrado ainda.</p>
  </div>
</template>

<script>
import HabitItem from '../components/HabitItem.vue'

export default {
  components: { HabitItem },
  data() {
    return {
      novoHabito: '',
      habitos: [
        { texto: 'Ler 10 páginas', feito: false },
        { texto: 'Academia', feito: true }
      ]
    }
  },
  methods: {
    adicionar() {
      if (this.novoHabito.trim()) {
        this.habitos.push({ texto: this.novoHabito, feito: false });
        this.novoHabito = '';
      }
    }
  }
}
</script>

<style scoped>
.page { max-width: 600px; margin: 0 auto; padding: 20px; }
.add-box { display: flex; gap: 10px; margin-bottom: 20px; }
.add-box input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
.add-box button { background: #2c3e50; color: white; border: none; padding: 0 20px; border-radius: 5px; cursor: pointer; }
</style>