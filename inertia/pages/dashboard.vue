<template>
  <Head title="Dashboard" />
  
  <AppLayout 
    page-title="Dashboard"
  >
    <!-- Dashboard Content -->
    <div class="space-y-6">
      <!-- Welcome Card -->
      <Card>
        <template #title>
          <div class="flex items-center gap-2">
            <i class="pi pi-chart-line text-primary text-2xl"></i>
            <span>Welcome Back, Amy!</span>
          </div>
        </template>
        <template #content>
          <p class="text-surface-600 dark:text-surface-300 leading-relaxed">
            Here's what's happening with your content management system today. You have 
            <strong>12 new posts</strong> to review and <strong>3 pending approvals</strong>.
          </p>
        </template>
      </Card>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Total Posts -->
        <Card>
          <template #content>
            <div class="flex items-center justify-between">
              <div>
                <div class="text-2xl font-bold text-surface-900 dark:text-surface-0">1,284</div>
                <div class="text-sm text-surface-600 dark:text-surface-300">Total Posts</div>
              </div>
              <div class="bg-blue-100 dark:bg-blue-900/20 p-3 rounded-full">
                <i class="pi pi-file text-blue-500 text-xl"></i>
              </div>
            </div>
          </template>
        </Card>

        <!-- Active Users -->
        <Card>
          <template #content>
            <div class="flex items-center justify-between">
              <div>
                <div class="text-2xl font-bold text-surface-900 dark:text-surface-0">847</div>
                <div class="text-sm text-surface-600 dark:text-surface-300">Active Users</div>
              </div>
              <div class="bg-green-100 dark:bg-green-900/20 p-3 rounded-full">
                <i class="pi pi-users text-green-500 text-xl"></i>
              </div>
            </div>
          </template>
        </Card>

        <!-- Page Views -->
        <Card>
          <template #content>
            <div class="flex items-center justify-between">
              <div>
                <div class="text-2xl font-bold text-surface-900 dark:text-surface-0">24.5K</div>
                <div class="text-sm text-surface-600 dark:text-surface-300">Page Views</div>
              </div>
              <div class="bg-purple-100 dark:bg-purple-900/20 p-3 rounded-full">
                <i class="pi pi-eye text-purple-500 text-xl"></i>
              </div>
            </div>
          </template>
        </Card>

        <!-- Conversion Rate -->
        <Card>
          <template #content>
            <div class="flex items-center justify-between">
              <div>
                <div class="text-2xl font-bold text-surface-900 dark:text-surface-0">3.2%</div>
                <div class="text-sm text-surface-600 dark:text-surface-300">Conversion Rate</div>
              </div>
              <div class="bg-orange-100 dark:bg-orange-900/20 p-3 rounded-full">
                <i class="pi pi-percentage text-orange-500 text-xl"></i>
              </div>
            </div>
          </template>
        </Card>
      </div>

      <!-- Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Recent Posts -->
        <Card>
          <template #title>Recent Posts</template>
          <template #content>
            <div class="space-y-4">
              <div v-for="post in recentPosts" :key="post.id" class="flex items-center justify-between p-3 border border-surface-200 dark:border-surface-700 rounded-lg">
                <div class="flex items-center gap-3">
                  <Avatar :label="post.author.charAt(0)" shape="circle" />
                  <div>
                    <div class="font-medium text-surface-900 dark:text-surface-0">{{ post.title }}</div>
                    <div class="text-sm text-surface-600 dark:text-surface-300">by {{ post.author }}</div>
                  </div>
                </div>
                <Tag :value="post.status" :severity="getStatusSeverity(post.status)" />
              </div>
            </div>
          </template>
        </Card>

        <!-- Quick Actions -->
        <Card>
          <template #title>Quick Actions</template>
          <template #content>
            <div class="grid grid-cols-2 gap-4">
              <Button 
                label="New Post" 
                icon="pi pi-plus" 
                class="p-4 h-auto flex-col"
                severity="success"
                @click="createNewPost"
              >
                <div class="mt-2 text-sm">Create a new blog post</div>
              </Button>
              <Button 
                label="Manage Users" 
                icon="pi pi-users" 
                class="p-4 h-auto flex-col"
                severity="info"
                @click="manageUsers"
              >
                <div class="mt-2 text-sm">Add or edit users</div>
              </Button>
              <Button 
                label="Analytics" 
                icon="pi pi-chart-bar" 
                class="p-4 h-auto flex-col"
                severity="warning"
                @click="viewAnalytics"
              >
                <div class="mt-2 text-sm">View detailed reports</div>
              </Button>
              <Button 
                label="Settings" 
                icon="pi pi-cog" 
                class="p-4 h-auto flex-col"
                severity="secondary"
                @click="openSettings"
              >
                <div class="mt-2 text-sm">Configure your site</div>
              </Button>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Head } from '@inertiajs/vue3'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'
import Tag from 'primevue/tag'
import AppLayout from '@/components/AppLayout.vue'

// Mock data
const recentPosts = ref([
  { id: 1, title: 'Getting Started with Vue 3', author: 'John Doe', status: 'Published' },
  { id: 2, title: 'Advanced TypeScript Patterns', author: 'Jane Smith', status: 'Draft' },
  { id: 3, title: 'Building Scalable APIs', author: 'Mike Johnson', status: 'Review' },
  { id: 4, title: 'Modern CSS Techniques', author: 'Sarah Wilson', status: 'Published' }
])

// Methods
const getStatusSeverity = (status: string) => {
  switch (status) {
    case 'Published': return 'success'
    case 'Draft': return 'info'
    case 'Review': return 'warning'
    default: return 'secondary'
  }
}

const createNewPost = () => {
  console.log('Create new post')
}

const manageUsers = () => {
  console.log('Manage users')
}

const viewAnalytics = () => {
  console.log('View analytics')
}

const openSettings = () => {
  console.log('Open settings')
}
</script>

<style scoped>
/* Custom button styling for quick actions */
.p-button.flex-col {
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.p-button.flex-col .p-button-icon {
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
}
</style>