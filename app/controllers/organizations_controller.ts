import type { HttpContext } from '@adonisjs/core/http'
import { createOrganizationValidator } from '#validators/organization'
import { OrganizationService } from '#services/organization_service'

export default class OrganizationsController {
  /**
   * Display form to create a new record
   */
  async create({ inertia }: HttpContext) {
    return inertia.render('organizations/create')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    console.log('store was called')
    const user = request.ctx?.auth.getUserOrFail()
    console.log(user)
    if (!user) {
      throw new Error('User not found')
    }

    const payload = await request.validateUsing(createOrganizationValidator)
    console.log(payload)
    await new OrganizationService().register(user, payload)
    console.log('created org')
    return response.redirect().toPath('/')
  }
}
