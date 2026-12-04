<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const htmlStr = ref(
  '<a href="https://vuejs.org" style="color: red;">Vue.js 의 TOP 페이지</a>',
);
const price = ref(1000);
const hello = ref('Hello Vue 3');
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <p>{{ htmlStr }}</p>
      <p v-html="htmlStr"></p>
    </section>
    <section v-pre>
      <p @click="showHello">{{ hello }}</p>
    </section>
    <section>
      <input type="text" v-model="price" />원 <br />
      <p>금액은 {{ price }} 원입니다.</p>
      <p v-once>금액은 {{ price }} 원입니다.</p>
    </section>

    <section>
      <p v-cloak>{{ hello }}</p>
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
