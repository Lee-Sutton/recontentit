<script setup lang="ts">
  import { Head } from '@inertiajs/vue3'
  import Button from 'primevue/button'
  import Card from 'primevue/card'
  import AppLayout from '@/components/AppLayout.vue'

  const navigateToDashboard = () => {
    console.log('Navigate to dashboard')
    // This would integrate with your router
  }
</script>

<template>
  <Head title="Homepage" />
  
  <AppLayout 
    page-title="Welcome"
  >
    <!-- Welcome Content -->
    <div class="space-y-8">
      <!-- Hero Section -->
      <Card class="text-center">
        <template #content>
          <div class="py-8">
            <svg class="w-20 h-20 fill-primary mx-auto mb-6" viewBox="0 0 33 33">
              <path
                fill-rule="evenodd"
                d="M0 16.333c0 13.173 3.16 16.333 16.333 16.333 13.173 0 16.333-3.16 16.333-16.333C32.666 3.16 29.506 0 16.333 0 3.16 0 0 3.16 0 16.333Zm6.586 3.393L11.71 8.083c.865-1.962 2.528-3.027 4.624-3.027 2.096 0 3.759 1.065 4.624 3.027l5.123 11.643c.233.566.432 1.297.432 1.93 0 2.893-2.029 4.923-4.923 4.923-.986 0-1.769-.252-2.561-.506-.812-.261-1.634-.526-2.695-.526-1.048 0-1.89.267-2.718.529-.801.253-1.59.503-2.538.503-2.894 0-4.923-2.03-4.923-4.924 0-.632.2-1.363.432-1.929Zm9.747-9.613-5.056 11.443c1.497-.699 3.227-1.032 5.056-1.032 1.763 0 3.56.333 4.99 1.032l-4.99-11.444Z"
                clip-rule="evenodd"
              />
            </svg>
            
            <h1 class="text-4xl font-bold text-surface-900 dark:text-surface-0 mb-4">
              Welcome to ReContentIt
            </h1>
            
            <p class="text-lg text-surface-600 dark:text-surface-300 mb-8 max-w-2xl mx-auto">
              Your modern content management system built with AdonisJS, Inertia.js, Vue 3, and PrimeVue. 
              Experience the power of modern web development with a beautiful, responsive interface.
            </p>
            
            <div class="flex gap-4 justify-center">
              <Button 
                label="Get Started" 
                icon="pi pi-arrow-right"
                size="large"
                @click="navigateToDashboard"
              />
              <Button 
                label="View Dashboard" 
                icon="pi pi-chart-line"
                severity="secondary"
                size="large"
                outlined
                @click="navigateToDashboard"
              />
            </div>
          </div>
        </template>
      </Card>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <template #content>
            <div class="text-center p-6">
              <div class="bg-blue-100 dark:bg-blue-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="pi pi-shield text-blue-500 text-2xl"></i>
              </div>
              <h3 class="text-xl font-semibold text-surface-900 dark:text-surface-0 mb-2">Secure</h3>
              <p class="text-surface-600 dark:text-surface-300">
                Built with security best practices and modern authentication systems.
              </p>
            </div>
          </template>
        </Card>

        <Card>
          <template #content>
            <div class="text-center p-6">
              <div class="bg-green-100 dark:bg-green-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="pi pi-bolt text-green-500 text-2xl"></i>
              </div>
              <h3 class="text-xl font-semibold text-surface-900 dark:text-surface-0 mb-2">Fast</h3>
              <p class="text-surface-600 dark:text-surface-300">
                Optimized for performance with modern build tools and caching strategies.
              </p>
            </div>
          </template>
        </Card>

        <Card>
          <template #content>
            <div class="text-center p-6">
              <div class="bg-purple-100 dark:bg-purple-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="pi pi-mobile text-purple-500 text-2xl"></i>
              </div>
              <h3 class="text-xl font-semibold text-surface-900 dark:text-surface-0 mb-2">Responsive</h3>
              <p class="text-surface-600 dark:text-surface-300">
                Beautiful UI that works perfectly on desktop, tablet, and mobile devices.
              </p>
            </div>
          </template>
        </Card>
      </div>

      <!-- Technology Stack -->
      <Card>
        <template #title>
          <div class="text-center">
            <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0">Built with Modern Technologies</h2>
          </div>
        </template>
        <template #content>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div class="flex flex-col items-center">
              <div class="bg-red-100 dark:bg-red-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-9-5z" fill="#DC2626"/>
                </svg>
              </div>
              <span class="font-medium text-surface-900 dark:text-surface-0">AdonisJS</span>
            </div>
            
            <div class="flex flex-col items-center">
              <div class="bg-green-100 dark:bg-green-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#10B981"/>
                </svg>
              </div>
              <span class="font-medium text-surface-900 dark:text-surface-0">Vue 3</span>
            </div>
            
            <div class="flex flex-col items-center">
              <div class="bg-purple-100 dark:bg-purple-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#8B5CF6" stroke-width="2" fill="none"/>
                </svg>
              </div>
              <span class="font-medium text-surface-900 dark:text-surface-0">Inertia.js</span>
            </div>
            
            <div class="flex flex-col items-center">
              <div class="bg-blue-100 dark:bg-blue-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#3B82F6"/>
                </svg>
              </div>
              <span class="font-medium text-surface-900 dark:text-surface-0">PrimeVue</span>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </AppLayout>
</template>

<style scoped>
/* Custom styles for the home page */
.space-y-8 > * + * {
  margin-top: 2rem;
}
</style>