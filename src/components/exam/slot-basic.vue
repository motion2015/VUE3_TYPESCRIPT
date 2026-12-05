<script setup lang="ts">
interface Props {
  name: string;
}
defineProps<Props>();
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section class="box">
      <h1>{{ name }} 님의 정보</h1>
      <slot name="info">
        <p>{{ name }}님은 문제 없습니다.</p>
      </slot>
    </section>
  </div>
</template>

<style scoped>
.box {
  border: 1px solid #ccc;
  margin: 10px;
}
</style>
