import { z } from 'zod';

const registerSchema = z.object({
  firstName: z.string().nonempty('First name is required').min(2, 'First name must be at least 2 characters'),
  lastName: z.string().nonempty('Last name is required').min(2, 'Last name must be at least 2 characters'),
  email: z.string().nonempty('Email is required').email('Invalid email address'),
  password: z.string()
  .nonempty('Passord is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string().nonempty('Confirm password is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default registerSchema;

export type RegisterFormData = z.infer<typeof registerSchema>;
