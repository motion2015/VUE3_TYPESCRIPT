<script setup lang="ts">
import { ref } from 'vue';
import { useSol04Store } from '@/stores/sol_04';

const store = useSol04Store();
const inputName = ref(store.name);

const onUpdateName = (): void => {
  store.updateName(inputName.value);
};
</script>

<template>
  <section>
    <h2>Pinia 사용자 이름</h2>
    <p>표시 이름: {{ store.userName }}</p>
    <form @submit.prevent="onUpdateName">
      <label for="user-name">사용자 이름</label>
      <input id="user-name" v-model="inputName" type="text" />
      <button type="submit">이름 변경</button>
    </form>
  </section>
</template>