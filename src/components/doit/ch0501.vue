<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useStore } from '@/stores/index.ts';

const counter = useStore();

const { count, doubleCount, doublePlusOne } = storeToRefs(counter);
const { increment, randomizeCounter } = counter;
</script>

<template>
  <div>
    <h1>App.vue</h1>
    <p>Count: {{ count }}</p>
    <p>Double Count: {{ doubleCount }}</p>
    <p>Double Plus One: {{ doublePlusOne }}</p>
    <button @click="increment">Increment</button>
    <button @click="randomizeCounter">Randomize</button>
  </div>
</template>

<style scoped>
button {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}
</style>
