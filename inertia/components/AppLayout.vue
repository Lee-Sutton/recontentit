<template>
  <div class="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
    <!-- Top Header Bar -->
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between w-full z-10">
      <!-- Left section with burger menu and logo -->
      <div class="flex items-center gap-4">
        <!-- Burger Menu -->
        <Button 
          icon="pi pi-bars" 
          text
          severity="secondary"
          size="small"
          @click="toggleSidebar"
        />
        
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
            <span class="text-white dark:text-black font-bold text-sm">R</span>
          </div>
          <span class="text-lg font-semibold text-gray-900 dark:text-white">ReContentIt</span>
        </div>
      </div>
      
      <!-- Right section with actions -->
      <div class="flex items-center gap-3">
        <!-- Notifications -->
        <Button 
          icon="pi pi-bell" 
          text 
          severity="secondary"
          size="small"
          @click="showNotifications"
        />

        <!-- User Avatar -->
        <Avatar 
          image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" 
          shape="circle" 
          size="normal"
          class="cursor-pointer"
          @click="toggleUserMenu"
        />

        <Menu 
          ref="userMenu" 
          id="user_menu" 
          :model="userMenuItems" 
          popup 
        />
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="flex-1 flex bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <!-- Collapsible Sidebar -->
      <div 
        :class="[
          'bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out shrink-0 overflow-hidden',
          sidebarCollapsed ? 'w-16' : 'w-64'
        ]"
      >
        <AppSidebar :collapsed="sidebarCollapsed" />
      </div>

      <!-- Main Content -->
      <main class="flex-1 overflow-auto bg-gray-50 dark:bg-gray-950">
        <div class="p-8">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Drawer from 'primevue/drawer'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import Menu from 'primevue/menu'
import AppSidebar from './AppSidebar.vue'

// Props
interface Props {
  pageTitle?: string
}

const props = withDefaults(defineProps<Props>(), {
  pageTitle: 'Dashboard'
})

// State
const sidebarVisible = ref(false)
const sidebarCollapsed = ref(false)
const userMenu = ref()

const userMenuItems = ref([
  {
    label: 'Profile',
    icon: 'pi pi-user',
    command: () => {
      console.log('Navigate to profile')
    }
  },
  {
    label: 'Settings',
    icon: 'pi pi-cog',
    command: () => {
      console.log('Navigate to settings')
    }
  },
  {
    separator: true
  },
  {
    label: 'Logout',
    icon: 'pi pi-sign-out',
    command: () => {
      console.log('Logout user')
    }
  }
])

// Methods
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

const toggleUserMenu = (event: Event) => {
  userMenu.value.toggle(event)
}

const showNotifications = () => {
  console.log('Show notifications')
}
</script>

<style scoped>
/* Custom styles for the layout */
@media (min-width: 1024px) {
  .p-drawer-mask {
    display: none;
  }
}

/* Custom badge positioning for notification button */
.p-button[aria-describedby] {
  position: relative;
}
</style>