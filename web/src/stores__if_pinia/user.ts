import { defineStore } from "pinia";
import { computed, ref } from "vue";

import type { User } from "@/types";

export const useUserStore = defineStore("user", () => {
  const user = ref<User | null>(null);
  const fullName = computed(() => `${user.value?.name}${user.value?.subName}`);

  function resetUser(newValue: User) {
    user.value = newValue;
  }

  return { user, fullName, resetUser };
});
