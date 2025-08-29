<script setup lang="ts">
import type { Errors } from '@/types/errors';
import {computed} from 'vue';

const props = defineProps<{errors?: Errors}>()

// Computed property to handle general authentication errors
const generalError = computed(() => {
  if (!props.errors) return null

  let errorMessages: string[] = []

  // Handle array type: use items directly
  if (Array.isArray(props.errors)) {
    errorMessages = props.errors
  }
  // Handle object type: extract values only
  else if (typeof props.errors === 'object') {
    errorMessages = Object.values(props.errors)
  }

  if (errorMessages.length === 0) return null

  // Return formatted as bullet points for multiple errors, or single message
  if (errorMessages.length === 1) {
    return errorMessages[0]
  } else {
    return errorMessages.map((error) => `• ${error}`).join('\n')
  }
})

</script>

<template>
    <!-- General Error Display -->
    <div v-if="generalError" class="mt-6">
      <Message
        severity="error"
        size="small"
        variant="outlined"
        class="w-full"
        style="white-space: pre-line"
      >
        {{ generalError }}
      </Message>
    </div>
</template>
