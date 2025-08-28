module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define('Seat', {
        seat_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            comment: 'Primary key for the seat table',
        },
        bus_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            comment: 'Foreign key to the bus table',
           
        },
        seat_number: {
            type: DataTypes.INTEGER,
            comment: 'The number of the seat on the bus',
        },
        is_booked: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            comment: 'Booking status of the seat',
        },
    }, {
        tableName: 'seat', // The name of the table in your database
        timestamps: false, // Prevents Sequelize from adding createdAt and updatedAt fields
    });

    return Seat;
};

