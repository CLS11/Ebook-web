import crypto from 'crypto';
import { prisma, RAZORPAY_CONFIG } from '../../lib/services';
// import { resend } from '../../lib/services'; // Will be uncommented later

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  let isSignatureValid = false;

  try {
    // 1. Server-Side Signature Verification (Security)
    const textToVerify = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', RAZORPAY_CONFIG.key_secret) // Uses your SECRET key
      .update(textToVerify)
      .digest('hex');

    isSignatureValid = expectedSignature === razorpay_signature;

    // 2. Update Database Status
    const status = isSignatureValid ? 'COMPLETED' : 'FAILED';

    const updatedOrder = await prisma.order.update({
      where: { razorpay_order_id: razorpay_order_id },
      data: {
        payment_status: status,
        razorpay_payment_id: razorpay_payment_id,
        razorpay_signature: razorpay_signature,
      },
    });

    // 3. (Future) Send Fulfillment Email with Resend
    if (isSignatureValid) {
        // UNCOMMENT THIS BLOCK ONCE RESEND_API_KEY IS ADDED
        /*
        const driveLink = process.env.DRIVE_LINK_URL;
        
        await resend.emails.send({
            from: 'Your Company <onboarding@yourdomain.com>',
            to: [updatedOrder.email],
            subject: 'Your Exclusive Access Link',
            html: `
                <p>Hello ${updatedOrder.name},</p>
                <p>Thank you for your purchase! Your payment was successful.</p>
                <p>Access your files here: <a href="${driveLink}">${driveLink}</a></p>
                <p>Order ID: ${updatedOrder.id}</p>
            `,
        });
        */
    }

    // 4. Send final response to the Frontend
    if (isSignatureValid) {
      res.status(200).json({ verified: true, message: 'Payment successful and order updated.' });
    } else {
      res.status(400).json({ verified: false, message: 'Payment verification failed.' });
    }

  } catch (error) {
    console.error('Verification/Fulfillment Error:', error);
    res.status(500).json({ verified: false, message: 'An internal server error occurred during verification.' });
  }
}