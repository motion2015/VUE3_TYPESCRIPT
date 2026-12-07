<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton';

withDefaults(
  defineProps<{
    loading?: boolean;
  }>(),
  {
    loading: true,
  },
);
</script>

<template>
  <div
    v-if="loading"
    class="flex items-start gap-4 rounded-lg border p-4"
    role="status"
    aria-label="콘텐츠 로딩 중"
    aria-busy="true"
  >
    <Skeleton class="size-24 shrink-0 rounded-md" aria-hidden="true" />
    <div class="flex min-w-0 flex-1 flex-col gap-3">
      <Skeleton class="h-5 w-2/3" aria-hidden="true" />
      <Skeleton class="h-4 w-full" aria-hidden="true" />
      <Skeleton class="h-4 w-4/5" aria-hidden="true" />
    </div>
  </div>
  <div v-else class="flex items-start gap-4">
    <slot />
  </div>
</template>
