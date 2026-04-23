const mongoose = require("mongoose");
const { Schema } = mongoose;

const BookingSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Users",
    },
    seatId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Seats",
    },
    venueId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Venues",
    },
    startTime: {
        type: Date,
        required: true,
    },
    endTime: {
        type: Date,
        required: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

const BookingModel = mongoose.model("Bookings", BookingSchema);

module.exports = BookingModel;