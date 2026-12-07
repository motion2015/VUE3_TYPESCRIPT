<script lang="ts">
import { computed, defineComponent } from 'vue';
import { useRoute } from 'vue-router';
import { RouterLink } from 'vue-router';

interface NavMenu {
  id: number;
  label: string;
  to: string;
  searchValue: string;
  isActive: boolean;
}

export default defineComponent({
  name: 'CommonNavigation',
  components: {
    RouterLink,
  },
  setup() {
    const route = useRoute();
    const menuItemDefinitions: Omit<NavMenu, 'isActive'>[] = [
      { id: 1, label: '홈', to: '/', searchValue: 'home' },
      {
        id: 2,
        label: '회원 목록',
        to: '/member/memberList',
        searchValue: 'members',
      },
      { id: 3, label: '전체 예제', to: '/allExam', searchValue: 'exams' },
      { id: 4, label: 'Do it 예제', to: '/doit', searchValue: 'doit' },
    ];
    const menuItems = computed<NavMenu[]>(() =>
      menuItemDefinitions.map((item) => ({
        ...item,
        isActive:
          route.path === item.to ||
          (item.to !== '/' && route.path.startsWith(`${item.to}/`)),
      })),
    );

    return {
      menuItems,
    };
  },
});
</script>

<template>
  <nav aria-label="주요 메뉴" class="flex items-center gap-2">
    <RouterLink
      v-for="item in menuItems"
      :key="item.id"
      :to="item.to"
      :data-search-value="item.searchValue"
      :aria-current="item.isActive ? 'page' : undefined"
      class="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      :class="{ 'font-semibold text-foreground': item.isActive }"
    >
      {{ item.label }}
    </RouterLink>
  </nav>
</template>
