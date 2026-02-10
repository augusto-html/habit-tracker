<template>
  <div class="habit-item" :class="{ 'done': concluido }">
    <div class="info">
      <input 
        type="checkbox" 
        :checked="concluido" 
        @change="$emit('toggle')"
      >
      <span>{{ titulo }}</span>
    </div>
    <button @click="$emit('remover')" class="btn-del">Excluir</button>
  </div>
</template>

<script>
export default {
  props: ['titulo', 'concluido']
}
</script>

<style scoped>
.habit-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  border-left: 5px solid #ccc;
}
.habit-item.done { border-left-color: #42b983; }
.habit-item.done span { text-decoration: line-through; color: #aaa; }
.info { display: flex; gap: 10px; align-items: center; font-size: 1.1rem; }
.btn-del {
  background: #ff6b6b; color: white; border: none;
  padding: 5px 10px; border-radius: 4px; cursor: pointer;
}
</style>