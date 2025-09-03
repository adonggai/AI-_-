<template>
  <div class="hello-page">
    <h1 class="title">欢迎，这里是科技日报助手</h1>
    <n-button type="primary" size="large" class="generate-btn" @click="router.push('/detail')">生成今日科技日报</n-button
    >
  </div>
</template>

<script setup>
import { NButton } from "naive-ui";
import { useRouter } from "vue-router";
const router = useRouter();
</script>

<style scoped lang="scss">
.hello-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // min-height: 60vh;
  height: 100vh;
  background: #f6f8fa;
  .title {
    font-size: 2.5rem;
    font-weight: bold;
    margin-bottom: 40px;
    color: #222;
  }
  .generate-btn {
    font-size: 1.2rem;
    padding: 16px 40px;
  }
}
</style>
