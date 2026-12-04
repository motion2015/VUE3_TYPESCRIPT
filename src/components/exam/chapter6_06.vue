<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const cocktailListInit: string[] = [
  '화이트레이디',
  '모히또',
  '피냐콜라다',
  '다이키리',
  '마이타이',
  '코스모폴리탄',
];
const cocktailList = ref([...cocktailListInit]);
const changeCocktailList = (): void => {
  cocktailList.value = [
    '블루문',
    '블러디메리',
    '롱아일랜드아이스티',
    '마가리타',
    '모히또',
  ];
};
const addCocktail = (): void => {
  cocktailList.value.push('블루문');
};
const removeCocktail = (): void => {
  cocktailList.value.pop();
};
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <ul class="cocktail-list">
        <li
          v-for="(cocktail, index) in cocktailList"
          :key="cocktail"
          class="cocktail-item"
        >
          {{ cocktail }} (인덱스 {{ index }})
        </li>
      </ul>
      <button @click="changeCocktailList">변경</button>
      <button @click="addCocktail">칵테일 추가</button>
      <button @click="removeCocktail">칵테일 제거</button>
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
/* ul스타일 */
.cocktail-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cocktail-item {
  margin: 0;
  padding: 0;
}
.cocktail-item:not(:last-child) {
  border-bottom: 1px solid #5c95ea;
}
/* dl스타일 */
.info-list {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
}

.info-list dt {
  width: 120px; /* 키(라벨) 영역 너비 고정 */
  font-weight: 600;
  margin: 0;
}

.info-list dd {
  width: calc(100% - 120px); /* 나머지 영역을 값으로 채움 */
  margin: 0 0 8px 0;
}

/* select스타일 */
.year-select {
  appearance: none;
  -webkit-appearance: none;
  min-width: 140px;
  padding: 8px 36px 8px 12px;
  font-size: 14px;
  line-height: 1.4;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  /* 기본 화살표 대신 깔끔한 SVG 화살표 적용 */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%234b5563' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 16px;
}

.year-select:hover {
  border-color: #9ca3af;
}

.year-select:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}
</style>
