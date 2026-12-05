<script setup lang="ts">
import { ref } from 'vue';
const memberSelect = ref(1);
</script>

<template>
  <select v-model="memberSelect">
    <option value="1">일반회원</option>
    <option value="2">우수회원</option>
    <option value="3">VIP회원</option>
  </select>
  <p>선택된 회원타입 : {{ memberSelect }}</p>
</template>

<style scoped>
/* select스타일 */
select {
  appearance: none;
  -webkit-appearance: none;
  min-width: 140px;
  padding: 8px 36px 8px 12px;
  font-size: 14px;
  line-height: 1.4;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  /* 기본 화살표 대신 깔끔한 SVG 화살표 적용 */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%234b5563' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 16px;
}

select:hover {
  border-color: #9ca3af;
}

select:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}
</style>
