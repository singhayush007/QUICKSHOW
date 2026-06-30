import express from 'express';
import { createBooking, getOccupiedSeats } from '../controllers/bookingController.js';
import { verifyPayment } from '../controllers/razorpayVerify.js';

const bookingRouter = express.Router();

bookingRouter.post('/create', createBooking);
bookingRouter.get('/seats/:showId', getOccupiedSeats);
bookingRouter.post('/verify', verifyPayment);

export default bookingRouter;