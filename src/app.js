
const express = require("express");
const bodyParser = require("body-parser");
const db = require("./models");
const userRoute = require("./routes/userRoute");
const BookingRoute =  require("./routes/bookingRoute");
const TripRoute = require("./routes/tripRoute");
const SearchRoutes = require("./routes/searchRoute")
const paymentRoutes = require("./routes/paymentRoute")
const ticketRoutes = require("./routes/ticketRoute")
const app = express();
app.use(bodyParser.json());

// Routes
app.use("/api/user", userRoute);
app.use("/api/trip", TripRoute);
app.use('/api/search', SearchRoutes);
app.use('/api/booking', BookingRoute);
app.use('/payments', paymentRoutes);
app.use('/tickets', ticketRoutes);


db.sequelize.sync({ alter: true })
    .then(() => {
        console.log('Database synchronized.');
    })
    .catch(err => {
        console.error('Failed to sync database:', err);
    });
// Sync database
// db.sequelize.sync({ alter: true })  // ⚠️ only use alter:true for dev
//   .then(() => console.log("Database synced"))
//   .catch(err => console.error("DB sync error:", err));
module.exports = app;
