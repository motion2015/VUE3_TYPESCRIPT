<script setup lang="ts">
import { reactive, provide } from 'vue';
import BaseSction from './chapter8_05_parents.vue';
import type { Member } from '@/interfaces.ts';

// 회원리스트
const memberList = new Map<number, Member>();
memberList.set(33456, {
  id: 33456,
  name: '영희',
  email: 'bow@example.com',
  points: 35,
  note: '신규 가입 특전',
});
memberList.set(47783, {
  id: 47783,
  name: '철수',
  email: 'mue@example.com',
  points: 53,
});

// 회원 리스트를 Provide
provide('memberList', reactive(memberList));
</script>

<template>
  <BaseSction />
</template>

<style scoped></style>
