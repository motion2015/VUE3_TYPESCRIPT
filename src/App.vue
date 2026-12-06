<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterView } from 'vue-router';
import { useMemberStore } from '@/stores/members';

const memberStore = useMemberStore();
const isLoading = ref(true);
const loadError = ref<string | null>(null);

onMounted(async () => {
  try {
    await memberStore.prepareMemberList();
  } catch (error) {
    loadError.value =
      error instanceof Error ? error.message : '회원 정보를 불러오지 못했습니다.';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <header><h1>라우터 샘플</h1></header>
  <main>
    <p v-if="isLoading">회원 정보를 불러오는 중입니다.</p>
    <p v-else-if="loadError" role="alert">
      회원 정보를 불러오지 못했습니다: {{ loadError }}
    </p>
    <RouterView v-else />
  </main>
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
