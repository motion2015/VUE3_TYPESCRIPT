<script setup lang="ts">
import { shallowRef, ref } from 'vue';
import Input from './Input.vue';
import Radio from './Radio.vue';
import Select from './Select.vue';

const currentComp = shallowRef(Input);
const currentCompName = ref('Input');
const compList: { name: string; comp: any }[] = [
  { name: 'Input', comp: Input },
  { name: 'Radio', comp: Radio },
  { name: 'Select', comp: Select },
];
let currentCompIndex = 0;
const switchComp = (): void => {
  currentCompIndex++;
  if (currentCompIndex >= compList.length) {
    currentCompIndex = 0;
  }
  currentComp.value = compList[currentCompIndex]?.comp ?? null;
  currentCompName.value = compList[currentCompIndex]?.name ?? '';
};
</script>

<template>
  <p>현재 컴포넌트 : {{ currentCompName }}</p>
  <KeepAlive>
    <component :is="currentComp" />
  </KeepAlive>
  <button @click="switchComp">컴포넌트 전환</button>
</template>

<style scoped></style>
