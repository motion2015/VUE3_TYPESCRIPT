<script setup lang="ts">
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

defineOptions({
  name: 'CommonPagination',
});

const props = withDefaults(
  defineProps<{
    total?: number;
    itemsPerPage?: number;
    defaultPage?: number;
    siblingCount?: number;
    showEdges?: boolean;
  }>(),
  {
    total: 100,
    itemsPerPage: 10,
    defaultPage: 1,
    siblingCount: 1,
    showEdges: true,
  },
);

const emit = defineEmits<{
  'update:page': [page: number];
}>();

const handlePageUpdate = (page: number): void => {
  emit('update:page', page);
};
</script>

<template>
  <Pagination
    v-slot="{ page }"
    :total="props.total"
    :items-per-page="props.itemsPerPage"
    :default-page="props.defaultPage"
    :sibling-count="props.siblingCount"
    :show-edges="props.showEdges"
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
