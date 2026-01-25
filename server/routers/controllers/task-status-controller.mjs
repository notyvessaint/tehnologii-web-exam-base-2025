import models from '../../models/index.mjs'

const getAllTaskStatuses = async (req, res, next) => {
  try {
    const data = await models.TaskStatus.findAll({
      where: { enabled: true }
    })
    res.status(200).json({ data, count: data.length })
  } catch (err) {
    next(err)
  }
}

const createTaskStatus = async (req, res, next) => {
  try {
    await models.TaskStatus.create(req.body)
    const data = await models.TaskStatus.findAll({
      where: { enabled: true }
    })
    res.status(201).json({ data, count: data.length })
  } catch (err) {
    next(err)
  }
}

const updateTaskStatus = async (req, res, next) => {
  try {
    const taskStatus = await models.TaskStatus.findByPk(req.params.id)
    if (!taskStatus) {
      return res.status(404).json({ message: 'TaskStatus not found' })
    }
    await taskStatus.update(req.body)
    const data = await models.TaskStatus.findAll({
      where: { enabled: true }
    })
    res.status(200).json({ data, count: data.length })
  } catch (err) {
    next(err)
  }
}

const deleteTaskStatus = async (req, res, next) => {
  try {
    const taskStatus = await models.TaskStatus.findByPk(req.params.id)
    if (!taskStatus) {
      return res.status(404).json({ message: 'TaskStatus not found' })
    }
    await taskStatus.update({ enabled: false })
    const data = await models.TaskStatus.findAll({
      where: { enabled: true }
    })
    res.status(200).json({ data, count: data.length })
  } catch (err) {
    next(err)
  }
}

export default {
  getAllTaskStatuses,
  createTaskStatus,
  updateTaskStatus,
  deleteTaskStatus
}
