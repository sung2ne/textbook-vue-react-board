<template>
  <div class="card p-4">
    <h1>안녕하세요, {{ name }}님!</h1>
    <p class="text-muted">오늘의 방문을 환영합니다.</p>
    <button class="btn btn-success" @click="changeName">이름 변경</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const name = ref('홍길동');

function changeName() {
  name.value = '김철수';
}
</script>
