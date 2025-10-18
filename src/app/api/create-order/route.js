import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(request) {
  try {
    const { name, email, phone, amount } = await request.json();

    // 1. Create PENDING Order in database
    const newOrder = await prisma.order.create({
      data: {
        name,
        email,
        phone,
        amount,
        payment_status: 'PENDING',
      },
    });

    // 2. Create Order on Razorpay
    const razorpayOptions = {
      amount: amount,
      currency: 'INR',
      receipt: newOrder.id,
      payment_capture: 1,
    };

    const razorpayOrder = await razorpay.orders.create(razorpayOptions);

    // 3. Update database with Razorpay Order ID
    await prisma.order.update({
      where: { id: newOrder.id },
      data: { razorpay_order_id: razorpayOrder.id },
    });

    // 4. Return order details
    return NextResponse.json({
      orderId: razorpayOrder.id,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      customerDetails: {
        name,
        email,
        phone,
      },
    });
  } catch (error) {
    console.error('Create Order Failed:', error);
    return NextResponse.json(
      { error: 'Failed to initiate payment' },
      { status: 500 }
    );
  }
}