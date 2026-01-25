import { Op } from 'sequelize'
import bcrypt from 'bcrypt'
import models from '../../models/index.mjs'

const getUserProfile = async (req, res, next) => {
  try {
    const user = await models.User.findByPk(req.params.uid)
    if (user) {
      res.status(200).json(user)
    } else {
      res.status(404).json({ message: 'User not found' })
    }
  } catch (err) {
    next(err)
  }
}

const suggestUser = async (req, res, next) => {
  try {
    const users = await models.User.findAll({
      where: {
        email: {
          [Op.like]: `%${req.query.partial}%`
        }
      },
      attributes: ['id', 'email'],
      limit: 5
    })
    res.status(200).json(users)
  } catch (err) {
    next(err)
  }
}

const getAllUsers = async (req, res, next) => {
  try {
    const users = await models.User.findAll({
      attributes: ['id', 'email', 'type', 'enabled']
    })
    res.status(200).json(users)
  } catch (err) {
    next(err)
  }
}

const createUser = async (req, res, next) => {
  try {
    const passwordHash = await bcrypt.hash(req.body.password, 10)
    const user = await models.User.create({
      email: req.body.email,
      passwordHash,
      type: req.body.type || 'regular',
      enabled: true
    })
    res.status(201).json({ id: user.id, email: user.email, type: user.type, enabled: user.enabled })
  } catch (err) {
    next(err)
  }
}

const updateUser = async (req, res, next) => {
  try {
    const user = await models.User.findByPk(req.params.uid)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    const updateData = {
      email: req.body.email,
      type: req.body.type
    }
    if (req.body.password) {
      updateData.passwordHash = await bcrypt.hash(req.body.password, 10)
    }
    await user.update(updateData)
    res.status(200).json({ id: user.id, email: user.email, type: user.type, enabled: user.enabled })
  } catch (err) {
    next(err)
  }
}

const deleteUser = async (req, res, next) => {
  try {
    const user = await models.User.findByPk(req.params.uid)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    await user.update({ enabled: false })
    res.status(200).json({ id: user.id, email: user.email, type: user.type, enabled: false })
  } catch (err) {
    next(err)
  }
}

export default {
  getUserProfile,
  suggestUser,
  getAllUsers,
  createUser,
  updateUser,
  deleteUser
}
