<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import ChildComponent from './components/exam/chapter8_01.vue';
// import ChildComponent from './components/exam/basic04.vue';

const propsTitle = ref('발생한 무작위값');
const rand = Math.round(Math.random() * 100);
const propsContent = ref(rand);

let timerId: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  timerId = setInterval(() => {
    propsContent.value = Math.round(Math.random() * 100);
  }, 1000);
});

onUnmounted(() => {
  if (timerId !== undefined) {
    clearInterval(timerId);
  }
});

// v-for와 Props의 조합
const weatherListInit = new Map<number, Weather>();
weatherListInit.set(1, {
  id: 1,
  title: '오늘의 날씨',
  content: '오늘은 하루 종일 맑습니다.',
});
weatherListInit.set(2, {
  id: 2,
  title: '내일의 날씨',
  content: '오늘은 하루 비가 오겠습니다.',
});
weatherListInit.set(3, {
  id: 3,
  title: '모레의 날씨',
  content: '오늘은 하루 눈가 오겠습니다.',
});

const weatherList = ref(weatherListInit);

interface Weather {
  id: number;
  title: string;
  content: stirng;
}
</script>

<template>
  <section>
    <ChildComponent :title="propsTitle" :content="propsContent" />
    <ChildComponent
      v-for="[id, weather] in weatherList"
      :title="weather.title"
      :content="weather.content"
    />
  </section>
</template>

<style>
section {
  border: blue 1px dashed;
}
</style>
