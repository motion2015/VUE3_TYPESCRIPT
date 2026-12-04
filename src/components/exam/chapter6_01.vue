<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const member = ref(80);

const showOrNot = computed((): boolean => {
  let showOrNot = false;
  const rand = Math.round(Math.random() * 100);
  if (rand >= 50) {
    showOrNot = true;
  }
  return showOrNot;
});

const randomNumber = computed((): number => {
  const rand = Math.round(Math.random() * 100);
  return rand;
});
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <p v-if="member >= 50">50보다 큰 수 ⓐ</p>
      <p v-if="Math.round(Math.random() * 100) >= 50">50보다 큰 수 ⓑ</p>
      <p v-if="showOrNot">50보다 큰 수 ⓒ</p>
    </section>

    <hr class="section-divider" />
    <section>
      <p>
        점수는 {{ randomNumber }}점
        <template v-if="randomNumber >= 80">으로 매우 우수합니다.
          <span style="color: red;">대단해요!!.</span></template
        </template>
        <span v-else-if="randomNumber >= 70">우수합니다.</span>
        <span v-else-if="randomNumber >= 60">보통입니다.</span>
        <span v-else>미흡합니다.</span>
      </p>
    </section>
    <hr class="section-divider" />
    <section>
      v-if이용
      <p v-if="showOrNot">50보다 큰 수 ⓐ</p>
      <hr class="section-divider" />
      v-show이용
      <p v-show="showOrNot">50보다 큰 수 ⓑ</p> 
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

/* .keep-space {
  white-space: pre;
} */

v-cloak {
  display: none;
}
</style>
