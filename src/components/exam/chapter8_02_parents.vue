<script setup lang="ts">
import { reactive, computed, ref } from 'vue';
import ChildComponent from './chapter8_02.vue';

//회원 정보 인터페이스
interface Member {
  id: number;
  name: string;
  email: string;
  points: number;
  note?: string;
}

// 회원리스트
const memberListInit = new Map<number, Member>();
memberListInit.set(33456, {
  id: 33456,
  name: '영희',
  email: 'bow@example.com',
  points: 35,
  note: '신규 가입 특전',
});
memberListInit.set(47783, {
  id: 47783,
  name: '철수',
  email: 'mue@example.com',
  points: 53,
});

const memberList = ref(memberListInit);

// 모든 회원의 포인트 합계 계산형 속성
const totalPoints = computed((): number => {
  let total = 0;
  for (const member of memberList.value.values()) {
    total += member.points;
  }
  return total;
});

const onIncrementPoint = (id: number): void => {
  const member = memberList.value.get(id);
  if (member != undefined) {
    member.points++;
  }
};
</script>

<template>
  <p>전체 포인트 합계: {{ totalPoints }}</p>
  <ChildComponent
    v-for="[id, member] in memberList"
    :key="id"
    :id="id"
    :name="member.name"
    :email="member.email"
    :points="member.points"
    :note="member.note"
    @incrementPoint="onIncrementPoint"
  />
</template>
<style scoped></style>
