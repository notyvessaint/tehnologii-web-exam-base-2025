import models from '../../models/index.mjs'
import { Op } from 'sequelize'

const getAllUserGroups = async (req, res, next) => {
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
      query.limit = req.query.pageSize
      query.offset = parseInt(req.query.pageSize) * parseInt(req.query.pageNumber)
    }
    if (req.query.sortField && req.query.sortOrder) {
      query.order = [[req.query.sortField, req.query.sortOrder]]
    }
    const count = await models.UserGroup.count({
      ...filterQuery
    })
    const data = await models.UserGroup.findAll({
      ...query
    })
    res.status(200).json({ data, count })
  } catch (err) {
    next(err)
  }
}

const getOneUserGroup = async (req, res, next) => {
  try {
    const userGroup = await models.UserGroup.findByPk(req.params.usid)
    if (userGroup) {
      res.status(200).json(userGroup)
    } else {
      res.status(404).json({ message: 'User Group not found' })
    }
  } catch (err) {
    next(err)
  }
}

const createUserGroup = async (req, res, next) => {
  try {
    const userGroup = await models.UserGroup.create(req.body)
    res.status(201).json(userGroup)
  } catch (err) {
    next(err)
  }
}

const updateUserGroup = async (req, res, next) => {
  try {
    const userGroup = await models.UserGroup.findByPk(req.params.usid)
    if (userGroup) {
      await userGroup.update(req.body)
      res.status(200).json(userGroup)
    } else {
      res.status(404).json({ message: 'User Group not found' })
    }
  } catch (err) {
    next(err)
  }
}

const deleteUserGroup = async (req, res, next) => {
  try {
    const userGroup = await models.UserGroup.findByPk(req.params.usid)
    if (userGroup) {
      await userGroup.update({ enabled: false })
      res.status(204).end()
    } else {
      res.status(404).json({ message: 'User Group not found' })
    }
  } catch (err) {
    next(err)
  }
}

export default {
  getAllUserGroups,
  getOneUserGroup,
  createUserGroup,
  updateUserGroup,
  deleteUserGroup
}
