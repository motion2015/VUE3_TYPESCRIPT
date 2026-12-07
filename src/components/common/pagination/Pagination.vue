<script lang="ts">
import { defineComponent } from 'vue';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

export default defineComponent({
  name: 'CommonPagination',
  components: {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationFirst,
    PaginationItem,
    PaginationLast,
    PaginationNext,
    PaginationPrevious,
  },
  props: {
    total: {
      type: Number,
      default: 100,
    },
    itemsPerPage: {
      type: Number,
      default: 10,
    },
    defaultPage: {
      type: Number,
      default: 1,
    },
    siblingCount: {
      type: Number,
      default: 1,
    },
    showEdges: {
      type: Boolean,
      default: true,
    },
  },
  emits: {
    'update:page': (page: number) => Number.isInteger(page) && page > 0,
  },
  setup(_props, { emit }) {
    const handlePageUpdate = (page: number): void => {
      emit('update:page', page);
    };

    return {
      handlePageUpdate,
    };
  },
});
</script>

<template>
  <Pagination
    v-slot="{ page }"
    :total="total"
    :items-per-page="itemsPerPage"
    :default-page="defaultPage"
    :sibling-count="siblingCount"
    :show-edges="showEdges"
    aria-label="페이지 탐색"
    @update:page="handlePageUpdate"
  >
    <PaginationContent v-slot="{ items }">
      <PaginationFirst aria-label="첫 페이지" />
      <PaginationPrevious aria-label="이전 페이지" />

      <template v-for="(item, index) in items" :key="index">
        <PaginationItem
          v-if="item.type === 'page'"
          :value="item.value"
          :is-active="item.value === page"
          :aria-label="`${item.value} 페이지`"
        >
          {{ item.value }}
        </PaginationItem>
        <PaginationEllipsis
          v-else
          :index="index"
          aria-label="페이지 생략"
        />
      </template>

      <PaginationNext aria-label="다음 페이지" />
      <PaginationLast aria-label="마지막 페이지" />
    </PaginationContent>
  </Pagination>
</template>
