<template>
  <div class="h-screen flex bg-gray-50 dark:bg-gray-950">
    <!-- Mobile Sidebar Drawer -->
    <Drawer v-model:visible="sidebarVisible" position="left" class="lg:hidden">
      <template #container>
        <AppSidebar />
      </template>
    </Drawer>

    <!-- Desktop Sidebar -->
    <div class="hidden lg:flex shrink-0">
      <AppSidebar />
    </div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Minimal Top Bar -->
      <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-3">
        <div class="flex items-center justify-between">
          <!-- Mobile Menu Button -->
          <Button 
            v-if="!sidebarVisible"
            icon="pi pi-bars" 
            text
            severity="secondary"
            size="small"
            class="lg:hidden"
            @click="sidebarVisible = true"
          />

          <!-- Page Title -->
          <h1 class="text-lg font-semibold text-gray-900 dark:text-white lg:ml-0 ml-4">
            {{ pageTitle }}
          </h1>

          <!-- Header Actions -->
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
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 overflow-auto bg-white dark:bg-gray-900">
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