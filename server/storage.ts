import {
  users,
  healthRecords,
  medications,
  allergies,
  appointments,
  vaccinations,
  medicationReminders,
  type User,
  type UpsertUser,
  type InsertHealthRecord,
  type HealthRecord,
  type InsertMedication,
  type Medication,
  type InsertAllergy,
  type Allergy,
  type InsertAppointment,
  type Appointment,
  type InsertVaccination,
  type Vaccination,
  type InsertMedicationReminder,
  type MedicationReminder,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Health Records
  getUserHealthRecords(userId: string): Promise<HealthRecord[]>;
  createHealthRecord(userId: string, record: InsertHealthRecord): Promise<HealthRecord>;
  updateHealthRecord(id: string, userId: string, record: Partial<InsertHealthRecord>): Promise<HealthRecord>;
  deleteHealthRecord(id: string, userId: string): Promise<void>;

  // Medications
  getUserMedications(userId: string): Promise<Medication[]>;
  createMedication(userId: string, medication: InsertMedication): Promise<Medication>;
  updateMedication(id: string, userId: string, medication: Partial<InsertMedication>): Promise<Medication>;
  deleteMedication(id: string, userId: string): Promise<void>;

  // Allergies
  getUserAllergies(userId: string): Promise<Allergy[]>;
  createAllergy(userId: string, allergy: InsertAllergy): Promise<Allergy>;
  deleteAllergy(id: string, userId: string): Promise<void>;

  // Appointments
  getUserAppointments(userId: string): Promise<Appointment[]>;
  createAppointment(userId: string, appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, userId: string, appointment: Partial<InsertAppointment>): Promise<Appointment>;
  deleteAppointment(id: string, userId: string): Promise<void>;

  // Vaccinations
  getUserVaccinations(userId: string): Promise<Vaccination[]>;
  createVaccination(userId: string, vaccination: InsertVaccination): Promise<Vaccination>;
  deleteVaccination(id: string, userId: string): Promise<void>;

  // Medication Reminders
  getMedicationReminders(medicationId: string): Promise<MedicationReminder[]>;
  createMedicationReminder(reminder: InsertMedicationReminder): Promise<MedicationReminder>;
  deleteMedicationReminder(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Health Records
  async getUserHealthRecords(userId: string): Promise<HealthRecord[]> {
    return await db
      .select()
      .from(healthRecords)
      .where(eq(healthRecords.userId, userId))
      .orderBy(desc(healthRecords.recordDate));
  }

  async createHealthRecord(userId: string, record: InsertHealthRecord): Promise<HealthRecord> {
    const [created] = await db
      .insert(healthRecords)
      .values({ ...record, userId })
      .returning();
    return created;
  }

  async updateHealthRecord(id: string, userId: string, record: Partial<InsertHealthRecord>): Promise<HealthRecord> {
    const [updated] = await db
      .update(healthRecords)
      .set({ ...record, updatedAt: new Date() })
      .where(and(eq(healthRecords.id, id), eq(healthRecords.userId, userId)))
      .returning();
    return updated;
  }

  async deleteHealthRecord(id: string, userId: string): Promise<void> {
    await db
      .delete(healthRecords)
      .where(and(eq(healthRecords.id, id), eq(healthRecords.userId, userId)));
  }

  // Medications
  async getUserMedications(userId: string): Promise<Medication[]> {
    return await db
      .select()
      .from(medications)
      .where(eq(medications.userId, userId))
      .orderBy(desc(medications.createdAt));
  }

  async createMedication(userId: string, medication: InsertMedication): Promise<Medication> {
    const [created] = await db
      .insert(medications)
      .values({ ...medication, userId })
      .returning();
    return created;
  }

  async updateMedication(id: string, userId: string, medication: Partial<InsertMedication>): Promise<Medication> {
    const [updated] = await db
      .update(medications)
      .set({ ...medication, updatedAt: new Date() })
      .where(and(eq(medications.id, id), eq(medications.userId, userId)))
      .returning();
    return updated;
  }

  async deleteMedication(id: string, userId: string): Promise<void> {
    await db
      .delete(medications)
      .where(and(eq(medications.id, id), eq(medications.userId, userId)));
  }

  // Allergies
  async getUserAllergies(userId: string): Promise<Allergy[]> {
    return await db
      .select()
      .from(allergies)
      .where(eq(allergies.userId, userId))
      .orderBy(desc(allergies.createdAt));
  }

  async createAllergy(userId: string, allergy: InsertAllergy): Promise<Allergy> {
    const [created] = await db
      .insert(allergies)
      .values({ ...allergy, userId })
      .returning();
    return created;
  }

  async deleteAllergy(id: string, userId: string): Promise<void> {
    await db
      .delete(allergies)
      .where(and(eq(allergies.id, id), eq(allergies.userId, userId)));
  }

  // Appointments
  async getUserAppointments(userId: string): Promise<Appointment[]> {
    return await db
      .select()
      .from(appointments)
      .where(eq(appointments.userId, userId))
      .orderBy(desc(appointments.appointmentDate));
  }

  async createAppointment(userId: string, appointment: InsertAppointment): Promise<Appointment> {
    const [created] = await db
      .insert(appointments)
      .values({ ...appointment, userId })
      .returning();
    return created;
  }

  async updateAppointment(id: string, userId: string, appointment: Partial<InsertAppointment>): Promise<Appointment> {
    const [updated] = await db
      .update(appointments)
      .set({ ...appointment, updatedAt: new Date() })
      .where(and(eq(appointments.id, id), eq(appointments.userId, userId)))
      .returning();
    return updated;
  }

  async deleteAppointment(id: string, userId: string): Promise<void> {
    await db
      .delete(appointments)
      .where(and(eq(appointments.id, id), eq(appointments.userId, userId)));
  }

  // Vaccinations
  async getUserVaccinations(userId: string): Promise<Vaccination[]> {
    return await db
      .select()
      .from(vaccinations)
      .where(eq(vaccinations.userId, userId))
      .orderBy(desc(vaccinations.administeredDate));
  }

  async createVaccination(userId: string, vaccination: InsertVaccination): Promise<Vaccination> {
    const [created] = await db
      .insert(vaccinations)
      .values({ ...vaccination, userId })
      .returning();
    return created;
  }

  async deleteVaccination(id: string, userId: string): Promise<void> {
    await db
      .delete(vaccinations)
      .where(and(eq(vaccinations.id, id), eq(vaccinations.userId, userId)));
  }

  // Medication Reminders
  async getMedicationReminders(medicationId: string): Promise<MedicationReminder[]> {
    return await db
      .select()
      .from(medicationReminders)
      .where(eq(medicationReminders.medicationId, medicationId));
  }

  async createMedicationReminder(reminder: InsertMedicationReminder): Promise<MedicationReminder> {
    const [created] = await db
      .insert(medicationReminders)
      .values(reminder)
      .returning();
    return created;
  }

  async deleteMedicationReminder(id: string): Promise<void> {
    await db
      .delete(medicationReminders)
      .where(eq(medicationReminders.id, id));
  }
}

export const storage = new DatabaseStorage();
