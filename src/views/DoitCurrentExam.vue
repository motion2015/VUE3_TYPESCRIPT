<script setup lang="ts">
import { shallowRef, type Component } from 'vue';
import Ch0501 from '../components/doit/ch0501.vue';
interface DoitItem {
  id: string;
  label: string;
  comp: Compontent;
  props?: Record<string, unknown>;
}
const doitList: DoitItem[] = [
  {
    id: 'ch0501',
    label: '옵션API에서 사용하기',
    comp: Ch0501,
  },
];
const selectedId = shallowRef<string>('ch0501');
const currentExam = shallowRef<ExamItem | undefined>(doitList[0]);

const selectExam = (item: DoitItem): void => {
  selectedId.value = item.id;
  currentExam.value = item;
};
</script>

<template>
  <div class="playground">
    <nav class="tab-bar">
      <button
        v-for="item in doitList"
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

button {
  padding: 6px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}
</style>
