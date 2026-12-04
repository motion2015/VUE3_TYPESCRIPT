<script setup lang="ts">
// import ChildComponent from './components/exam/chapter8_01.vue';
import ChildComponent from './components/exam/basic04.vue';
</script>

<template>
  <section>
    <ChildComponent />
    <!-- <ChildComponent
      title="Props의 이용2"
      content="자식 컴포넌트에 데이터를 넘겨주는 Props를 이용2"
    />
    <ChildComponent
      title="Props의 이용"
      content="자식 컴포넌트에 데이터를 넘겨주는 Props를 이용"
    /> -->
  </section>
</template>

<style>
section {
  border: blue 1px dashed;
}
</style>
