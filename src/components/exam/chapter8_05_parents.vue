<script setup lang="ts">
import { computed, inject } from 'vue';
import ChildComponent from './chapter8_05.vue';
import type { Member } from '@/interfaces.ts';

// 회원 정보 리스트를 Inject로 가져오기
const memberList = inject('memberList') as Map<number, Member>;
//보유 포인트 합계 계산형 속성
const totalPoints = computed((): number => {
  let total = 0;
  for (const member of memberList.values()) {
    total += member.points;
  }
  return total;
});
</script>

<template>
  <h1>회원 정보 리스트</h1>
  <p>전체 포인트 합계: {{ totalPoints }}</p>
  <ChildComponent v-for="id in memberList.keys()" :key="id" :id="id" />
</template>
<style scoped></style>
