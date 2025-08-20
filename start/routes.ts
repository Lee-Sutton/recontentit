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

router.on('/').renderInertia('home').use(middleware.auth())

router.get('login', [SessionController, 'create']).as('login.show')
router.post('login', [SessionController, 'store']).as('login.store')
router.delete('logout', [SessionController, 'destroy']).as('logout')

router.get('signup', [UsersController, 'create'])
