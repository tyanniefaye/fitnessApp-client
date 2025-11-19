<template>
  <div id="add-workout" class="mx-auto my-5 px-2">
    <h1 class="text-center">Add New Workout</h1>

    <div class="d-flex justify-content-end">
      <RouterLink to="/" class="btn btn-sm btn-dark mb-3">Go back</RouterLink>
    </div>

    <AddWorkoutForm />
  </div>
</template>

<script setup>
import AddWorkoutForm from '@/components/AddWorkoutForm.vue'
import { useUserStore } from '@/stores/user'
import { onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const user = useUserStore()
const router = useRouter()

onMounted(() => {
  // Redirect if not logged in
  if (!user.token) {
    router.push('/login')
  }
})
</script>

<style scoped>
#add-workout {
  max-width: 600px;
}
</style>
