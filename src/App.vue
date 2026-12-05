<script setup lang="ts">
import { reactive, provide } from 'vue';
import { RouterView } from 'vue-router';
import type { Member } from '@/interfaces';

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

provide('memberList', reactive(memberList));
</script>

<template>
  <header><h1>라우터 샘플</h1></header>
  <main><RouterView /></main>
  <footer><p>Copyright 2024</p></footer>
</template>

<style>
main {
  border: 1px solid #d1d5db;
  padding: 8px;
}
#breadcrumb ul li {
  display: inline;
  list-style-type: none;
}
#breadcrumb {
  margin-left: 0;
}
#breadcrumb ul {
  padding-left: 0;
}
#breadcrumb ul .current {
  color: red;
}
#breadcrumb ul li::before {
  content: '>';
  margin: 0 4px;
}
#breadcrumb ul li:first-child::before {
  content: none;
}
</style>
