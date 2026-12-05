<script setup lang="ts">
import { reactive, computed, ref } from 'vue';
const url = ref('https://vuejs.org');
const widthHeight = ref('height');
const widthHeightValue = ref(100);
const isSendButtonDisabled = computed(() => {
  // 현재 시간의 초(second)가 짝수이면 버튼을 활성화, 홀수이면 비활성화
  const currentSecond = new Date().getSeconds();
  return currentSecond % 2 !== 0;
});
</script>

<template>
  <div class="time-container">
    <p>현재 시간: {{ new Date().toLocaleTimeString() }}</p>
    <p>현재 날짜: {{ new Date().toLocaleDateString() }}</p>
    <p><a v-bind:href="url" target="_blank">Vue.js 사이트</a></p>
    <p><a :href="url" target="_blank">Vue.js 사이트(약어)</a></p>
    <p>
      <a :href="url + '/guide/introduction.html'" target="_blank"
        >Vue.js 가이드 페이지</a
      >
    </p>
    <button type="button" :disabled="isSendButtonDisabled">전송</button>
    <p>
      <img
        :src="url + '/images/logo.png'"
        alt="Vue.js 로고"
        :[widthHeight]="widthHeightValue"
      />
    </p>
    <p>
      <img
        src="../../assets/logo.svg"
        alt="Vue.js 로고"
        :[widthHeight]="widthHeightValue"
      />
    </p>
  </div>
</template>

<style scoped>
.time-container {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
}
</style>
