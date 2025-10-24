<script setup>
import { ref } from 'vue'
import {
  NModal, NButton, NInput, useMessage
} from 'naive-ui'

// defineProps replaces props
const props = defineProps({
  show: Boolean,
  loading: Boolean,
})

// defineEmits replaces emits
const emit = defineEmits(['close', 'create'])

const text = ref('')
const message = useMessage()

const handleSubmit = () => {
  const trimmed = text.value.trim()
  if (!trimmed) {
    message.warning('Todo cannot be empty')
    return
  }
  emit('create', trimmed)
  text.value = ''
}

const handleClose = () => {
  emit('close')
}
</script>

<template>
  <n-modal
    :show="props.show"
    @update:show="handleClose"
    preset="card"
    title="Create New Todo"
    style="width: 600px"
    @on-after-leave="text = ''"
  >
    <n-input
      placeholder="What do you want to do?"
      v-model:value="text"
      @keyup.enter="handleSubmit"
      autofocus
    />
    <template #footer>
      <n-button @click="handleClose" style="margin-right: 12px;">
        Cancel
      </n-button>
      <n-button
        type="primary"
        @click="handleSubmit"
        :loading="props.loading"
      > Create
      </n-button>
    </template>
  </n-modal>
</template>
