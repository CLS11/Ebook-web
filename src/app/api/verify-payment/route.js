// src/app/api/verify-payment/route.js
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma, transporter } from '@/lib/services';
import Razorpay from 'razorpay';

export async function POST(request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, eventId } = await request.json();

    // 1. Verify Signature
    const textToVerify = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(textToVerify)
      .digest('hex');

    const isSignatureValid = expectedSignature === razorpay_signature;

    if (!isSignatureValid) {
      return NextResponse.json({ 
        verified: false, 
        message: 'Payment verification failed.' 
      }, { status: 400 });
    }

    // 2. Fetch payment details from Razorpay to verify status
    const razorpay = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const payment = await razorpay.payments.fetch(razorpay_payment_id);
    
    // Verify payment is captured/authorized
    if (payment.status !== 'captured' && payment.status !== 'authorized') {
      return NextResponse.json({ 
        verified: false, 
        message: 'Payment not completed.' 
      }, { status: 400 });
    }

    // Extract customer details
    const customerEmail = payment.email || payment.notes?.email || '';
    const customerName = payment.notes?.name || (customerEmail ? customerEmail.split('@')[0] : 'Customer');
    const customerPhone = payment.contact || payment.notes?.phone || '';

    // 3. Update order in database
    const updatedOrder = await prisma.order.update({
      where: {
        razorpay_order_id: razorpay_order_id,
      },
      data: {
        payment_status: 'COMPLETED',
        razorpay_payment_id: razorpay_payment_id,
        razorpay_signature: razorpay_signature,
      },
    });

    // 4. Send Email
    const driveLink = process.env.DRIVE_LINK_URL || 'https://drive.google.com/drive/folders/1N4VSPGGz9cifzJUdr8EyVdkUDl_0Y-Xu?usp=sharing';
    
    try {
      const mailOptions = {
        from: process.env.SMTP_FROM_EMAIL || 'KitVault <noreply@yourdomain.com>', 
        to: customerEmail,
        subject: '🎉 Your Exclusive Access Link - KitVault',
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #000; background: linear-gradient(to right, #fbbf24, #f59e0b); padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
              Welcome to KitVault! 🚀
            </h2>
            
            <div style="padding: 30px; background: #f9fafb; border-radius: 0 0 8px 8px;">
              <p style="margin-bottom: 5px; font-size: 16px;">Hey ${customerName},</p>
              <p style="margin-top: 0; margin-bottom: 20px; font-size: 16px;">
                Thank you for your purchase — and welcome aboard! 🎉
              </p>

              <p style="margin-bottom: 20px;">We've packed everything inside a single Google Drive folder for your convenience.</p>

              <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 25px 0; text-align: center; border: 2px solid #fbbf24;">
                <p style="margin: 0 0 15px 0; font-weight: bold; font-size: 1.1em; color: #000;">
                  👉 Access Your Templates Now
                </p>
                <a href="${driveLink}" 
                   style="display: inline-block; background: #000; color: #fbbf24; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px;">
                  Open Drive Link →
                </a>
              </div>

              <p style="margin-bottom: 20px;">
                Take your time to explore — you'll find <strong>1,000+ templates, guides, and bonus resources</strong> neatly organized inside.
              </p>

              <div style="border: 2px solid #fbbf24; padding: 15px; margin: 30px 0; background-color: #fffbeb; border-radius: 8px;">
                <p style="margin: 0; font-weight: bold; color: #000;">⚠️ Important Note:</p>
                <p style="margin-top: 8px; margin-bottom: 0; font-size: 0.95em;">
                  All files are for your personal use only and are not resellable, shareable, or redistributable in any form.
                </p>
              </div>

              <p style="margin-bottom: 10px;">
                If you face any access issues or have questions, just reply to this email — our team will assist you within 24 hours.
              </p>
              
              <p style="margin-bottom: 30px;">
                We're thrilled to have you on board and can't wait to see what you build!
              </p>

              <p style="margin-top: 30px; margin-bottom: 5px; font-weight: bold;">Thank you,</p>
              <p style="margin-top: 0; font-weight: bold;">Team KitVault</p>

              <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;" />
              
              <p style="font-size: 0.75em; color: #999; margin-top: 20px;">
                Order ID: ${updatedOrder.id}<br />
                Payment ID: ${razorpay_payment_id}
              </p>
            </div>
          </div>
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.messageId);
      
    } catch (emailError) {
      console.error('Email Send Error:', emailError);
      // Don't fail the verification even if email fails
    }

    return NextResponse.json({ 
      verified: true, 
      message: 'Payment successful! Check your email for access link.',
      orderId: razorpay_order_id,
      amount: updatedOrder.amount,
      eventId: eventId || ''
    });

  } catch (error) {
    console.error('Verification Error:', error);
    return NextResponse.json({ 
      verified: false, 
      message: 'An error occurred during verification.' 
    }, { status: 500 });
  }
}