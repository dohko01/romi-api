import { Request, Response } from "express";
import Patient from "../models/patient";
import { patientSchema } from "../validators/patientValidator";

export const registerPatient = async (req: Request, res: Response) => {
    try {
        const { error, value } = patientSchema.validate(req.body, { abortEarly: false });

        if (error) {
            return res.status(400).json({
                message: "Validation error",
                details: error.details.map(d => d.message)
            });
        }

        // Si pasa validación, guardamos en Mongo
        const newPatient = new Patient(value);
        await newPatient.save();

        res.status(201).json(newPatient);
    } catch (err) {
        res.status(500).json({ message: "Error registering patient", error: err });
    }
};

export const getPatients = async (_req: Request, res: Response) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (err) {
        res.status(500).json({ message: "Error fetching patients", error: err });
    }
};