module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define("payment", {
    payment_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    booking_id: { type: DataTypes.INTEGER, allowNull: false },
    payment_method: { type: DataTypes.ENUM("credit_card", "bank QR") },
    total_amount: { type: DataTypes.DECIMAL(10, 2) },
    payment_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    payment_status: { type: DataTypes.ENUM("failed", "paid") }
  }, {
    freezeTableName: true,
    timestamps: false
  });

  return Payment;
};
