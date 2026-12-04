<script setup lang="ts">
import { onMounted, onUnmounted, reactive, computed, ref } from 'vue';
import ChildComponent from './chapter8_03.vue';

const randInit = Math.round(Math.random() * 10);
const rand = ref(randInit);
const onCreateNewRand = (): void => {
  rand.value = Math.round(Math.random() * 10);
};
</script>

<template>
  <section>
    <p>부모 컴포넌트로 무작위값을 표시 : {{ rand }}</p>
    <ChildComponent :rand="rand" @createNewRand="onCreateNewRand" />
  </section>
</template>

<style scoped></style>
