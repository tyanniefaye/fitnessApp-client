<template>
  <div id="home" class="container py-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="text-success fw-bold">My Workout Tracker - Vue</h2>
      <button class="btn btn-outline-danger btn-sm rounded-pill px-3 " @click="logout">Logout</button>
    </div>
    <RouterLink to="/addWorkout" class="btn btn-success d-block py-2 fs-4">Add New Workout </RouterLink>
    <hr>

    <!-- Loading State -->
    <div v-if="isLoading"  class="text-center my-5 py-5">
      <div class="spinner-border text-warning" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!workouts.length && !isLoading">
      <h5 class="text-center">No Workout.</h5>
    </div>

    
    <div v-if="!isLoading">
      <div class="card p-4 mb-2" v-for="workout in workouts" :key="workout._id">
        <WorkoutCard :workout="workout"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { useUserStore } from '../stores/user'
import { RouterLink, useRouter } from 'vue-router'
import WorkoutCard from '@/components/WorkoutCard.vue'
import AddWorkoutForm from '@/components/AddWorkoutForm.vue'

const user = useUserStore()
const router = useRouter()

const workouts = ref([])
const isLoading = ref(false)

const fetchWorkouts = async () => {
  isLoading.value = true
  // We'll stick with this path, assuming your backend is listening here.
  const res = await api.get('/workouts/getMyWorkouts') 
  workouts.value = res.data
  isLoading.value = false
}

// ...
onMounted(() => {
  if (!user.token) {
    router.push('/login')
  } else {
    fetchWorkouts() // Call the renamed function
  }
})
</script>


<style scoped>
  #home{
    max-width: 600px;
  }

</style>