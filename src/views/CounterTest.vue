<script setup lang="ts">
import { computed } from 'vue';
import { useCounterStore } from '@/stores/counter';

const counterStore = useCounterStore();
const count = computed((): number => counterStore.counter);
const doubleCount = computed(() => counterStore.doubleCount);
const onIncrementClick = (): void => {
  counterStore.incrementCount();
};
</script>

<template>
  <div class="time-container">
    <p>Count: {{ count }}</p>
    <p>Double Count: {{ doubleCount }}</p>
    <button @click="onIncrementClick">가산</button>
  </div>
</template>

<style scoped></style>
