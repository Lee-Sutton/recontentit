import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

test.group('UsersController', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  const email = 'test@email.com'
  const password = 'strongPassword'

  test('signup form returned', async ({ client }) => {
    const response = await client.get('/signup').withInertia()

    response.assertStatus(200)
    response.assertInertiaComponent('users/create')
  })

  test('signup form submitted', async ({ client, route }) => {
    const response = await client
      .post(route('users.store'))
      .json({ email, password })
      .withCsrfToken()

    response.assertStatus(200)
    response.assertRedirectsTo(route('organizations.create'))
  })
})
