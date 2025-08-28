// module.exports = (sequelize, DataTypes) => {
//   const Booking = sequelize.define("booking", {
//     booking_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     user_id: { type: DataTypes.INTEGER, allowNull: false },
//     trip_id: { type: DataTypes.INTEGER, allowNull: false },
//     booking_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
//     status: { type: DataTypes.BOOLEAN, defaultValue: false } // isBooked or not
//   }, {
//     freezeTableName: true,
//     timestamps: false
//   });

  

//   return Booking;
// };

module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("booking", {
    booking_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    trip_id: { type: DataTypes.INTEGER, allowNull: false },
    booking_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    status: { type: DataTypes.BOOLEAN, defaultValue: false } // isBooked or not
  }, {
    freezeTableName: true,
    timestamps: false
  });

  // ⭐ This is the crucial part that was missing!
  Booking.associate = function(models) {
    // A Booking belongs to one User
    Booking.belongsTo(models.User, { foreignKey: 'user_id' });
    Booking.hasMany(models.BookingSeat, { 
        foreignKey: 'booking_id',
        as: 'booking_details'
    });

    // A Booking belongs to one Trip
    Booking.belongsTo(models.Trip, { foreignKey: 'trip_id' });

    // A Booking can have many BookingSeat records
    Booking.hasMany(models.BookingSeat, { foreignKey: 'booking_id' });

    // A Booking has one Ticket
    Booking.hasOne(models.Ticket, { foreignKey: 'booking_id' });
    Booking.hasMany(models.BookingSeat, { foreignKey: 'booking_id' });
  };

  return Booking;
};