<script setup lang="ts"></script>

<template>
  <h1>TOP</h1>
  <nav id="breadcrumb">
    <ul>
      <li>TOP</li>
    </ul>
  </nav>
  <section>
    <RouterLink :to="{ name: 'MemberList' }">회원관리는 여기서</RouterLink>
  </section>
</template>

<style scoped></style>
