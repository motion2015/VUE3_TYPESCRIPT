<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
// import ParentsComp from './components/exam/chapter8_03_parents.vue';
// import ParentsComp from './components/exam/chapter8_02_parents.vue';
// import ParentsComp from './components/exam/chapter8_04_parents.vue';
import ParentsComp from './components/exam/chapter8_05_box.vue';
// import ChildComponent from './components/exam/chapter8_01.vue';
// import ChildComponent from './components/exam/basic04.vue';
</script>

<template>
  <section>
    <ParentsComp />
  </section>
</template>

<style>
section {
  border: blue 1px dashed;
}
</style>
