import User from '#models/user'
import { createUserValidator } from '#validators/user'
import { HttpContext } from '@adonisjs/core/http'

export default class UserController {
  /**
   * Display form to create a new record
   */
  async create({ inertia }: HttpContext) {
    return inertia.render('users/create')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth, inertia }: HttpContext) {
    const payload = await request.validateUsing(createUserValidator)
    console.log(payload)

    if (await User.findBy('email', payload.email)) {
      return inertia.render('users/create', { errors: ['Email already exists'] })
    }

    const user = await User.create(payload)
    console.log('user created')

    await auth.use('web').login(user)

    console.log('user logged in')

    return response.redirect().toRoute('organizations.create')
  }
}
