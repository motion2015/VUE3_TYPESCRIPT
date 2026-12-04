<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const msg = ref('Hello Vue 3');
const msgTextRed = ref('red');
const msgTextColor = ref('white');
const msgBgColor = ref('black');

const msgStyles = reactive({
  color: 'white',
  backgroundColor: 'black',
});

const msgStyles2 = reactive({
  fontSize: '24px',
});

const msgStyles3 = reactive({
  color: 'pink',
  fontSize: '24px',
});
const textSize = computed(() => {
  const size = Math.round(Math.random() * 25) + 10;
  return `${size}px`;
});
</script>

<template>
  <div class="time-container">
    <p :style="{ color: msgTextRed }">{{ msg }}</p>

    <p :style="{ color: 'pink' }">{{ msg }}</p>
    <p :style="{ fontSize: textSize }">{{ msg }}</p>
    <p
      :style="{
        color: msgTextColor,
        backgroundColor: msgBgColor,
      }"
    >
      {{ msg }}
    </p>
    <p
      :style="{
        color: msgTextColor,
        'background-color': msgBgColor,
      }"
    >
      {{ msg }}
    </p>
    <p :style="msgStyles">msgStyles</p>
    <p :style="[msgStyles, msgStyles2]">msgStyles</p>
    <p :style="[msgStyles, msgStyles3]">msgStyles</p>
    <p :style="[msgStyles3, msgStyles]">msgStyles</p>
  </div>
</template>

<style scoped>
.time-container {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
}
</style>
