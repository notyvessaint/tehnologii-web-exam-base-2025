import { Op } from 'sequelize'
import models from '../../models/index.mjs'

const getAllUsers = async (req, res, next) => {
  try {
    const query = {}
    const filterQuery = {}
    
    if (req.query.filterField && req.query.filterValue) {
      query.where = {
        [req.query.filterField]: {
          [Op.like]: `%${req.query.filterValue}%`
        }
      }
      filterQuery.where = {
        [req.query.filterField]: {
          [Op.like]: `%${req.query.filterValue}%`
        }
      }
    }
    
    if (req.query.pageSize && req.query.pageNumber) {
      query.limit = parseInt(req.query.pageSize)
      query.offset = parseInt(req.query.pageSize) * parseInt(req.query.pageNumber)
    }
    
    if (req.query.sortField && req.query.sortOrder) {
      query.order = [[req.query.sortField, req.query.sortOrder]]
    }
    
    const count = await models.User.count(filterQuery)
    const data = await models.User.findAll(query)
    
    res.status(200).json({ data, count })
  } catch (err) {
    next(err)
  }
}

const createUser = async (req, res, next) => {
  try {
    const user = await models.User.create(req.body)
    const count = await models.User.count()
    const data = await models.User.findAll()
    res.status(201).json({ data, count })
  } catch (err) {
    next(err)
  }
}

const updateUser = async (req, res, next) => {
  try {
    const user = await models.User.findByPk(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    await user.update(req.body)
    const count = await models.User.count()
    const data = await models.User.findAll()
    res.status(200).json({ data, count })
  } catch (err) {
    next(err)
  }
}

const deleteUser = async (req, res, next) => {
  try {
    const user = await models.User.findByPk(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    await user.destroy()
    const count = await models.User.count()
    const data = await models.User.findAll()
    res.status(200).json({ data, count })
  } catch (err) {
    next(err)
  }
}

export default {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser
}
