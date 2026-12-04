<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const whiteLadyInit: {
  id: number;
  name: string;
  price: number;
  recipe: string;
} = {
  id: 2345,
  name: '화이트레이디',
  price: 1200,
  recipe: '진 30ml + 쿠앵트로 15ml + 레몬과즙 15ml',
};

const whiteLady = ref({ ...whiteLadyInit });

const cocktailDataListInit: Cocktail[] = [
  {
    id: 2345,
    name: '화이트레이디',
    price: 1200,
    recipe: '진 30ml + 쿠앵트로 15ml + 레몬과즙 15ml',
  },
  {
    id: 4412,
    name: '모히또',
    price: 1500,
    recipe: '럼 30ml + 라임과즙 15ml + 설탕시럽 10ml + 민트잎',
  },
  {
    id: 3456,
    name: '피냐콜라다',
    price: 1500,
    recipe: '럼 30ml + 코코넛크림 15ml + 파인애플주스 60ml',
  },
  {
    id: 4567,
    name: '다이키리',
    price: 1100,
    recipe: '럼 30ml + 라임과즙 15ml + 설탕시럽 10ml',
  },
  {
    id: 3212,
    name: '마이타이',
    price: 1300,
    recipe: '럼 30ml + 오렌지큐라소 15ml + 라임과즙 15ml + 오르자시럽 10ml',
  },
  {
    id: 6789,
    name: '코스모폴리탄',
    price: 1400,
    recipe: '보드카 30ml + 트리플섹 15ml + 크랜베리주스 30ml + 라임과즙 15ml',
  },
];
interface Cocktail {
  id: number;
  name: string;
  price: number;
  recipe: string;
}
const cocktailDataList = ref([...cocktailDataListInit]);
const cocktail1500 = computed((): Cocktail[] => {
  const newList = cocktailDataList.value.filter(
    (cocktail: Cocktail): boolean => cocktail.price == 1500,
  );
  return newList;
});
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      칵테일 리스트
      <dl class="info-list">
        <template v-for="(value, key) in whiteLady" :key="key">
          <dt>{{ key }}</dt>
          <dd>{{ value }}</dd>
        </template>
      </dl>
    </section>

    <hr class="section-divider" />
    <section>
      칵테일 리스트
      <ul class="cocktail-list">
        <li
          v-for="cocktail in cocktailDataListInit"
          :key="cocktail.id"
          class="cocktail-item"
        >
          <dl class="info-list">
            <dt>ID</dt>
            <dd>{{ cocktail.id }}</dd>
            <dt>이름</dt>
            <dd>{{ cocktail.name }}</dd>
            <dt>가격</dt>
            <dd>{{ cocktail.price }}</dd>
            <dt>레시피</dt>
            <dd>{{ cocktail.recipe }}</dd>
          </dl>
        </li>
      </ul>
    </section>
    <hr class="section-divider" />
    <section>
      가격이 1500원인 칵테일 리스트
      <ul class="cocktail-list">
        <li
          v-for="cocktail in cocktail1500"
          :key="cocktail.id"
          class="cocktail-item"
        >
          <dl class="info-list">
            <dt>ID</dt>
            <dd>{{ cocktail.id }}</dd>
            <dt>이름</dt>
            <dd>{{ cocktail.name }}</dd>
            <dt>가격</dt>
            <dd>{{ cocktail.price }}</dd>
            <dt>레시피</dt>
            <dd>{{ cocktail.recipe }}</dd>
          </dl>
        </li>
      </ul>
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
</style>
