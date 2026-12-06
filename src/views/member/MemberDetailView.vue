<script setup lang="ts">
import { inject, computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { Member } from '@/interfaces';
import { useMemberStore } from '@/stores/members';

interface Props {
  id: number;
}
const props = defineProps<Props>();

const memberStore = useMemberStore();
const member = computed((): Member => {
  return memberStore.getById(props.id) as Member;
});

const localeNote = computed((): string => {
  return member.value.note || '비고 없음';
});
</script>
localeNote

<template>
  <h1>회원관리</h1>
  <nav id="breadcrumb">
    <ul>
      <li><RouterLink :to="{ name: 'AppTop' }">TOP</RouterLink></li>
      <li><RouterLink :to="{ name: 'MemberList' }">회원리스트</RouterLink></li>
      <li>회원 상세 정보</li>
    </ul>
  </nav>
  <section>
    <h2>회원 상세 정보</h2>
    <p>회원 ID : {{ member.id }}</p>
    <p>회원 이름 : {{ member.name }}</p>
    <p>회원 포인트 : {{ member.points }}</p>
    <p>회원 비고 : {{ localeNote }}</p>
  </section>
</template>

<style scoped></style>
