import Razorpay from 'razorpay';
import { prisma, RAZORPAY_CONFIG } from '../../lib/services';

// Initialize Razorpay with secret keys
const razorpay = new Razorpay(RAZORPAY_CONFIG);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { name, email, phone, amount } = req.body;

  try {
    // 1. Create PENDING Order in your Vercel database
    const newOrder = await prisma.order.create({
      data: {
        name,
        email,
        phone,
        amount, // In paise
        payment_status: 'PENDING',
      },
    });

    // 2. Create Order on Razorpay
    const razorpayOptions = {
      amount: amount,
      currency: 'INR',
      receipt: newOrder.id, // Links RZP order to your Prisma ID
      payment_capture: 1, 
    };

    const razorpayOrder = await razorpay.orders.create(razorpayOptions);

    // 3. Update your database with Razorpay's Order ID
    await prisma.order.update({
      where: { id: newOrder.id },
      data: { razorpay_order_id: razorpayOrder.id },
    });

    // 4. Send public data to the Frontend to open the checkout modal
    res.status(200).json({
      orderId: razorpayOrder.id,
      keyId: RAZORPAY_CONFIG.key_id, 
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    });
  } catch (error) {
    console.error('Create Order Failed:', error);
    res.status(500).json({ error: 'Failed to initiate payment. Internal server error.' });
  }
}