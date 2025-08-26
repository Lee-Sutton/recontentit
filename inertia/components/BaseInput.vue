<template>
  <div class="flex flex-col">
    <label v-if="label" :for="name" class="mb-1 font-medium text-sm text-gray-700">{{
      label
    }}</label>
    <input
      :id="name"
      :name="name"
      :type="type"
      :placeholder="placeholder"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :class="[
        'border rounded px-3 py-2 focus:outline-none focus:ring-2',
        fluid ? 'w-full' : '',
        error ? 'border-red-500 ring-red-200' : 'border-gray-300 focus:ring-blue-200',
      ]"
      autocomplete="off"
    />
    <span v-if="error" class="text-xs text-red-600 mt-1">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  type?: string
  placeholder?: string
  label?: string
  modelValue?: string
  error?: string
  fluid?: boolean
}>()

defineEmits(['update:modelValue'])
</script>
