<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterView } from 'vue-router';
import {
  CommonHeader,
  CommonNavigation,
  CommonPagination,
  ImageCard,
} from '@/components/common';
// import ImageCard from '@/components/common/image-card/ImageCard.vue';
import { SearchBar } from '@/components/ui/search-bar';
import { useMemberStore } from '@/stores/members';

const memberStore = useMemberStore();
const isLoading = ref(true);
const loadError = ref<string | null>(null);

onMounted(async () => {
  try {
    await memberStore.prepareMemberList();
  } catch (error) {
    loadError.value =
      error instanceof Error
        ? error.message
        : '회원 정보를 불러오지 못했습니다.';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="app-shell">
    <CommonHeader />

    <main>
      <div class="page__wallpaper">
        <img src="@/assets/images/wallpaper.png" alt="page__wallpaper__img" />
        <div class="page__wallpaper__search-box">
          <h1
            class="scroll-m-20 text-2xl text-white font-bold teacking-lg:text-4xl"
          >
            프로젝트 01: 오픈 API를 활용한 이미지 검색 사이트 만들기
          </h1>
          <div class="flex flex-col w-full mt-5 mb-2">
            <h4
              class="scroll-m-20 text-md text-white font-light teacking-tight"
            >
              인터넷 시각자료 출처입니다.
            </h4>
            <h4
              class="scroll-m-20 text-md text-white font-light tracking-tight"
            >
              모든 지역에 있는 크리에이터들의 지원을 받았습니다.
            </h4>
          </div>
          <SearchBar />
        </div>
      </div>
      <div>
        <ImageCard v-if="isLoading" />
        <p v-else-if="loadError" role="alert">
          회원 정보를 불러오지 못했습니다: {{ loadError }}
        </p>

        <RouterView v-else />
      </div>
    </main>
    <footer class="flex items-center justify-between border-t px-6 py-3">
      <p>Copyright 2024</p>
      <CommonPagination />
    </footer>
  </div>
</template>

<style lang="scss">
.page {
  width: 100%;
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;

  &__wallpaper {
    position: relative;

    width: 100%;
    height: 280px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;

    &__img {
      width: 100%;
      height: 100%;

      object-fit: cover;
    }
    &__search-box {
      position: absolute;
      top: 50%;
      left: 50%;

      transform: translate(-50%, -50%);

      max-width: 1400px;

      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  }
  &__footer {
    width: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 8px 24px;

    border-top: 1px solid #f5f5f5;
  }
}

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
