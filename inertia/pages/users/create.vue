<script setup lang="ts">
import { ref } from 'vue'
import { Link, useForm } from '@inertiajs/vue3'
import AuthLayout from '@/layouts/auth.vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
import { FormSubmitEvent } from '@primevue/forms'
import GeneralError from '@/components/forms/GeneralError.vue'
import type { Errors } from '@/types/errors'

defineOptions({ layout: AuthLayout })
defineProps<{ errors?: Errors }>()

const loading = ref(false)

const authSchema = z.object({
  email: z.string({ message: 'Email is required' }).email(),
  password: z
    .string({ message: 'Password is required' })
    .min(8, 'Password must be at least 8 characters'),
})

const resolver = zodResolver(authSchema)

const submit = (event: FormSubmitEvent) => {
  if(!event.valid) return;

  loading.value = true

  const form = useForm(event.values)
  form.clearErrors()

  // Using form.post will include the CSRF token automatically
  form.post('/users/', {
    preserveScroll: true,
    onSuccess: () => {
      // Handle success
    },
    onError: () => {
      loading.value = false
    },
    onFinish: () => {
      loading.value = false
    },
  })
}
</script>

<template>
  <div>
    <div class="grid gap-2 text-center">
      <h1 class="text-3xl font-bold">Sign up</h1>
      <p class="text-balance text-muted-foreground">Create your account</p>
    </div>

    <!-- General Error Display -->
    <GeneralError :errors="errors"/>

    <div class="gap-4">
      <Form v-slot="$form" :resolver @submit="submit" class="gap-4 w-full">
        <div class="flex flex-col mt-4">
          <InputText name="email" type="text" placeholder="Email" fluid />
          <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{
            $form.email.error?.message
          }}</Message>
        </div>

        <div class="flex flex-col mt-4">
          <InputText name="password" type="password" placeholder="Password" fluid />
          <Message v-if="$form.password?.invalid" severity="error" size="small" variant="simple">{{
            $form.password.error?.message
          }}</Message>
        </div>

        <Button class="w-full mt-4" type="submit" severity="secondary" label="Sign up" />
      </Form>
    </div>
    <div class="mt-4 text-center text-sm">
      Already have an account?
      <Link href="/login" class="underline"> Log in </Link>
    </div>
  </div>
</template>
