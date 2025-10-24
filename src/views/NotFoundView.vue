<script setup>
import { NResult, NButton } from 'naive-ui'
</script>

<template>
  <n-result
    status="404"
    title="404 Not Found"
    description="Oops! The page you’re looking for doesn’t exist."
    style="padding-top: 100px;"
  >
    <template #footer>
      <n-button type="primary" :to="{ name: 'home' }" tag="router-link">
        Go Home
      </n-button>
    </template>
  </n-result>
</template>
