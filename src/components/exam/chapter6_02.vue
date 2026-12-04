<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const cocktailListInit: string[] = [
  'Margarita',
  'Mojito',
  'Piña Colada',
  'Daiquiri',
  'Mai Tai',
  'Cosmopolitan',
  'Bloody Mary',
  'Whiskey Sour',
  'Gin and Tonic',
  'Old Fashioned',
];
const cocktailList = ref([...cocktailListInit]);

const cocktailListInit2: { [key: number]: string } = {
  2345: 'Margarita',
  4412: 'Mojito',
  3456: 'Piña Colada',
  4567: 'Daiquiri',
  3212: 'Mai Tai',
  6789: 'Cosmopolitan',
  1234: 'Bloody Mary',
  5678: 'Whiskey Sour',
  9012: 'Gin and Tonic',
  7890: 'Old Fashioned',
};
const cocktailList2 = ref({ ...cocktailListInit2 });
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <ul>
        <li v-for="(cocktail, index) in cocktailList" :key="cocktail">
          {{ cocktail }} (인덱스 {{ index }})
        </li>
      </ul>
    </section>

    <hr class="section-divider" />
    <section>
      <ul>
        <li v-for="(cocktail, id, index) in cocktailList2" :key="id">
          {{ cocktail }} (ID: {{ id }}, 인덱스: {{ index }})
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
