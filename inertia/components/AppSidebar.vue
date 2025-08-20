<template>
  <div class="h-full flex flex-col">
    <!-- Navigation Menu -->
    <div class="flex-1 overflow-y-auto px-3 pt-8">
      <!-- Primary Navigation -->
      <nav class="space-y-1">
        <!-- Home Section -->
        <div class="mb-6">
          <button
            v-for="item in primaryMenuItems"
            :key="item.key"
            class="w-full flex items-center rounded-lg transition-all duration-200 sidebar-item"
            :class="[
              collapsed ? 'justify-center px-3 py-3' : 'justify-between px-3 py-2.5',
              item.key === activeItem ?
                'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white' :
                'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white hover:shadow-sm'
            ]"
            @click="setActiveItem(item.key)"
            :title="collapsed ? item.label : ''"
          >
            <div :class="['flex items-center', collapsed ? '' : 'gap-3']">
              <i :class="[item.icon, 'text-base']"></i>
              <span v-if="!collapsed" class="text-sm font-medium">{{ item.label }}</span>
            </div>
            <div v-if="!collapsed" class="flex items-center gap-2">
              <Badge v-if="item.badge" :value="item.badge" severity="secondary" class="text-xs" />
              <i v-if="item.hasSubmenu" class="pi pi-chevron-down text-xs"></i>
            </div>
          </button>
        </div>

        <!-- Starred Section (only show when expanded) -->
        <div v-if="!collapsed">
          <div class="px-3 mb-3">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Starred</h3>
              <i class="pi pi-chevron-down text-xs text-gray-400"></i>
            </div>
          </div>

          <div class="space-y-1 mb-6">
            <button
              v-for="starred in starredItems"
              :key="starred.key"
              class="w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all duration-200 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white hover:shadow-sm sidebar-item"
              @click="setActiveItem(starred.key)"
            >
              <span class="text-sm">{{ starred.icon }}</span>
              <span>{{ starred.label }}</span>
            </button>
          </div>
        </div>

        <!-- Management Section (only show when expanded) -->
        <div v-if="!collapsed">
          <div class="px-3 mb-3">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Management</h3>
              <i class="pi pi-chevron-down text-xs text-gray-400"></i>
            </div>
          </div>

          <div class="space-y-1">
            <button
              v-for="mgmt in managementItems"
              :key="mgmt.key"
              class="w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all duration-200 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white hover:shadow-sm sidebar-item"
              @click="setActiveItem(mgmt.key)"
            >
              <span class="text-sm">{{ mgmt.icon }}</span>
              <span>{{ mgmt.label }}</span>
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

// Props
interface Props {
  collapsed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false
})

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

const starredItems = ref([
  {
    key: 'key-metrics',
    label: 'Key Metrics',
    icon: '🔥'
  },
  {
    key: 'priority-updates',
    label: 'Priority Updates',
    icon: '#'
  }
])

const managementItems = ref([
  {
    key: 'subscription-plans',
    label: 'Subscription Plans',
    icon: '⭐'
  },
  {
    key: 'goal-tracking',
    label: 'Goal Tracking',
    icon: '🎯'
  },
  {
    key: 'celebrations',
    label: 'Celebrations',
    icon: '🎉'
  },
  {
    key: 'integrations',
    label: 'Integrations',
    icon: '#'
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

/* Sidebar item hover effects with subtle outline */
.sidebar-item:hover {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.05);
  transform: translateY(-1px);
}

.dark .sidebar-item:hover {
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
</style>
