module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("user", {
    user_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    full_name: { type: DataTypes.STRING(100), allowNull: false },
    phone_number: { type: DataTypes.STRING(20), allowNull: false },
    gender: { type: DataTypes.ENUM("male", "female", "other") },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    freezeTableName: true,
    timestamps: false
  });

  return User;
};
