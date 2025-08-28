module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define("ticket", {
    ticket_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    booking_id: { type: DataTypes.INTEGER, allowNull: false },
    ticket_number: { type: DataTypes.STRING, unique: true },
    issue_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  }, {
    freezeTableName: true,
    timestamps: false
  });

  return Ticket;
};
