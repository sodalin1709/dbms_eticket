module.exports = (sequelize, DataTypes) => {
  const Route = sequelize.define("route", {
    route_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    origin: { type: DataTypes.STRING },
    destination: { type: DataTypes.STRING },
    duration: { type: DataTypes.STRING } // Sequelize doesn’t support INTERVAL directly
  }, {
    freezeTableName: true,
    timestamps: false
  });

  return Route;
};
