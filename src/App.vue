<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import ParentsComp from './components/exam/chapter8_02_parents.vue';
import ParentsComp2 from './components/exam/chapter8_01_parents.vue';
// import ChildComponent from './components/exam/chapter8_01.vue';
// import ChildComponent from './components/exam/basic04.vue';
</script>

<template>
  <section>
    <ParentsComp />
    <ParentsComp2 />
  </section>
</template>

<style>
section {
  border: blue 1px dashed;
}
</style>
