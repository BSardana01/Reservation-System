const { successStatusCode, failureStatusCode } = require("./constants");

const sendSuccessResponse = ({ res, data = {}, message = "Success" }) => res.status(successStatusCode).json({
    data,
    message,
});

const sendFailureResponse = ({ res, data = {}, message = "Failure" }) => res.status(failureStatusCode).json({
    data,
    message,
});

module.exports = {
    sendSuccessResponse,
    sendFailureResponse,
};


