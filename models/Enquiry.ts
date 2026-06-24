import '../lib/polyfill';
import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEnquiry extends Document {
  parentName: string;
  childName: string;
  childAge: number;
  phone: string;
  email: string;
  courseInterest: 'phonics-reading' | 'spelling-rules' | 'public-speaking' | 'not-sure';
  message?: string;
  bestTimeToCall?: string;
  createdAt: Date;
}

const EnquirySchema: Schema<IEnquiry> = new Schema(
  {
    parentName: { type: String, required: true },
    childName: { type: String, required: true },
    childAge: { type: Number, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    courseInterest: {
      type: String,
      enum: ['phonics-reading', 'spelling-rules', 'public-speaking', 'not-sure'],
      required: true,
    },
    message: { type: String },
    bestTimeToCall: { type: String },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt properties
  }
);

// Prevent re-compilation of the model in development mode
export const Enquiry: Model<IEnquiry> = mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
