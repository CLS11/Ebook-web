import { PrismaClient } from '@prisma/client';
// import { Resend } from 'resend'; // Will be added once key is available

// Initialize Prisma Client
// Use a global variable in development to prevent multiple instances
const globalForPrisma = globalThis;
export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Initialize the Razorpay utility (not the SDK instance, just the config)
export const RAZORPAY_CONFIG = {
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
};

// Placeholder for Resend, to be fully integrated later
// export const resend = new Resend(process.env.RESEND_API_KEY);