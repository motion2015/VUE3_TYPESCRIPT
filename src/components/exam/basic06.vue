<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const inputName2Way = ref('양방향');

const onInputName2Way = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  inputName2Way.value = target.value;
};

const inputNameModel = ref('양방향');

const inputNameBind = ref('홍길동');
const inputNameOn = ref('이름없음');
const onInutName = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  inputNameOn.value = target.value;
};
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <input type="text" :value="inputName2Way" @input="onInputName2Way" />
      <p>{{ inputName2Way }}</p>
    </section>
    <hr class="section-divider" />
    <section>
      <!-- 템플릿 변수 -> 컨트롤 입력값 -->
      <input type="text" :value="inputNameBind" />
    </section>
    <br />
    <section>
      <!-- 컨트롤 입력값-> 템플릿 변수 -->
      <input type="text" @input="onInutName" />
      <p>{{ inputNameOn }}</p>
    </section>
    <hr class="section-divider" />
    <section>
      <input type="text" v-model="inputNameModel" />
      <p>{{ inputNameModel }}</p>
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
