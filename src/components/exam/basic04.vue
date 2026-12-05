<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

interface StyleFlags {
  textColorRed: boolean;
  bgColorBlue: boolean;
}

const msg = ref('Hello Vue 3');
const isTextColorRed = ref<boolean>(true);
const isBgColorBlue = ref<boolean>(false);
const styles = ref({
  textColorRed: false,
  bgColorBlue: true,
});
const computedStyles = computed((): StyleFlags => {
  const randText = Math.round(Math.random());
  const textColorFlg = randText !== 0;
  const randBg = Math.round(Math.random());
  const bgColorFlg = randBg !== 0;
  return {
    textColorRed: textColorFlg,
    bgColorBlue: bgColorFlg,
  };
});
</script>

<template>
  <div class="time-container">
    <p
      :class="{
        textColorRed: true,
        bgColorBlue: true,
      }"
    >
      {{ msg }}
    </p>
    <p :class="{ textColorRed: isTextColorRed, bgColorBlue: isBgColorBlue }">
      {{ msg }}
    </p>
    <p
      :class="{
        textColorPink: true,
      }"
    >
      {{ msg }}
    </p>
    <p
      class="textSize24"
      :class="{ textColorRed: isTextColorRed, bgColorBlue: isBgColorBlue }"
    >
      {{ msg }}
    </p>
    <p class="textSize24" :class="styles">
      {{ msg }}
    </p>
    <p :class="computedStyles">
      {{ msg }}
    </p>
  </div>
</template>

<style scoped>
.time-container {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
}
.textColorRed {
  color: red;
}
.textColorPink {
  color: pink;
}
.bgColorBlue {
  background-color: blue;
}
.textSize24 {
  font-size: 24px;
}
</style>
