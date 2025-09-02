import { z } from 'zod';

const forgotPasswordSchema = z.object({
  email: z.string().nonempty('Email is required').email('Invalid email address'),
});

export default forgotPasswordSchema;

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;