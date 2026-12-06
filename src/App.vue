<script setup lang="ts">
import { provide } from 'vue';
import { RouterView } from 'vue-router';
import { useMemberStore } from '@/stores/members';

const memberStore = useMemberStore();
memberStore.initList();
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
