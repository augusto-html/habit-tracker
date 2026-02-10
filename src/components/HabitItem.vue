<template>
  <div class="habit-item" :class="{ completed: feito }">
    <div class="left">
      <input type="checkbox" :checked="feito" @change="$emit('toggle')" />
      <span>{{ titulo }}</span>
    </div>
    <button @click="$emit('remover')" class="btn-delete">Excluir</button>
  </div>
</template>

<script>
export default {
  props: ['titulo', 'feito']
}
</script>

<style scoped>
.habit-item {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background: white;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: 0.3s;
}
.completed span {
  text-decoration: line-through;
  color: #aaa;
}
.btn-delete {
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}
</style>