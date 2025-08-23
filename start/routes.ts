/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const UsersController = () => import('#controllers/users_controller')
const SessionController = () => import('#controllers/session_controller')
const OrganizationsControllers = () => import('#controllers/organizations_controller')

// Signup and authentication routes
router.get('login', [SessionController, 'create']).as('login.show')
router.post('login', [SessionController, 'store']).as('login.store')
router.delete('logout', [SessionController, 'destroy']).as('logout')
router.get('signup', [UsersController, 'create'])

router.resource('users', UsersController).only(['create', 'store'])
router
  .resource('organizations', OrganizationsControllers)
  .only(['create', 'store'])
  .use('*', middleware.auth())

// App routes
router.on('/').renderInertia('home').use(middleware.auth())
