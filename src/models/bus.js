module.exports = (sequelize, DataTypes) => {
  const Bus = sequelize.define("bus", {
    bus_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    bus_type: { type: DataTypes.STRING },
    bus_number: { type: DataTypes.STRING, unique: true },
    total_seat: { type: DataTypes.INTEGER }
  }, {
    freezeTableName: true,
    timestamps: false
  });

  return Bus;
};
