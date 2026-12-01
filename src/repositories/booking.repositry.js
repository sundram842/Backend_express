const { pool } = require('../database/pool');

const booking = async (user_id, event_id, ticket_type_id, quantity, unit_per_cent, total_cent, expire_at) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN')

    const bookingResult = await client.query(`INSERT INTO bookings (user_id,event_id,expired_at,total_cents) values($1,$2, NOW() + ($3 * INTERVAL '1 minute'),$4) RETURNING *`,
      [user_id, event_id, expire_at, total_cent]
    );
    const result = await client.query('UPDATE ticket_type SET quantity_held = quantity_held + $3 WHERE event_id = $1 AND id=$2',
      [event_id, ticket_type_id, quantity]
    );
    const bookingResultResponse = bookingResult.rows[0]
    const booking_items = await client.query(`INSERT INTO booking_items (booking_id,ticket_type_id,quantity,unit_price_cents) values($1,$2,$3,$4) RETURNING *`,
      [bookingResultResponse.id, ticket_type_id, quantity, unit_per_cent]
    )
    await client.query('COMMIT')

  } catch (error) {
    await client.query('ROLLBACK')
    throw error;
  } finally {
    client.release()
  }
}

const ticketDetail = async (id) => {
  const result = await pool.query(`select * from ticket_type where id =$1`,
    [id]
  );

  return result.rows[0];

}


const expireBooking = async () => {

  const client = await pool.connect();
  try {

    await client.query('BEGIN')

    const currentTime = new Date().toISOString();

    const expiredBooking = await client.query(`SELECT id FROM bookings WHERE $1 > expired_at`,
      [currentTime]
    )
    const expiredBookingId = expiredBooking.rows;

    if(expiredBookingId.length === 0){
        await client.query('COMMIT')
    }

    const allId = expiredBookingId.map((booking) => booking.id);
    const allExpireTicket = getExpireTicket.rows;

    await client.query (`UPDATE ticket_type AS tt SET quantity_held = tt.quantity_held - eb.total_quantity from ( SELECT ticket_type_id,sum(quantity) as total_quantity FROM booking_items WHERE booking_id = ANY($1::uuid[]) group by ticket_type_id) AS eb where tt.id = eb.ticket_type_id`,[allId]);

    // delete table 

    await client.query(`DELETE FROM booking_items WHERE booking_id = ANY($1::uuid[])`,
      [allId]
    )

    await client.query(`DELETE FROM bookings WHERE id = ANY($1::uuid[])`,
      [allId])



    await client.query('COMMIT')

  } catch (error) {

    await client.query('ROLLBACK')

  } finally {
    client.release();
  }

}



module.exports = { booking, ticketDetail, expireBooking }