import models from '../../models/index.mjs'

const getAllCommentsForTask = async (req, res, next) => {
  try {
    const comments = await models.Comment.findAll({
      where: {
        taskId: req.params.tid
      },
      include: {
        model: models.Permission,
        where: {
          type: 'comment'
        },
        required: false
      }
    })
    res.status(200).json({ data: comments, count: comments.length })
  } catch (err) {
    next(err)
  }
}

const createOwnedCommentForTask = async (req, res, next) => {
  try {
    const comment = await models.Comment.create({
      ...req.body,
      taskId: req.params.tid
    })
    await models.Permission.create({
      forResource: comment.id,
      forUser: req.params.uid,
      type: 'comment',
      rights: ['read', 'write']
    })
    res.status(201).json(comment)
  } catch (err) {
    next(err)
  }
}

const updateOwnedCommentForTask = async (req, res, next) => {
  try {
    const comment = await models.Comment.findOne({
      where: {
        id: req.params.cid,
        taskId: req.params.tid
      }
    })
    const permission = await models.Permission.findOne({
      where: {
        forResource: req.params.cid,
        forUser: req.params.uid,
        type: 'comment'
      }
    })
    if (comment && permission) {
      await comment.update(req.body)
      res.status(200).json(comment)
    } else {
      res.status(404).json({ message: 'Comment not found' })
    }
  } catch (err) {
    next(err)
  }
}

const deleteOwnedCommentForTask = async (req, res, next) => {
  try {
    const comment = await models.Comment.findOne({
      where: {
        id: req.params.cid,
        taskId: req.params.tid
      }
    })
    const permission = await models.Permission.findOne({
      where: {
        forResource: req.params.cid,
        forUser: req.params.uid,
        type: 'comment'
      }
    })
    if (comment && permission) {
      await permission.destroy()
      await comment.destroy()
      res.status(204).end()
    } else {
      res.status(404).json({ message: 'Comment not found' })
    }
  } catch (err) {
    next(err)
  }
}

export default {
  getAllCommentsForTask,
  createOwnedCommentForTask,
  updateOwnedCommentForTask,
  deleteOwnedCommentForTask
}
