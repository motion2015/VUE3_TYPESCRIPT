<script setup lang="ts">
import { inject, reactive, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import type { Member } from '@/interfaces';
import { useMemberStore } from '@/stores/members';

const router = useRouter();
//const memberList = inject('memberList') as Map<number, Member>;
const memberStore = useMemberStore();
const member = reactive<Member>({
  id: null,
  name: '',
  email: '',
  points: 0,
  note: '',
});
const saveError = ref<string | null>(null);

const onAdd = async (): Promise<void> => {
  saveError.value = null;
  try {
    await memberStore.addMember({ ...member });
  } catch (error) {
    saveError.value =
      error instanceof Error ? error.message : '회원 정보를 저장하지 못했습니다.';
    return;
  }
  router.push({ name: 'MemberList' });
};
</script>

<template>
  <h1>회원관리</h1>
  <nav id="breadcrumb">
    <ul>
      <li><RouterLink :to="{ name: 'AppTop' }">TOP</RouterLink></li>
      <li><RouterLink :to="{ name: 'MemberList' }">회원리스트</RouterLink></li>
      <li>회원 정보 추가</li>
    </ul>
  </nav>
  <section>
    <h2>회원 정보 추가</h2>
    <p v-if="saveError" role="alert">{{ saveError }}</p>
    <form @submit.prevent="onAdd">
      <label for="id">회원 ID</label>
      <input type="number" id="id" v-model.number="member.id" required />
      <label for="name">회원 이름</label>
      <input type="text" id="name" v-model="member.name" required />
      <label for="email">회원 이메일</label>
      <input type="email" id="email" v-model="member.email" required />
      <label for="points">회원 포인트</label>
      <input
        type="number"
        id="points"
        v-model.number="member.points"
        required
      />
      <label for="note">회원 비고</label>
      <textarea id="note" v-model="member.note"></textarea>
      <button type="submit">추가</button>
    </form>
  </section>
</template>

<style scoped>
h1 {
  margin-bottom: 16px;
  color: #111827;
  font-size: 28px;
  font-weight: 700;
}

#breadcrumb {
  margin-bottom: 24px;
}

#breadcrumb ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  color: #6b7280;
  font-size: 14px;
  list-style: none;
}

#breadcrumb li:not(:last-child)::after {
  margin-left: 8px;
  color: #9ca3af;
  content: '/';
}

#breadcrumb a {
  color: #2563eb;
  text-decoration: none;
}

#breadcrumb a:hover {
  text-decoration: underline;
}

section {
  max-width: 720px;
  padding: 24px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.06);
}

h2 {
  margin-bottom: 20px;
  color: #111827;
  font-size: 20px;
  font-weight: 600;
}

form {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  align-items: center;
  gap: 14px 16px;
}

label {
  color: #374151;
  font-size: 14px;
  font-weight: 600;
}

input,
textarea {
  width: 100%;
  min-width: 0;
  padding: 9px 12px;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font: inherit;
  font-size: 14px;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

input:hover,
textarea:hover {
  border-color: #9ca3af;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

textarea {
  min-height: 110px;
  resize: vertical;
}

button {
  grid-column: 1/-1;
  justify-self: center;
  min-width: 112px;
  padding: 9px 16px;
  color: #ffffff;
  background-color: #2563eb;
  border: 0;
  border-radius: 6px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    box-shadow 0.15s ease;
}

button:hover {
  background-color: #1d4ed8;
}

button:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.25);
  outline-offset: 2px;
}

@media (max-width: 560px) {
  section {
    padding: 18px;
  }

  form {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  label:not(:first-child) {
    margin-top: 6px;
  }

  button {
    grid-column: 1;
    margin-top: 8px;
  }
}
</style>
