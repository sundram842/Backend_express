const { booking, ticketDetail, expireBooking } = require('../repositories/booking.repositry');

const error = (code, message) => {
    const error = new Error(`${message}`);
    error.status = code;
    return error;
}

const startBooking = async (user_id, {event_id, ticket_type_id, quantity, unit_per_cent}) => {
    if (!user_id) {
        throw error(400, 'user_id required');
    }
    if (!event_id) {
        throw error(400, 'event_id required');
    }
    if (!ticket_type_id) {
        throw error(400, 'ticket_type_id required');
    }

    if (!quantity) {
        throw error(400, 'quantity required');
    }

    if (!unit_per_cent) {
        throw error(400, 'unit_per_cent required');
    }

    const detailTicket = await ticketDetail(ticket_type_id);
    const availableTicket = detailTicket.quantity_total - (detailTicket.quantity_sold + detailTicket.quantity_held);

    if(availableTicket < quantity) {
      throw error(400,`Only ${availableTicket} is available`)
    }

    const expire_at =10;
    const total_cents = quantity * unit_per_cent
    const result = await booking(user_id, event_id, ticket_type_id, quantity, unit_per_cent, total_cents, expire_at);
    return result;
}

const expiredBooking = async()=>{
    const result = await expireBooking();
    
}

module.exports ={startBooking, expiredBooking}