<script setup lang="ts">
import { ref } from 'vue';
import ChildComponent from './slot-basic.vue';
const name = ref('홍길동');
const hongProblemsInit: string[] = [
  '통화가 되지 않습니다.',
  '부재중입니다.',
  '문자가 오지 않습니다.',
];
const hongProblems = ref<string[]>([...hongProblemsInit]);
const name2 = ref('박진영');
</script>

<template>
  <section>
    <h1>Slot이용</h1>
    <ChildComponent :name="name">
      <template #info>
        <ul>
          <li v-for="(problem, index) in hongProblems" :key="index">
            {{ problem }}
          </li>
        </ul>
      </template>
    </ChildComponent>
    <ChildComponent :name="name2" />
    <details>
      <summary>
        <code class="name"
          >&lt;<slot name="element-name">NEED NAME</slot>&gt;</code
        >
        <i class="desc"><slot name="description">NEED DESCRIPTION</slot></i>
      </summary>
      <div class="attributes">
        <h4>Attributes</h4>
        <slot name="attributes"><p>None</p></slot>
      </div>
    </details>
  </section>
</template>

<style></style>
