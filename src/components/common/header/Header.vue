<script setup lang="ts">
import { BookMarked } from '@lucide/vue';
import logo from '@/assets/logo.svg';
import CommonNavigation from '@/components/common/navigation/Navigation.vue';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
</script>

<template>
  <header class="flex items-center justify-between border-b px-6 py-3">
    <div class="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage :src="logo" alt="Do it 로고" />
        <AvatarFallback>Do</AvatarFallback>
      </Avatar>
      <h3 class="text-lg font-semibold">Do it</h3>
    </div>

    <CommonNavigation />

    <div class="flex items-center gap-4">
      <Button type="button" variant="ghost" size="icon" aria-label="북마크">
        <BookMarked class="size-5" aria-hidden="true" />
      </Button>
      <Separator orientation="vertical" class="h-10" />
      <Avatar>
        <AvatarFallback>홍</AvatarFallback>
      </Avatar>
    </div>
  </header>
</template>
