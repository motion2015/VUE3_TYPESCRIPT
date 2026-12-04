<script setup lang="ts">
import { reactive, computed, ref } from 'vue';

const inputTextarea = ref('텍스트 영역 문자 입력 \n (개행 추가)');
const memberType = ref(1);
const memberTypeSelect = ref(1);
const isAgreed = ref(false);
const isAgreed01 = ref(0);
const selectedOS = ref([]);
const selectedOSSelect = ref([]);

const trimedText = ref('');
const rawText = ref('');
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <textarea v-model="inputTextarea" rows="5" cols="30"></textarea>
    <textarea>{{ inputTextarea }}</textarea>
    <section>
      <label
        ><input type="radio" name="memberType" value="1" v-model="memberType" />
        일반 회원</label
      >
      <label
        ><input type="radio" name="memberType" value="2" v-model="memberType" />
        특별 회원</label
      >
      <label
        ><input type="radio" name="memberType" value="3" v-model="memberType" />
        우수 회원</label
      >
      <br />
      <p>선택된 회원 유형: {{ memberType }}</p>
    </section>
    <hr class="section-divider" />
    <section>
      <select v-model="memberTypeSelect">
        <option value="1">일반 회원</option>
        <option value="2">특별 회원</option>
        <option value="3">우수 회원</option>
      </select>
      <p>선택된 회원 유형: {{ memberTypeSelect }}</p>
    </section>
    ><br />
    <section>
      <label
        ><input type="checkbox" v-model="isAgreed" /> 이용약관에
        동의합니다.</label
      >
      <p>동의 결과: {{ isAgreed }}</p>
    </section>
    <section>
      <label
        ><input
          type="checkbox"
          true-value="1"
          false-value="0"
          v-model="isAgreed01"
        />
        이용약관에 동의합니다.</label
      >
      <p>동의 결과: {{ isAgreed01 }}</p>
    </section>
    <section>
      <label
        ><input type="checkbox" value="Windows" v-model="selectedOS" />
        Windows</label
      >
      <label
        ><input type="checkbox" value="Mac" v-model="selectedOS" /> Mac</label
      >
      <label
        ><input type="checkbox" value="Linux" v-model="selectedOS" />
        Linux</label
      >
      <label
        ><input type="checkbox" value="iOs" v-model="selectedOS" /> iOs</label
      >
      <label
        ><input type="checkbox" value="Android" v-model="selectedOS" />
        Android</label
      >
      <p>선택된 OS: {{ selectedOS }}</p>
    </section>
    <section>
      <select multiple v-model="selectedOSSelect">
        <option value="Windows">Windows</option>
        <option value="Mac">Mac</option>
        <option value="Linux">Linux</option>
        <option value="iOs">iOs</option>
        <option value="Android">Android</option>
      </select>
      <p>선택된 OS: {{ selectedOSSelect }}</p>
    </section>
    <hr class="section-divider" />
    <section>
      <p>
        일반 v-model:
        <input type="text" v-model="rawText" />
      </p>
      <p class="keep-space">[{{ rawText }}] (길이: {{ rawText.length }})</p>

      <p>
        v-model.trim:
        <input type="text" v-model.trim="trimedText" />
      </p>
      <p class="keep-space">
        [{{ trimedText }}] (길이: {{ trimedText.length }})
      </p>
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
</style>
