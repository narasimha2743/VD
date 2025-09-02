import { z } from 'zod';

const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits').regex(/^\d+$/, 'OTP must contain only numbers'),
});

export default otpSchema;

export type OTPFormData = z.infer<typeof otpSchema>;
