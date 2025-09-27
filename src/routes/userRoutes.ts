import { Router } from 'express'
import { userController } from '../controllers/userController'
import { validateCreateUser, validateUserQuery } from '../middleware/validation'

const router = Router()

// POST /api/users - Create new user
router.post('/users', validateCreateUser, (req, res) => {
  userController.createUser(req, res)
})

// GET /api/users - Get users with filtering
router.get('/users', validateUserQuery, (req, res) => {
  userController.getUsers(req, res)
})

// GET /api/users/:id - Get specific user
router.get('/users/:id', (req, res) => {
  userController.getUserById(req, res)
})

export default router