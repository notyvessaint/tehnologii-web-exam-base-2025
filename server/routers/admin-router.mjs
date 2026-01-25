import express from 'express'
import middleware from '../middleware/index.mjs'
import controllers from './controllers/index.mjs'

const adminRouter = express.Router()

adminRouter.use(middleware.auth)
adminRouter.use(middleware.getUserTypeMiddleware('admin'))

adminRouter.get('/users', controllers.userAdmin.getAllUsers)
adminRouter.post('/users', controllers.userAdmin.createUser)
adminRouter.put('/users/:id', controllers.userAdmin.updateUser)
adminRouter.delete('/users/:id', controllers.userAdmin.deleteUser)

adminRouter.get('/task-statuses', controllers.taskStatus.getAllTaskStatuses)
adminRouter.post('/task-statuses', controllers.taskStatus.createTaskStatus)
adminRouter.put('/task-statuses/:id', controllers.taskStatus.updateTaskStatus)
adminRouter.delete('/task-statuses/:id', controllers.taskStatus.deleteTaskStatus)

export default adminRouter
