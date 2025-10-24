<script setup>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'
import {
  NLayout,
  NSpace,
  NH1,
  NGrid,
  NGi,
  NButton,
  NFlex,
  NInput,
  NSelect,
  NFloatButton,
  NIcon,
  NEmpty,
  NSpin,
  useMessage,
} from 'naive-ui'
import { Add } from '@vicons/ionicons5'
import TodoCard from '../components/TodoCard.vue'
import CreateTodoModal from '../components/CreateTodoModal.vue'
import EditTodoModal from '../components/EditTodoModal.vue'

// --- ROUTER & MESSAGES ---
const router = useRouter()
const message = useMessage()

// --- LOCAL STATE ---
const todos = ref([])
const searchTerm = ref('')
const filterStatus = ref('all')
const isCreateModalVisible = ref(false)
const isEditModalVisible = ref(false)
const currentTodoToEdit = ref(null)
const loading = ref(false)
const user = ref(null)

// --- COMPUTED PROPERTIES ---
const visibleTodos = computed(() => {
  return todos.value
    .filter((todo) =>
      todo.text.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
    .filter((todo) => {
      if (filterStatus.value === 'completed') return todo.completed
      if (filterStatus.value === 'incomplete') return !todo.completed
      return true
    })
})

const filterOptions = [
  { label: 'All', value: 'all' },
  { label: 'Completed', value: 'completed' },
  { label: 'Incomplete', value: 'incomplete' },
]

// --- FUNCTION TO FETCH TODOS ---
async function fetchTodos() {
  if (!user.value) return
  try {
    loading.value = true
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', user.value.id)
      .order('created_at', { ascending: false })

    if (error) throw error
    todos.value = data
  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
  }
}

// --- RUN FETCH ON PAGE LOAD ---
onMounted(async () => {
  const { data } = await supabase.auth.getSession()
  user.value = data.session?.user
  fetchTodos()
})

// --- UPDATED HANDLER FUNCTIONS ---
async function handleCreateTodo(text) {
  if (!user.value) return
  try {
    loading.value = true
    const { data, error } = await supabase
      .from('todos')
      .insert({
        text: text,
        completed: false,
        user_id: user.value.id,
      })
      .select()
      .single()

    if (error) throw error
    todos.value.unshift(data)
    isCreateModalVisible.value = false
  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
  }
}

async function handleDeleteTodo(todoId) {
  try {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', todoId)

    if (error) throw error
    todos.value = todos.value.filter((todo) => todo.id !== todoId)
  } catch (error) {
    message.error(error.message)
  }
}

async function handleToggleComplete(todoId) {
  try {
    const todo = todos.value.find((todo) => todo.id === todoId)
    if (!todo) return

    const newStatus = !todo.completed

    const { data, error } = await supabase
      .from('todos')
      .update({ completed: newStatus })
      .eq('id', todoId)
      .select()
      .single()

    if (error) throw error
    todo.completed = data.completed
  } catch (error) {
    message.error(error.message)
  }
}

function triggerEdit(todo) {
  currentTodoToEdit.value = todo
  isEditModalVisible.value = true
}

async function handleSaveTodo(updatedTodo) {
  try {
    loading.value = true
    const { data, error } = await supabase
      .from('todos')
      .update({
        text: updatedTodo.text,
        completed: updatedTodo.completed,
      })
      .eq('id', updatedTodo.id)
      .select()
      .single()

    if (error) throw error
    const index = todos.value.findIndex((todo) => todo.id === data.id)
    if (index !== -1) {
      todos.value[index] = data
    }
    isEditModalVisible.value = false
  } catch (error) {
    message.error(error.message)
  } finally {
    loading.value = false
  }
}

async function handleLogout() {
  await supabase.auth.signOut()
  router.push('/auth')
}
</script>

<template>
  <n-layout style="padding: 20px; max-width: 1200px; margin: auto;">
    <n-space vertical :size="24">
      <n-flex justify="space-between" align="center">
        <n-h1 style="margin: 0;">Todo App</n-h1>
        <n-button type="error" @click="handleLogout">
          Log Out
        </n-button>
      </n-flex>

      <n-flex :wrap="true" :size="[12, 12]">
        <n-input
          placeholder="Search todos..."
          v-model:value="searchTerm"
          clearable
          style="min-width: 300px;"
        />
        <n-select
          v-model:value="filterStatus"
          :options="filterOptions"
          style="min-width: 200px;"
        />
      </n-flex>

      <n-flex v-if="loading && !isCreateModalVisible && !isEditModalVisible" justify="center" style="padding: 40px 0;">
        <n-spin size="large" />
      </n-flex>

      <n-empty
        v-else-if="visibleTodos.length === 0"
        description="No todos found."
      >
        <template #extra>
          <n-button v-if="filterStatus !== 'all'" @click="filterStatus = 'all'">
            Clear Filters
          </n-button>
          <n-button v-else type="primary" @click="isCreateModalVisible = true">
            Create One
          </n-button>
        </template>
      </n-empty>

      <n-grid vV-else cols="1 s:2 m:3" responsive="screen" :x-gap="12" :y-gap="12">
        <n-gi v-for="todo in visibleTodos" :key="todo.id">
          <TodoCard
            :todo="todo"
            @delete="handleDeleteTodo"
            @edit="triggerEdit"
            @toggle="handleToggleComplete"
          />
        </n-gi>
      </n-grid>

      <n-float-button @click="isCreateModalVisible = true">
        <n-icon :component="Add" />
      </n-float-button>

      <CreateTodoModal
        :show="isCreateModalVisible"
        :loading="loading"
        @close="isCreateModalVisible = false"
        @create="handleCreateTodo"
      />

      <EditTodoModal
        :show="isEditModalVisible"
        :loading="loading"
        :todo="currentTodoToEdit"
        @close="isEditModalVisible = false"
        @save="handleSaveTodo"
      />
    </n-space>
  </n-layout>
</template>
