<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

interface StyleFlags {
  textColorRed: boolean;
  bgColorBlue: boolean;
}

const msg = ref('Hello Vue 3');
const isTextColorRed = ref(true);
const isBgColorBlue = ref(false);
const styles = ref({
  textColorRed: false,
  bgColorBlue: true,
});
const computedStyles = computed((): StyleFlags => {
  const randText = Math.round(Math.random());
  let textColorFlg = true;
  if (randText === 0) {
    textColorFlg = false;
  }
  const randBg = Math.round(Math.random());
  let bgColorFlg = true;
  if (randBg === 0) {
    bgColorFlg = false;
  }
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
    <P :class="{ textColorRed: isTextColorRed, bgColorBlue: isBgColorBlue }">
      {{ msg }}
    </P>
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
