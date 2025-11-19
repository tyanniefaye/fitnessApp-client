<template>
  <form @submit.prevent="addWorkout" class="p-4 rounded shadow-lg d-flex flex-column gap-3">
    <label class="d-grid gap-1">
      <span class="fw-semibold text-primary-dark">Workout Name:</span>
      <input
        v-model="name"
        class="form-control"
        placeholder="e.g., Upper Body Strength, Cardio Day..."
        required
      />
    </label>

    <label class="d-grid gap-1">
      <span class="fw-semibold text-primary-dark">Duration (Minutes):</span>
      <input
        v-model="duration"
        type="number"
        min="1"
        class="form-control"
        placeholder="Enter duration in minutes..."
        required
      />
    </label>

    <label class="d-grid gap-1">
      <span class="fw-semibold text-primary-dark">Date Completed/Planned:</span>
      <input
        v-model="dateAdded"
        type="date"
        class="form-control"
        required
      />
    </label>

    <label class="d-grid gap-1">
      <span class="fw-semibold text-primary-dark">Status:</span>
      <select v-model="status" class="form-select" required>
        <option value="" selected disabled hidden>Choose status</option>
        <option value="Completed">Completed</option>
        <option value="Planned">Planned</option>
        <option value="InProgress">In Progress</option>
        <option value="Skipped">Skipped</option>
      </select>
    </label>

    <button 
      class="btn w-100 fw-bold mt-2" 
      :class="isFormValid ? 'btn-primary' : 'btn-secondary'" 
      :disabled="isLoading || !isFormValid"
    >
      {{ isLoading ? "Saving..." : "Log Workout" }}
    </button>
  </form>
</template>

<script setup>
import { ref, watch, defineEmits } from "vue";
import api from "../api";
import { Notyf } from "notyf";
import { useRouter } from 'vue-router';

const emit = defineEmits(["workout-added"]);
const notyf = new Notyf({ duration: 3000 });
const router = useRouter();

// Form states
const name = ref("");
const duration = ref(null);
const dateAdded = ref(new Date().toISOString().split('T')[0]);
const status = ref("");
// const notes = ref(""); // REMOVED

const isFormValid = ref(false);
const isLoading = ref(false);

// Form validation
watch(
  [name, duration, dateAdded, status], // REMOVED 'notes' from the dependencies
  ([newName, newDuration, newDateAdded, newStatus]) => {
    isFormValid.value =
      newName.trim() !== "" &&
      (newDuration !== null && newDuration > 0) &&
      newDateAdded.trim() !== "" &&
      newStatus !== "";
      // REMOVED 'newNotes.trim() !== ""' from the validation logic
  },
  { immediate: true }
);

const addWorkout = async () => {
    try {
        isLoading.value = true;

        await api.post("/workouts/addWorkout", { 
            name: name.value,
            duration: parseInt(duration.value), 
            dateAdded: dateAdded.value,
            status: status.value,
            // notes field removed
        });

        notyf.success("Workout log saved successfully!");

        

        // 1. Tell the parent component (Home.vue) to refresh its workout list.
        emit('workout-added'); 
        
        // 2. NEW CODE: Navigate the user back to the workout list route.
        // Assuming your main workout data list is at the root path '/'.
        router.push('/'); 

    } catch (error) {
        console.error("Failed to log workout:", error);
        notyf.error(error.response?.data?.message || "Failed to log workout."); 
    } finally {
        isLoading.value = false;
    }
};
</script>