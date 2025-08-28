const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const db = {};

// Import all models
db.User = require("./user")(sequelize, Sequelize.DataTypes);
db.Booking = require("./booking")(sequelize, Sequelize.DataTypes);
db.Ticket = require("./ticket")(sequelize, Sequelize.DataTypes);
db.Payment = require("./payment")(sequelize, Sequelize.DataTypes);
db.Seat = require("./seat")(sequelize, Sequelize.DataTypes);
db.BookingSeat = require("./bookingSeat")(sequelize, Sequelize.DataTypes);
db.Bus = require("./bus")(sequelize, Sequelize.DataTypes);
db.Route = require("./route")(sequelize, Sequelize.DataTypes);
db.Trip = require("./trip")(sequelize, Sequelize.DataTypes);

// --- Define Relationships ---

// A User can have many Bookings. If a User is deleted, their Bookings are also deleted.
db.User.hasMany(db.Booking, { foreignKey: "user_id", onDelete: 'CASCADE' });
db.Booking.belongsTo(db.User, { foreignKey: "user_id" });

// A Trip can have many Bookings. If a Trip is deleted, its Bookings are also deleted.
db.Trip.hasMany(db.Booking, { foreignKey: "trip_id", onDelete: 'CASCADE' });
db.Booking.belongsTo(db.Trip, { foreignKey: "trip_id" });

// A Booking has one Ticket. If a Booking is deleted, its Ticket is also deleted.
db.Booking.hasOne(db.Ticket, { foreignKey: "booking_id", onDelete: 'CASCADE' });
db.Ticket.belongsTo(db.Booking, { foreignKey: "booking_id" });

// A Booking can have many Payments. If a Booking is deleted, its Payments are also deleted.
db.Booking.hasMany(db.Payment, { foreignKey: "booking_id", onDelete: 'CASCADE' });
db.Payment.belongsTo(db.Booking, { foreignKey: "booking_id" });

// A Booking has many BookingSeats. If a Booking is deleted, its BookingSeats are also deleted.
db.Booking.hasMany(db.BookingSeat, { foreignKey: "booking_id", onDelete: 'CASCADE' });
db.BookingSeat.belongsTo(db.Booking, { foreignKey: "booking_id" });

// A Seat belongs to one Bus.
db.Seat.belongsTo(db.Bus, { foreignKey: "bus_id" });
// A Bus can have many Seats. If a Bus is deleted, its Seats are also deleted.
db.Bus.hasMany(db.Seat, { foreignKey: 'bus_id', onDelete: 'CASCADE' });

// A BookingSeat refers to one Seat.
db.BookingSeat.belongsTo(db.Seat, { foreignKey: "seat_id" });
// (Optional but good practice) A Seat can be in many BookingSeats.
db.Seat.hasMany(db.BookingSeat, { foreignKey: "seat_id" });

// A Route can have many Trips.
db.Route.hasMany(db.Trip, { foreignKey: "route_id" });
db.Trip.belongsTo(db.Route, { foreignKey: "route_id" });

// A Bus can be used for many Trips.
db.Bus.hasMany(db.Trip, { foreignKey: "bus_id" });
db.Trip.belongsTo(db.Bus, { foreignKey: "bus_id" });


// --- Final Setup ---
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;