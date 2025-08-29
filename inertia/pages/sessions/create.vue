<script setup lang="ts">
import { ref } from 'vue'
import { Link, useForm } from '@inertiajs/vue3'
import AuthLayout from '@/layouts/auth.vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
import type { Errors } from '@/types/errors'
import GeneralError from '@/components/forms/GeneralError.vue'

defineOptions({ layout: AuthLayout })
defineProps<{ errors?: Errors | string[] }>()

const loading = ref(false)


// Use Inertia's useForm to properly handle form submission
const form = useForm({
  email: '',
  password: '',
})

const authSchema = z.object({
  email: z.string({ message: 'Email is required' }).email(),
  password: z
    .string({ message: 'Password is required' })
    .min(8, 'Password must be at least 8 characters'),
})

const resolver = zodResolver(authSchema)

const submit = (values: z.infer<typeof authSchema>) => {
  loading.value = true
  form.clearErrors()

  // Update form values from the AutoForm values
  form.email = values.email
  form.password = values.password

  // Using form.post will include the CSRF token automatically
  form.post('/login/', {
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
      <h1 class="text-3xl font-bold">Log in</h1>
      <p class="text-balance text-muted-foreground">Log in to your account</p>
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
          <InputText name="password" type="password" placeholder="password" fluid />
          <Message v-if="$form.password?.invalid" severity="error" size="small" variant="simple">{{
            $form.password.error?.message
          }}</Message>
        </div>

        <Button class="w-full mt-4" type="submit" severity="secondary" label="Submit" />
      </Form>
    </div>
    <div class="mt-4 text-center text-sm">
      Don't have an account yet?
      <Link href="/signup" class="underline"> Sign up </Link>
    </div>
  </div>
</template>
