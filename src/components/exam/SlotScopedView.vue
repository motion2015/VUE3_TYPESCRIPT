<script setup lang="ts">
import OneSection from './SlotScoped.vue';
</script>

<template>
  <div class="time-container">
    <hr class="section-divider" />
    <section>
      <OneSection v-slot="slotProps">
        <p>이름 : {{ slotProps.memberInfo.name }}</p>
        <p>상태 : {{ slotProps.memberInfo.state }}</p>
      </OneSection>
    </section>
  </div>
</template>

<style scoped></style>
