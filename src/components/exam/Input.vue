<script setup lang="ts">
import { ref } from 'vue';
const inputNameModel = ref('두나');
</script>

<template>
  <input type="text" v-model="inputNameModel" />
  <p>입력된 이름 : {{ inputNameModel }}</p>
</template>

<style scoped>
input[type='text'] {
  min-width: 140px;
  padding: 8px 12px;
  font-size: 14px;
  line-height: 1.4;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

input[type='text']:hover {
  border-color: #9ca3af;
}

input[type='text']:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

p {
  margin-top: 8px;
  color: #4b5563;
  font-size: 14px;
}
</style>
