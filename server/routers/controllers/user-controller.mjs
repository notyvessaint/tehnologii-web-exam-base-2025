import { Op } from 'sequelize'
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

// REST
const getAllUsers = async (req, res, next) => {
  try {
    const pageSizeRaw = req.query.pageSize;
    const pageNumberRaw = req.query.pageNumber;

    let pageSize = Number(pageSizeRaw ?? 10);
    let pageNumber = Number(pageNumberRaw ?? 1);

    if (!Number.isInteger(pageSize) || pageSize <= 0) pageSize = 10;
    if (!Number.isInteger(pageNumber) || pageNumber <= 0) pageNumber = 1;

    const limit = pageSize;
    const offset = (pageNumber - 1) * pageSize;

    const { rows, count } = await models.User.findAndCountAll({
      attributes: ["id", "email", "type"],
      limit,
      offset,
      order: [["id", "ASC"]],
    });

    res.status(200).json({
      data: rows,
      count,
    });
  } catch (err) {
    next(err);
  }
};

export default {
  getUserProfile,
  suggestUser,
  getAllUsers
}
