<template>
    <form @submit.prevent="updateWorkout" class="p-4 rounded shadow-lg d-flex flex-column gap-3">
        <label class="d-grid gap-1">
            <span class="fw-semibold text-primary-dark">Workout Name:</span>
            <input 
                v-model="name" 
                class="form-control" 
                :placeholder="isLoading ? 'Loading...' : 'e.g., Upper Body Strength, Run, Yoga Session'"
                required 
                :disabled="isLoading"
            />
        </label>

        <label class="d-grid gap-1">
            <span class="fw-semibold text-primary-dark">Duration (Minutes):</span>
            <input 
                v-model="duration" 
                type="number"
                min="1"
                class="form-control" 
                :placeholder="isLoading ? 'Loading...' : 'Enter duration in minutes...'"
                required 
                :disabled="isLoading"
            />
        </label>

        <label class="d-grid gap-1">
            <span class="fw-semibold text-primary-dark">Date Completed:</span>
            <input 
                v-model="dateAdded" 
                type="date"
                class="form-control" 
                required 
                :disabled="isLoading"
            />
        </label>

        <label class="d-grid gap-1">
            <span class="fw-semibold text-primary-dark">Completion Status:</span>
            <select v-model="status" class="form-select" required :disabled="isLoading">
                <option value="" disabled hidden>Select Status</option>
                <option value="Completed">Completed</option>
                <option value="Planned">Planned</option>
                <option value="InProgress">In Progress</option>
                <option value="Skipped">Skipped</option>
            </select>
        </label>

        <div class="d-flex gap-2 mt-2">
            <button type="submit" class="btn btn-primary fw-bold flex-grow-1" :disabled="isLoading || !isFormValid">
                {{ isLoading ? "Updating..." : "Save Changes" }}
            </button>

            <button type="button" class="btn btn-danger fw-bold" :disabled="isLoading" @click="deleteWorkout">
                {{ isLoading ? "Deleting..." : "Remove Workout" }}
            </button>
        </div>
    </form>
</template>