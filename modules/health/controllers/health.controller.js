const UserModel = require("../../../mongodb/models/UserModel");
const {
    sendSuccessResponse,
    sendFailureResponse,
} = require("../../../utils/responseHandler.utils");

const runHealthCheck = async (req, res) => {
    try {
        const userCount = await UserModel.countDocuments();
        return sendSuccessResponse({ res, data: { userCount } });
    } catch (err) {
        console.log(err);
        return sendFailureResponse({ res });
    }
};

module.exports = {
    runHealthCheck,
};
