<template>
  <div class="h-full bg-white dark:bg-gray-900 flex flex-col" style="width: 280px;">
    <!-- Header -->
    <div class="p-6 pb-8">
      <!-- Logo -->
      <div class="flex items-center gap-3 mb-8">
        <div class="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
          <span class="text-white dark:text-black font-bold text-sm">R</span>
        </div>
        <span class="text-lg font-semibold text-gray-900 dark:text-white">ReContentIt</span>
      </div>

      <!-- Search -->
      <div class="relative">
        <i class="pi pi-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
        <InputText
          v-model="searchQuery"
          placeholder="Search"
          class="w-full pl-10 py-2 text-sm bg-gray-50 dark:bg-gray-800 border-0 rounded-lg"
          style="background: #f8f9fa !important;"
        />
      </div>
    </div>

    <!-- Navigation Menu -->
    <div class="flex-1 overflow-y-auto px-3">
      <!-- Primary Navigation -->
      <nav class="space-y-1">
        <!-- Home Section -->
        <div class="mb-6">
          <button
            v-for="item in primaryMenuItems"
            :key="item.key"
            class="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200"
            :class="[
              item.key === activeItem ?
                'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white' :
                'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
            ]"
            @click="setActiveItem(item.key)"
          >
            <div class="flex items-center gap-3">
              <i :class="[item.icon, 'text-base']"></i>
              <span>{{ item.label }}</span>
            </div>
            <Badge v-if="item.badge" :value="item.badge" severity="secondary" class="text-xs" />
            <i v-if="item.hasSubmenu" class="pi pi-chevron-down text-xs"></i>
          </button>
        </div>

        <!-- Your Networks Section -->
        <div>
          <div class="px-3 mb-3">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Your Networks</h3>
              <i class="pi pi-chevron-down text-xs text-gray-400"></i>
            </div>
          </div>

          <div class="space-y-1">
            <button
              v-for="network in networkItems"
              :key="network.key"
              class="w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors duration-200 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
              @click="setActiveItem(network.key)"
            >
              <div class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" :style="{ backgroundColor: network.color }">
                {{ network.initial }}
              </div>
              <span>{{ network.label }}</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Badge from 'primevue/badge'

// State
const searchQuery = ref('')
const activeItem = ref('dashboard')

// Menu data
const primaryMenuItems = ref([
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'pi pi-home',
  },
  {
    key: 'bookmarks',
    label: 'Bookmarks',
    icon: 'pi pi-bookmark',
    badge: '1'
  },
  {
    key: 'team',
    label: 'Team',
    icon: 'pi pi-users',
  },
  {
    key: 'messages',
    label: 'Messages',
    icon: 'pi pi-comments',
    badge: '2'
  },
  {
    key: 'calendar',
    label: 'Calendar',
    icon: 'pi pi-calendar',
  }
])

const networkItems = ref([
  {
    key: 'frontend',
    label: 'Front-End Developers',
    initial: '✱',
    color: '#8B5CF6'
  },
  {
    key: 'backend',
    label: 'Back-End Developers',
    initial: '🔧',
    color: '#F59E0B'
  },
  {
    key: 'uiux',
    label: 'UI/UX Designers',
    initial: '◉',
    color: '#10B981'
  }
])

// Methods
const setActiveItem = (key: string) => {
  activeItem.value = key
  console.log('Navigate to:', key)
}
</script>

<style scoped>
/* Custom styles for the modern sidebar */
.space-y-1 > * + * {
  margin-top: 0.25rem;
}

/* Custom input styling */
.p-inputtext {
  background: #f8f9fa !important;
  border: none !important;
  box-shadow: none !important;
  color: #374151;
  font-size: 0.875rem;
  padding: 0.5rem 0.75rem 0.5rem 2.5rem !important;
}

.dark .p-inputtext {
  background: #1f2937 !important;
  color: #d1d5db;
}

.p-inputtext:focus {
  background: #f8f9fa !important;
  box-shadow: none !important;
  border: none !important;
}

.dark .p-inputtext:focus {
  background: #1f2937 !important;
}

/* Badge styling */
.p-badge {
  background: #6b7280 !important;
  color: white !important;
  font-size: 0.75rem !important;
  padding: 0.125rem 0.375rem !important;
  border-radius: 0.375rem !important;
  min-width: auto !important;
  height: auto !important;
  line-height: 1.2 !important;
}

/* Button hover effects */
button:focus {
  outline: none;
}

/* Smooth transitions */
* {
  transition: all 0.2s ease;
}
</style>
