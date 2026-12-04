<script setup lang="ts">
import { reactive, computed, ref } from 'vue';
interface Props {
  id: number;
  name: string;
  email: string;
  points: number;
  note?: string;
}

const props = withDefaults(defineProps<Props>(), { note: '--' });

interface Emits {
  (event: 'incrementPoint', id: number): void;
}
// Emit 정의
const emit = defineEmits<Emits>();

//const localPoints = ref(props.points);
// const localeNote = computed((): string => {
//   let localeNote = props.note;
//   if (localeNote == undefined) {
//     localeNote = '--';
//   }
//   return localeNote;
// });

// [포인트  UP] 버튼을 클릭했을 때의 메서드
const pointUp = (): void => {
  emit('incrementPoint', props.id);
};
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <h4>{{ name }} 님의 정보</h4>
      <dl class="info-list">
        <dt>ID</dt>
        <dd>{{ id }}</dd>
        <dt>메일 주소</dt>
        <dd>{{ email }}</dd>
        <dt>보유포인트</dt>
        <dd>{{ points }}</dd>
        <dt>비고</dt>
        <dd>{{ note }}</dd>
      </dl>
      <button type="button" class="point-up-btn" @click="pointUp">
        포인트 UP
      </button>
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
section {
  display: flex;
  flex-direction: column;
  border: 1px solid #d1d5db;
  margin: 8px 0;
  padding: 8px;
  gap: 8px; /* 모든 요소 사이의 간격을 8px로 일정하게 유지 */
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

/* 버튼 스타일 */
.point-up-btn {
  align-self: center;
  width: 200px;
  max-width: 100%;
  padding: 8px 12px;
  border: 1px solid #2563eb;
  border-radius: 6px;
  background-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.point-up-btn:hover {
  background-color: #1d4ed8;
  border-color: #1d4ed8;
}
</style>
