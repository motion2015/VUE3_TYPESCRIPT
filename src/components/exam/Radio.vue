<script setup lang="ts">
import { ref } from 'vue';
const memberType = ref(1);
</script>

<template>
  <div class="radio-options" role="radiogroup" aria-label="회원 타입">
    <label class="radio-option">
      <input type="radio" name="memberType" value="1" v-model="memberType" />
      <span>일반회원</span>
    </label>
    <label class="radio-option">
      <input type="radio" name="memberType" value="2" v-model="memberType" />
      <span>우수회원</span>
    </label>
    <label class="radio-option">
      <input type="radio" name="memberType" value="3" v-model="memberType" />
      <span>VIP회원</span>
    </label>
  </div>
  <p>선택된 회원타입 : {{ memberType }}</p>
</template>

<style scoped>
.radio-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.radio-option {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 38px;
  padding: 8px 12px;
  color: #111827;
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.radio-option:hover {
  border-color: #9ca3af;
}

.radio-option:focus-within {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.radio-option input {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.radio-option input:checked + span {
  color: #2563eb;
  font-weight: 600;
}

p {
  margin-top: 8px;
  color: #4b5563;
  font-size: 14px;
}
</style>
