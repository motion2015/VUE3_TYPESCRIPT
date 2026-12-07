<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { useVModel } from '@vueuse/core';
import { cn } from 'cn';
import { Search } from '@lucide/vue';

const props = defineProps<{
  defaultValue?: string | number;
  modelValue?: string | number;
  class?: HTMLAttributes['class'];
}>();

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void;
}>();

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
});
</script>

<template>
  <div
    class="flex items-center rounded-md border border-input bg-background transition-colors focus-within:border-blue-700 focus-within:ring-4 focus-within:ring-blue-500/70 focus-within:shadow-md dark:focus-within:border-blue-300 dark:focus-within:ring-blue-300/80"
  >
    <Search class="h-5 w-5 ml-3 mr-3" />
    <input
      v-model="modelValue"
      data-slot="input"
      :class="
        cn(
          'dark:bg-input/30 disabled:bg-input/50 dark:disabled:bg-input/80 h-8 w-full min-w-0 border-0 bg-transparent px-2.5 py-1 text-base outline-none transition-colors focus-visible:border-0 focus-visible:ring-0 file:h-6 file:text-sm file:font-medium md:text-sm file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
          props.class,
        )
      "
      placeholder="원하는 이미지를 검색하세요."
    />
  </div>
</template>
