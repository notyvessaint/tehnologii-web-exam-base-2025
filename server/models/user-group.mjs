export default (sequelize, DataTypes) => {
  return sequelize.define('userGroup', {
    name: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  })
}