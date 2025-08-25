import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'
import { UserFactory } from '#database/factories/user_factory'

const orgData = {
  name: 'Test Org',
  street: '123 Main St',
  city: 'Testville',
  region: 'Test Region',
  country: 'Testland',
  postalCode: '12345',
}

test.group('OrganizationsController', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('login required to access page', async ({ client, route }) => {
    const response = await client.get(route('organizations.create')).withInertia()
    response.assertStatus(200)
    response.assertInertiaComponent('sessions/create')
    response.assertRedirectsTo('/login')
  })

  test('create form returned', async ({ client, route }) => {
    const user = await UserFactory.create()
    const response = await client.get(route('organizations.create')).loginAs(user).withInertia()
    response.assertStatus(200)
    response.assertInertiaComponent('organizations/create')
  })
  test('store organization', async ({ client, route }) => {
    const user = await UserFactory.create()
    const response = await client
      .post(route('organizations.store'))
      .loginAs(user)
      .json(orgData)
      .withCsrfToken()

    response.assertStatus(200)
    response.assertRedirectsTo('/')
  })
})
