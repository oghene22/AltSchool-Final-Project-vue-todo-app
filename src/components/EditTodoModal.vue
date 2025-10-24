<script setup>
import { ref, watch } from 'vue'
import { NModal, NButton, NInput, NCheckbox, NSpace } from 'naive-ui'

const props = defineProps({
  show: Boolean,
  todo: Object,
  loading: Boolean,
})
const emit = defineEmits(['close', 'save'])

// Local state for the form
const editedText = ref('')
const completed = ref(false)

// watch effect to update form when 'todo' prop changes
watch(
  () => props.todo,
  (newTodo) => {
    if (newTodo) {
      editedText.value = newTodo.text
      completed.value = newTodo.completed
    }
  },
)

const handleClose = () => {
  emit('close')
}

const handleSubmit = () => {
  if (!props.todo) return

  // Create the updated todo object
  const updatedTodo = {
    ...props.todo,
    text: editedText.value, 
    completed: completed.value,
  }

  // Emit the new object back to HomeView
  emit('save', updatedTodo)
}
</script>

<template>
  <n-modal
    :show="props.show"
    @update:show="handleClose"
    preset="card"
    title="Edit Todo"
    style="width: 600px"
  >
    <n-space vertical>
      <n-input v-model:value="editedText" placeholder="Edit todo..." />
      <n-checkbox v-model:checked="completed"> Mark as completed </n-checkbox>
    </n-space>
    <template #footer>
      <n-button @click="handleClose" style="margin-right: 12px"> Cancel </n-button>
      <n-button type="primary" @click="handleSubmit" :loading="props.loading"> Save </n-button>
    </template>
  </n-modal>
</template>
