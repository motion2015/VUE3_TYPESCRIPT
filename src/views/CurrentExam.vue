<script setup lang="ts">
import { shallowRef, type Component } from 'vue';

import col04 from '../components/exam/sol_04.vue';
import SlotBasic from '../components/exam/SlotBasicView.vue';
import SlotScoped from '../components/exam/SlotScopedView.vue';
import FormView from '../components/exam/FormView.vue';
import CounterTest from './CounterTest.vue';
import Chapter805Box from '../components/exam/chapter8_05_box.vue';
import Chapter804Parents from '../components/exam/chapter8_04_parents.vue';
import Chapter803Parents from '../components/exam/chapter8_03_parents.vue';
import Chapter802Parents from '../components/exam/chapter8_02_parents.vue';
import Chapter801Parents from '../components/exam/chapter8_01_parents.vue';
import Chapter606 from '../components/exam/chapter6_06.vue';
import Chapter605 from '../components/exam/chapter6_05.vue';
import Chapter604 from '../components/exam/chapter6_04.vue';
import Chapter603 from '../components/exam/chapter6_03.vue';
import Chapter602 from '../components/exam/chapter6_02.vue';
import Chapter601 from '../components/exam/chapter6_01.vue';
import Basic08 from '../components/exam/basic08.vue';
import Basic07 from '../components/exam/basic07.vue';
import Basic06 from '../components/exam/basic06.vue';
import Basic05 from '../components/exam/basic05.vue';
import Basic04 from '../components/exam/basic04.vue';
import Basic03 from '../components/exam/basic03.vue';
import Basic02 from '../components/exam/basic02.vue';
import Basic01 from '../components/exam/basic01.vue';

interface ExamItem {
  id: string;
  label: string;
  comp: Component;
  props?: Record<string, unknown>;
}

const examList: ExamItem[] = [
  {
    id: 'col04',
    label: '객체스토어',
    comp: col04,
  },
  {
    id: 'counter',
    label: '카운터 실습',
    comp: CounterTest,
  },
  {
    id: 'form',
    label: '폼 컴포넌트 실습',
    comp: FormView,
  },
  {
    id: 'slot',
    label: 'Slot 기초 (slot-basic)',
    comp: SlotBasic,
    props: { name: '홍길동' },
  },
  {
    id: 'slotscoped',
    label: 'Slot 기초 (SlotScoped)',
    comp: SlotScoped,
    props: { name: '홍길동' },
  },
  {
    id: 'ch8_05',
    label: '8장 05 박스 실습',
    comp: Chapter805Box,
  },
  {
    id: 'ch8_04',
    label: '8장 04 부모 컴포넌트 실습',
    comp: Chapter804Parents,
  },
  {
    id: 'ch8_03',
    label: '8장 03 부모 컴포넌트 실습',
    comp: Chapter803Parents,
  },
  {
    id: 'ch8_02',
    label: '8장 02 포인트 실습',
    comp: Chapter802Parents,
  },
  {
    id: 'ch8_01',
    label: '8장 01 부모 컴포넌트 실습',
    comp: Chapter801Parents,
  },
  {
    id: 'ch6_06',
    label: '6장 06 실습',
    comp: Chapter606,
  },
  {
    id: 'ch6_05',
    label: '6장 05 실습',
    comp: Chapter605,
  },
  {
    id: 'ch6_04',
    label: '6장 04 실습',
    comp: Chapter604,
  },
  {
    id: 'ch6_03',
    label: '6장 03 실습',
    comp: Chapter603,
  },
  {
    id: 'ch6_02',
    label: '6장 02 실습',
    comp: Chapter602,
  },
  {
    id: 'ch6_01',
    label: '6장 01 실습',
    comp: Chapter601,
  },
  {
    id: 'basic08',
    label: '기초08 실습',
    comp: Basic08,
  },
  {
    id: 'basic07',
    label: '기초07 실습',
    comp: Basic07,
  },
  {
    id: 'basic06',
    label: '기초06 실습',
    comp: Basic06,
  },
  {
    id: 'basic05',
    label: '기초05 실습',
    comp: Basic05,
  },
  {
    id: 'basic04',
    label: '기초04 실습',
    comp: Basic04,
  },
  {
    id: 'basic03',
    label: '기초03 실습',
    comp: Basic03,
  },
  {
    id: 'basic02',
    label: '기초02 실습',
    comp: Basic02,
  },
  {
    id: 'basic01',
    label: '기초01 실습',
    comp: Basic01,
  },
];

// 기본으로 보여줄 실습 선택
const selectedId = shallowRef<string>('col04');
const currentExam = shallowRef<ExamItem | undefined>(examList[0]);

const selectExam = (item: ExamItem): void => {
  selectedId.value = item.id;
  currentExam.value = item;
};
</script>

<template>
  <div class="playground">
    <nav class="tab-bar">
      <button
        v-for="item in examList"
        :key="item.id"
        type="button"
        :class="{ active: selectedId === item.id }"
        @click="selectExam(item)"
      >
        {{ item.label }}
      </button>
    </nav>

    <section class="stage">
      <!-- 선택된 컴포넌트에 필요한 props가 있으면 v-bind로 전달 -->
      <component
        v-if="currentExam"
        :is="currentExam.comp"
        v-bind="currentExam.props ?? {}"
      />
    </section>
  </div>
</template>

<style scoped>
.playground {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 960px; /* 고정할 화면 너비 (예: 800px, 960px, 1024px) */
  max-width: calc(100vw - 32px); /* 좁은 화면에서 좌우 여백 확보 */
  box-sizing: border-box;
  z-index: 20;
}
.tab-bar {
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 0;
  background-color: #ffffff;
}

.tab-bar button {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.tab-bar button.active {
  border-color: #2563eb;
  background: #2563eb;
  color: #fff;
}

.stage {
  border: 1px dashed #2563eb;
  padding: 10px;
}
</style>
