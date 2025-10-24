<script setup>
import { ref, onErrorCaptured } from 'vue'
import { RouterView } from 'vue-router'
import {
  NConfigProvider,
  NGlobalStyle,
  NMessageProvider,
  NLayout,
  NCard,
  NText,
  NButton,
  lightTheme
} from 'naive-ui'

const hasError = ref(false)

onErrorCaptured(() => {
  hasError.value = true
  return false; 
})

const handleReload = () => window.location.reload()
</script>

<template>
  <n-config-provider :theme="lightTheme">
    <n-global-style />
    <n-message-provider>

      <n-layout v-if="hasError" style="padding: 40px; text-align: center;">
        <n-card title="Something went wrong" style="max-width: 600px; margin: auto;">
          <n-text>
            An unexpected error occurred. You can refresh the page.
          </n-text>
          <template #footer>
            <n-button type="primary" @click="handleReload">
              Refresh Page
            </n-button>
          </template>
        </n-card>
      </n-layout>

      <RouterView v-else />

    </n-message-provider>
  </n-config-provider>
</template>
