const BookingModel = require("../../../mongodb/models/BookingModel");
const SeatModel = require("../../../mongodb/models/SeatModel");

const createBookingForUser = async ({
    userId,
    venueId,
    seatId,
    startTime,
    endTime,
}) => {
    const newBooking = {
        userId,
        venueId,
        seatId,
        startTime,
        endTime,
    };
    await BookingModel.create(newBooking);
};

const getAvailiableSeats = async ({
    venueId,
    startTime: inputStartTime,
    endTime: inputEndTime,
}) => {
    // get all seats for venueId
    const seatsData = await SeatModel.find(
        { venueId },
        { _id: 1 },
    ).lean();
    const seatIds = seatsData.map(el => el._id);
    console.log("seatIds", seatIds)
    // filter using bookings
    const filterQuery = {
        seatId: { $in: seatIds },
        startTime: inputStartTime,
        endTime: inputEndTime,
        isDeleted: { $ne: true },
    };
    const nonAvailiableSeatIds = await BookingModel.distinct("seatId", filterQuery);
    const nonAvailiableSeatIdsSet = new Set(nonAvailiableSeatIds);
    console.log("nonAvailiableSeatIdsSet", nonAvailiableSeatIdsSet)

    const availiableSeatIds = seatIds.filter(seatId => !nonAvailiableSeatIdsSet.has(seatId)).map(String);
    console.log("availiableSeatIds", availiableSeatIds)

    return { availiableSeatIds };
};

module.exports = {
    createBookingForUser,
    getAvailiableSeats,
};
