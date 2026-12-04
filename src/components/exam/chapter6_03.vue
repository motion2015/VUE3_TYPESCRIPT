<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const cocktailListInit = new Map<number, string>([
  [1234, 'Margarita'],
  [5678, 'Mojito'],
  [9012, 'Piña Colada'],
  [3456, 'Whiskey Sour'],
  [7890, 'Gin and Tonic'],
  [2345, 'Old Fashioned'],
]);
const cocktailList = ref([...cocktailListInit]);

const cocktailListInit2 = new Map<number, string>();
cocktailListInit2.set(2345, 'Margarita');
cocktailListInit2.set(4412, 'Mojito');
cocktailListInit2.set(3456, 'Piña Colada');
cocktailListInit2.set(4567, 'Daiquiri');
cocktailListInit2.set(3212, 'Mai Tai');
cocktailListInit2.set(6789, 'Cosmopolitan');

const cocktailList2 = ref([...cocktailListInit2]);
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <ul>
        <li v-for="[id, cocktail] in cocktailList" :key="id">
          ID가 {{ id }}인 칵테일은 {{ cocktail }}입니다.
        </li>
      </ul>
    </section>

    <hr class="section-divider" />
    <section>
      <ul>
        <li v-for="[id, cocktail] in cocktailList2" :key="id">
          ID가 {{ id }}인 칵테일은 {{ cocktail }}입니다.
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
</style>
