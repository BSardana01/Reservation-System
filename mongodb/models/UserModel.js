const mongoose = require("mongoose");
const { Schema } = mongoose;

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
}, { timestamps: true });

const UserModel = mongoose.model("Users", UserSchema);
UserModel.createIndexes({ email: 1 });

module.exports = UserModel;