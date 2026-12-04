<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const cocktailDataListInit = new Map<number, Cocktail>();
cocktailDataListInit.set(1234, {
  id: 1234,
  name: 'Margarita',
  price: 12000,
});
cocktailDataListInit.set(5678, {
  id: 5678,
  name: 'Mojito',
  price: 15000,
});
cocktailDataListInit.set(9012, {
  id: 9012,
  name: 'Piña Colada',
  price: 18000,
});
cocktailDataListInit.set(3456, {
  id: 3456,
  name: 'Whiskey Sour',
  price: 20000,
});
cocktailDataListInit.set(7890, {
  id: 7890,
  name: 'Gin and Tonic',
  price: 22000,
});
const cocktailDataList = ref([...cocktailDataListInit]);
interface Cocktail {
  id: number;
  name: string;
  price: number;
  recipe?: string;
}

const selectedYear = ref<number>(1968);
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <ul class="cocktail-list">
        <li
          v-for="[id, cocktail] in cocktailDataList"
          :key="id"
          class="cocktail-item"
        >
          {{ cocktail.name }} (ID: {{ id }}, 가격: {{ cocktail.price }}원)
        </li>
      </ul>
    </section>

    <hr class="section-divider" />
    <section>
      <ul class="cocktail-list">
        <li v-for="r in 5" :key="r" class="cocktail-item">
          반지름이 {{ r }}인 원의 넓이는 {{ Math.PI * r * r }}입니다.
        </li>
      </ul>
    </section>

    <hr class="section-divider" />
    <section>
      <select v-model="selectedYear" class="year-select" aria-label="연도 선택">
        <option v-for="year in 60" :key="year" :value="year + 1967">
          {{ year + 1967 }}년
        </option>
      </select>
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
