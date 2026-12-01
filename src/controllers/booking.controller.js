const {startBooking, expiredBooking} = require('../services/booking.service');

const booking = async(req,res)=>{
    const userId = req.user.id;
    const result = await startBooking(userId,req.body);
    return res.status(201).json({
        success:true,
        message:"booking started"
    })
}

module.exports = {booking};