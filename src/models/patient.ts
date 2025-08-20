import { Schema, model, Document } from "mongoose";

export interface IPatient extends Document {
    name: string;
    age: number;
    symptoms: string[];
}

const patientSchema = new Schema<IPatient>({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    symptoms: { type: [String], required: true }
}, { timestamps: true });

export default model<IPatient>("Patient", patientSchema);
