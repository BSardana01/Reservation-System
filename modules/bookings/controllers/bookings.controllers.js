const { sendFailureResponse, sendSuccessResponse } = require("../../../utils/responseHandler.utils");
const { createBookingForUser, getAvailiableSeats } = require("../helpers/bookings.helper");

const createBooking = async (req, res) => {
    try {
        const {
            userId,
            venueId,
            seatId,
            startTime,
            endTime,
        } = req.body;
        await createBookingForUser({
            userId,
            venueId,
            seatId,
            startTime,
            endTime,
        });
        return sendSuccessResponse({
            res,
            message: "Booking created successfully",
        });
    } catch (err) {
        console.log(err);
        return sendFailureResponse({
            res,
        });
    }
};

const getBookingAvailability = async (req, res) => {
    try {
        const {
            venueId,
            startTime,
            endTime,
        } = req.query;
        const { availiableSeatIds = [] } = await getAvailiableSeats({
            venueId,
            startTime,
            endTime,
        });
        return sendSuccessResponse({
            res,
            data: {
                availiableSeatIds,
            },
        });
    } catch (err) {
        console.log(err);
        return sendFailureResponse({
            res,
        });
    }
};

module.exports = {
    createBooking,
    getBookingAvailability,
};
