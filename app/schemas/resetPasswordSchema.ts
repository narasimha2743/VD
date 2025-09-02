import { z } from 'zod';

const resetPasswordSchema = z.object({
  password: z.string()
  .nonempty('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string().nonempty('Confirm password is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default resetPasswordSchema;

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
