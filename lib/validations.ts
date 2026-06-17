import { z } from 'zod';

export const enquirySchema = z.object({
  parentName: z.string().min(2, { message: 'Parent name must be at least 2 characters.' }),
  childName: z.string().min(2, { message: 'Child name must be at least 2 characters.' }),
  childAge: z.coerce
    .number({ invalid_type_error: 'Age must be a number.' })
    .min(4, { message: 'Age must be at least 4 years.' })
    .max(15, { message: 'Age must be at most 15 years.' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, {
    message: 'Please enter a valid 10-digit Indian mobile number.',
  }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  courseInterest: z.enum(['phonics-reading', 'spelling-rules', 'public-speaking', 'not-sure'], {
    errorMap: () => ({ message: 'Please select a valid course interest.' }),
  }),
  message: z.string().optional(),
  bestTimeToCall: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
