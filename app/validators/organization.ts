import vine from '@vinejs/vine'
import { Infer } from '@vinejs/vine/types'

const organizationSchema = vine.object({
  name: vine.string().trim().escape().minLength(1),
  street: vine.string().trim().escape().minLength(1),
  city: vine.string().trim().escape().minLength(1),
  region: vine.string().trim().escape().minLength(2),
  country: vine.string().trim().escape().minLength(1),
  postalCode: vine.string().trim().escape().postalCode(),
})

export const createOrganizationValidator = vine.compile(organizationSchema)

export type OrganizationPayload = Infer<typeof organizationSchema>
