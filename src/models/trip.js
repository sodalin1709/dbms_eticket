module.exports = (sequelize, DataTypes) => {
  const Trip = sequelize.define("trip", {
    trip_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    route_id: { type: DataTypes.INTEGER, allowNull: false },
    bus_id: { type: DataTypes.INTEGER, allowNull: false },
    arrival_time: { type: DataTypes.DATE },
    departure_time: { type: DataTypes.DATE },
    price: { type: DataTypes.DECIMAL(10, 2) },
    status: { type: DataTypes.ENUM("scheduled","departed", "completed") }
  }, {
    freezeTableName: true,
    timestamps: false
  });
Trip.association = function(model){
  Trip.hasMany(models.BookingSeat, { foreignKey: 'trip_id' });
}
  return Trip;
};
