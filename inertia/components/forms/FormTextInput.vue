<script setup lang="ts">
import type { FormFieldState } from '@primevue/forms';
import {computed} from 'vue';
import { get } from 'radash';

type Form = {[key: string]: FormFieldState}
type Errors = {[key: string]: string}

const props = defineProps<{form: Form, errors?: Errors, field: string}>();
const clientError = computed(() => get(props.form, `${props.field}.error.message`))
const serverError = computed(() => get(props.errors, props.field))

</script>

<template>
  <InputText :name="field" type="text" v-bind="$attrs" />
  <Message v-if="clientError" severity="error" size="small" variant="simple">{{
    clientError
  }}</Message>

  <Message v-else-if="serverError" severity="error" size="small" variant="simple">{{
    serverError
  }}</Message>
</template>
