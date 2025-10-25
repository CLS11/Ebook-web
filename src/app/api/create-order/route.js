// src/app/api/create-order/route.js
import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { name, email, phone, amount, eventId } = await request.json();

    // Validate inputs
    if (!name || !email || !phone || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Initialize Razorpay
    const razorpay = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    // Create Order on Razorpay
    const razorpayOptions = {
      amount: amount,
      currency: 'INR',
      payment_capture: 1,
      notes: {
        name,
        email,
        phone,
        eventId: eventId || '',
      }
    };

    const razorpayOrder = await razorpay.orders.create(razorpayOptions);

    // Create pending order in database
    await prisma.order.create({
      data: {
        name,
        email,
        phone,
        amount,
        payment_status: 'PENDING',
        razorpay_order_id: razorpayOrder.id,
      },
    });

    // Return order details
    return NextResponse.json({
      orderId: razorpayOrder.id,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    });
  } catch (error) {
    console.error('Create Order Failed:', error);
    return NextResponse.json(
      { error: 'Failed to initiate payment' },
      { status: 500 }
    );
  }
}