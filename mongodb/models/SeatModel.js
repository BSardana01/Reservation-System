const mongoose = require("mongoose");
const { Schema } = mongoose;

const SeatSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    venueId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Venues",
    },
}, { timestamps: true });

const SeatModel = mongoose.model("Seats", SeatSchema);

module.exports = SeatModel;