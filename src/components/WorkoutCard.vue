<template>
    <div class="d-flex justify-content-between align-items-center p-3 border-bottom">

        <div>
            <!-- Workout Name -->
            <h4 class="fw-bolder text-primary-dark mb-1">{{ workout.name }}</h4>
            
            <!-- Duration and Date Added -->
            <h6 class="text-muted mb-2 small">
                <i class="bi bi-clock me-1"></i> {{ workout.duration }} min
                <span class="mx-2 text-secondary">|</span>
                <i class="bi bi-calendar-date me-1"></i> {{ workout.dateAdded }}
            </h6>
            
            <!-- Status Badge -->
            <span :class="badgeColor(workout.status)" class="fw-semibold text-uppercase">{{ workout.status }}</span>
            
            <!-- Notes -->
            <p class="mt-3 mb-0 small text-truncate" style="max-width: 300px;">
                <span class="fw-semibold text-dark">Notes:</span> {{ workout.notes || 'No notes provided.' }}
            </p>
        </div>
        
        <!-- Edit Button -->
        <RouterLink :to="`/editWorkout/${workout._id}`" class="btn btn-sm btn-outline-primary fw-semibold">
            <i class="bi bi-pencil-square me-1"></i> Edit
        </RouterLink> 
        
    </div>
</template>

<script setup>
import { defineProps } from 'vue';
import { RouterLink } from 'vue-router';


defineProps({
    workout: Object
})

const badgeColor = (status) => {
    switch (status) {
        case 'Completed':
            return 'badge bg-success'; 
        case 'InProgress':
            return 'badge bg-warning text-dark'; 
        case 'Planned':
            return 'badge bg-info'; 
        case 'Skipped':
            return 'badge bg-danger';
        default:
            return 'badge bg-secondary'; 
    }
}
</script>