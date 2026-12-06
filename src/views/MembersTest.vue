<script setup lang="ts">
import { RouterView } from 'vue-router';
import { useMemberStore } from '@/stores/members';

const memberStore = useMemberStore();
memberStore.initList();
</script>

<template>
  <header><h1>회원관리</h1></header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped></style>
