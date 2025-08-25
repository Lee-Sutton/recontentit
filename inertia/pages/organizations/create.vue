<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from '@inertiajs/vue3'
import AuthLayout from '@/layouts/auth.vue'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { z } from 'zod'
import { FormSubmitEvent } from '@primevue/forms'

defineOptions({ layout: AuthLayout })
defineProps<{ errors?: string | string[] }>()

const loading = ref(false)

const orgSchema = z.object({
  name: z.string({ message: 'Name is required' }).min(1, 'Name is required'),
  street: z.string({ message: 'Street is required' }).min(1, 'Street is required'),
  city: z.string({ message: 'City is required' }).min(1, 'City is required'),
  region: z.string({ message: 'Region is required' }).min(1, 'Region is required'),
  country: z.string({ message: 'Country is required' }).min(1, 'Country is required'),
  postalCode: z.string({ message: 'Postal Code is required' }).min(1, 'Postal Code is required'),
})

const resolver = zodResolver(orgSchema)

const submit = (event: FormSubmitEvent) => {
  loading.value = true
  console.log(event.values)
  const form = useForm(event.values)

  console.log(form)

  form.clearErrors()

  // Using form.post will include the CSRF token automatically
  form.post('/organizations', {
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
      <h1 class="text-3xl font-bold">Create Organization</h1>
      <p class="text-balance text-muted-foreground">
          Looking good, let's set up your organization.
        </p>

    </div>
    <div class="gap-4">
      <Form v-slot="$form"  :resolver @submit="submit" class="gap-4 w-full">
        <div class="flex flex-col mt-4">
          <InputText name="name" type="text" placeholder="Organization Name" fluid />
          <Message v-if="$form.name?.invalid" severity="error" size="small" variant="simple">{{
            $form.name.error?.message
          }}</Message>
        </div>
        <div class="flex flex-col mt-4">
          <InputText name="street" type="text" placeholder="Street Address" fluid />
          <Message v-if="$form.street?.invalid" severity="error" size="small" variant="simple">{{
            $form.street.error?.message
          }}</Message>
        </div>
        <div class="flex flex-col mt-4">
          <InputText name="city" type="text" placeholder="City" fluid />
          <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{
            $form.city.error?.message
          }}</Message>
        </div>
        <div class="flex flex-col mt-4">
          <InputText name="region" type="text" placeholder="Region/State" fluid />
          <Message v-if="$form.region?.invalid" severity="error" size="small" variant="simple">{{
            $form.region.error?.message
          }}</Message>
        </div>
        <div class="flex flex-col mt-4">
          <InputText name="country" type="text" placeholder="Country" fluid />
          <Message v-if="$form.country?.invalid" severity="error" size="small" variant="simple">{{
            $form.country.error?.message
          }}</Message>
        </div>
        <div class="flex flex-col mt-4">
          <InputText name="postalCode" type="text" placeholder="Postal Code" fluid />
          <Message
            v-if="$form.postalCode?.invalid"
            severity="error"
            size="small"
            variant="simple"
            >{{ $form.postalCode.error?.message }}</Message
          >
        </div>
        <Button
          class="w-full mt-4"
          type="submit"
          severity="secondary"
          label="Create Organization"
        />
      </Form>
    </div>
  </div>
</template>
