<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const msg2 = ref('시작 전');
const onEnterKey = (): void => {
  msg2.value = '엔터키 입력';
};
const onRightButtonClick = (): void => {
  msg2.value = '마우스 우클릭';
};
const onShiftClick = (): void => {
  msg2.value = '시프트키를 누르면서 클릭';
};

const msg = ref('미전송');
const onFormSubmit = (event: Event): void => {
  //event.preventDefault();
  msg.value = '전송완료';
};
const pMsg = ref('이벤트 전(클릭해 주세요)');
const pBgColorEvent = ref('white');
const onPClickEvent = (bgColor: string, event: MouseEvent): void => {
  pBgColorEvent.value = bgColor;
  pMsg.value = event.timeStamp.toString();
};
const pBgColor = ref('white');
const randValue = ref('시작전');
const mousePositionX = ref(0);
const mousePositionY = ref(0);
const onImgMousemove = (event: MouseEvent): void => {
  mousePositionX.value = event.offsetX;
  mousePositionY.value = event.offsetY;
};
const onButtonClick = (): void => {
  const randNum = Math.round(Math.random() * 10);
  randValue.value = String(randNum);
};

const onPClick = (bgColor: string): void => {
  pBgColor.value = bgColor;
};
</script>

<template>
  <div class="time-container">
    <section>
      <p>{{ msg2 }}</p>
      <input type="text" @keydown.enter.exact="onEnterKey" />
      <button @click.right="onRightButtonClick">마우스 우클릭</button>
      <button @click.shift="onShiftClick">시프트 키를 누르면서 클릭</button>
    </section>
    <hr class="section-divider" />

    <section>
      <form action="#" @submit.prevent="onFormSubmit">
        <input type="text" required />
        <input type="text" placeholder="이름" />
        <input type="text" placeholder="나이" />
        <button type="submit">전송</button>
      </form>
      <p>{{ msg }}</p>
    </section>
    <hr class="section-divider" />
    <section>
      <p
        @click="onPClickEvent('green', $event)"
        :style="{ backgroundColor: pBgColorEvent }"
      >
        {{ pMsg }}
      </p>
    </section>
    <hr class="section-divider" />
    <section>
      <p @click="onPClick('red')" :style="{ backgroundColor: pBgColor }">
        여기를 클릭하면 배경색이변합니다.
      </p>
    </section>
    <hr class="section-divider" />
    <section>
      <img src="@/assets/logo.svg" alt="Vue 3" @mousemove="onImgMousemove" />
      <p>마우스 X 좌표: {{ mousePositionX }}</p>
      <p>마우스 Y 좌표: {{ mousePositionY }}</p>
    </section>
    <hr class="section-divider" />
    <section>
      <button @click="onButtonClick">랜덤 숫자 생성</button>
      <p>랜덤 숫자: {{ randValue }}</p>
    </section>
  </div>
</template>

<style scoped>
.time-container {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
}
.section-divider {
  border: none;
  border-top: 1px solid #d1d5db;
  margin: 8px 0;
}
</style>
