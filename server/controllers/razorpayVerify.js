import crypto from 'crypto'
import Booking from '../models/Booking.js'
import { inngest } from "../inngest/index.js";

export const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.json({ success: false, message: 'Payment verification failed' });
        }

        await Booking.findByIdAndUpdate(bookingId, {
            isPaid: true,
            paymentLink: ""
        });

        await inngest.send({
            name: "app/show.booked",
            data: { bookingId }
        });

        res.json({ success: true, message: 'Payment verified successfully' });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
