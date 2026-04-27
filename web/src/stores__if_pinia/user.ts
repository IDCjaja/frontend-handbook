import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { User } from '@/types'

export const useUserStore = defineStore('user', () => {
  const user = ref<User>(null)
  const fullName = computed(() => `${user?.name}${user?.subName}`)
  function resetUser(newValue) {
    user.value = newValue
  }

  return { user, fullName, resetUser }
})
