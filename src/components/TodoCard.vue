<script setup>
import { NCard, NText, NCheckbox, NButton, NFlex, NIcon } from 'naive-ui'
import { TrashBinOutline, CreateOutline } from '@vicons/ionicons5'

// Define props
const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

// Define the events this component can send to its parent
const emit = defineEmits(['delete', 'edit', 'toggle'])

// Local functions to emit events with the todo's ID or object
const onDelete = () => {
  emit('delete', props.todo.id)
}

const onEdit = () => {
  emit('edit', props.todo) 
}

const onToggle = () => {
  emit('toggle', props.todo.id)
}
</script>

<template>
  <n-card
    :class="{ 'todo-completed': todo.completed }"
    hoverable
  >
    <n-flex justify="space-between" align="center">
      <n-checkbox
        :checked="todo.completed"
        @update:checked="onToggle"
        size="large"
      >
        <n-text
          :delete="todo.completed"
          :type="todo.completed ? 'tertiary' : 'default'"
          style="font-size: 16px;"
        >
          {{ todo.text }} </n-text>
      </n-checkbox>

      <n-flex :size="[8, 8]">
        <n-button quaternary circle type="primary" @click="onEdit">
          <template #icon>
            <n-icon :component="CreateOutline" />
          </template>
        </n-button>
        <n-button quaternary circle type="error" @click="onDelete">
          <template #icon>
            <n-icon :component="TrashBinOutline" />
          </template>
        </n-button>
      </n-flex>
    </n-flex>
  </n-card>
</template>

<style scoped>
/* Add a visual style for completed todos */
.todo-completed {
  background: #fafafa;
}
</style>
