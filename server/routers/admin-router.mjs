import express from 'express'
import middleware from '../middleware/index.mjs'
import controllers from './controllers/index.mjs'

const adminRouter = express.Router()

adminRouter.use(middleware.auth)
adminRouter.use(middleware.getUserTypeMiddleware('admin'))

adminRouter.get('/users', controllers.user.getAllUsers)
adminRouter.post('/users', controllers.user.createUser)
adminRouter.put('/users/:uid', controllers.user.updateUser)
adminRouter.delete('/users/:uid', controllers.user.deleteUser)

export default adminRouter
