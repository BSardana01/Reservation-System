const mongoose = require("mongoose");

const mongoDbUri = "mongodb://localhost:27017";

const connectDB = async () => {
    await mongoose.connect(mongoDbUri);
}

module.exports = {
    connectDB,
};
