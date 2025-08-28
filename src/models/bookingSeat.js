// models/booking_seat.js
module.exports = (sequelize, DataTypes) => {
    const BookingSeat = sequelize.define("booking_seat", {
        booking_seat_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
        booking_id: { type: DataTypes.INTEGER, allowNull: false },
        seat_id: { type: DataTypes.INTEGER, allowNull: false },
        final_price: { type: DataTypes.INTEGER, allowNull: false }
    }, {
        freezeTableName: true,
        timestamps: false
    });

    BookingSeat.associate = function(models) {
        BookingSeat.belongsTo(models.Booking, { foreignKey: 'booking_id' });
        BookingSeat.belongsTo(models.Seat, { foreignKey: 'seat_id' });
    }

    return BookingSeat;
};