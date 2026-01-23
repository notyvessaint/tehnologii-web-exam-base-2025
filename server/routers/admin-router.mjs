import express from 'express'
import middleware from '../middleware/index.mjs'
import controllers from './controllers/index.mjs'

const adminRouter = express.Router()

adminRouter.use(middleware.getUserTypeMiddleware('admin'))

// REST
adminRouter.get('/users', controllers.user.getAllUsers);

export default adminRouter
