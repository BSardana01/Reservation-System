const mongoose = require("mongoose");
const { Schema } = mongoose;

const VenueSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
}, { timestamps: true });

const VenueModel = mongoose.model("Venues", VenueSchema);

module.exports = VenueModel;