<script setup lang="ts">
import { reactive } from 'vue';
const memberInfo = reactive({
  name: '홍길동',
  state: '문제 없습니다.',
});
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <slot :memberInfo="memberInfo">
        <p>이름 : {{ memberInfo.name }}</p>
        <p>상태 : {{ memberInfo.state }}</p>
      </slot>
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
</style>
