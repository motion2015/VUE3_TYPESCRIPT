<script setup lang="ts">
import { reactive, computed, ref } from 'vue';
interface Props {
  title: string;
  content: string | number;
}
defineProps<Props>();
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <h4>{{ title }}</h4>
      <p>{{ content }}</p>
    </section>
  </div>
</template>

<style scoped>
.time-container {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
}
.section-divider {
  border: none;
  border-top: 1px solid #d1d5db;
  margin: 8px 0;
}
section {
  display: flex;
  flex-direction: column;
  border: 1px solid #d1d5db;
  margin: 8px 0;
  padding: 8px;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
}
</style>
