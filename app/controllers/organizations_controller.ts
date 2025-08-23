import type { HttpContext } from '@adonisjs/core/http'

export default class OrganizationsController {
  /**
   * Display form to create a new record
   */
  async create({ inertia }: HttpContext) {
    return inertia.render('organizations.create')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request }: HttpContext) { }
}

