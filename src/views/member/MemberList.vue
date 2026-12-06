<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { Member } from '@/interfaces';
// const memberList = inject<Map<number, Member>>('memberList');
import { useMemberStore } from '@/stores/members';
const membersStore = useMemberStore();

const memberList = computed((): Map<number, Member> => membersStore.memberList);
const isEmptyList = computed((): boolean => {
  return membersStore.isMemberListEmpty;
});
</script>

<template>
  <h1>회원관리</h1>
  <nav id="breadcrumb">
    <ul>
      <li><RouterLink :to="{ name: 'AppTop' }">TOP</RouterLink></li>
      <li>회원리스트</li>
    </ul>
  </nav>
  <section>
    <h2>회원리스트</h2>
    <p>회원 수 : {{ memberList?.size }}</p>
    <ul>
      <li v-if="isEmptyList">회원이 없습니다.</li>
      <li v-for="[id, member] in memberList" :key="id">
        <RouterLink :to="{ name: 'MemberDetail', params: { id: id } }">
          ID가 {{ id }}인 {{ member.name }} 회원의 상세정보 보러가기
        </RouterLink>
      </li>
    </ul>
    <p>
      신규등록은
      <RouterLink :to="{ name: 'MemberAdd' }">여기를 </RouterLink>클릭
    </p>
  </section>
  <RouterView />
</template>

<style scoped></style>
