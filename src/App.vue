<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from '@/components/common/header/Header.vue';
import ImageCard from '@/components/common/image-card/ImageCard.vue';
import CommonPagination from '@/components/common/pagination/Pagination.vue';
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
  <div class="app-shell">
    <AppHeader />
    <main>
      <ImageCard v-if="isLoading" />
      <p v-else-if="loadError" role="alert">
        회원 정보를 불러오지 못했습니다: {{ loadError }}
      </p>
      <RouterView v-else />
    </main>
    <footer class="flex items-center justify-between border-t px-6 py-3">
      <p>Copyright 2024</p>
      <CommonPagination />
    </footer>
  </div>
</template>

<style>
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

header,
footer {
  flex: 0 0 auto;
}

main {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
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
