<script setup lang="ts">
import { computed, inject } from 'vue';
import type { Member } from '@/interfaces.ts';

//Props 인터페이스 정의
interface Props {
  id: number;
}
// Props객체 저의
const props = defineProps<Props>();
// 회원 정보 리스트 를 inject로 가져오기
const memberList = inject('memberList') as Map<number, Member>;
//해당 하는 회원 정보 취득
const member = computed((): Member | undefined => {
  return memberList.get(props.id) as Member | undefined;
});

// Props의 note 를 가공하는 계산형 속성
const localeNote = computed((): string => {
  let localeNote = member.value?.note;
  if (localeNote == undefined) {
    localeNote = '--';
  }
  return localeNote;
});
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section v-if="member">
      <h4>{{ member.name }} 님의 정보</h4>
      <dl class="info-list">
        <dt>ID</dt>
        <dd>{{ member.id }}</dd>
        <dt>메일 주소</dt>
        <dd>{{ member.email }}</dd>
        <dt>보유포인트</dt>
        <dd>
          <input type="number" v-model.number="member.points" />
        </dd>
        <dt>비고</dt>
        <dd>{{ localeNote }}</dd>
      </dl>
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
