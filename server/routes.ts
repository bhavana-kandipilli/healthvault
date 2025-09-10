import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertHealthRecordSchema,
  insertMedicationSchema,
  insertAllergySchema,
  insertAppointmentSchema,
  insertVaccinationSchema,
  insertMedicationReminderSchema,
} from "@shared/schema";
import PDFDocument from "pdfkit";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user profile
  app.patch('/api/user/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const updatedUser = await storage.upsertUser({
        id: userId,
        ...req.body,
      });
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Health Records Routes
  app.get('/api/health-records', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const records = await storage.getUserHealthRecords(userId);
      res.json(records);
    } catch (error) {
      console.error("Error fetching health records:", error);
      res.status(500).json({ message: "Failed to fetch health records" });
    }
  });

  app.post('/api/health-records', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertHealthRecordSchema.parse(req.body);
      const record = await storage.createHealthRecord(userId, validatedData);
      res.json(record);
    } catch (error) {
      console.error("Error creating health record:", error);
      res.status(500).json({ message: "Failed to create health record" });
    }
  });

  app.patch('/api/health-records/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const validatedData = insertHealthRecordSchema.partial().parse(req.body);
      const record = await storage.updateHealthRecord(id, userId, validatedData);
      res.json(record);
    } catch (error) {
      console.error("Error updating health record:", error);
      res.status(500).json({ message: "Failed to update health record" });
    }
  });

  app.delete('/api/health-records/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      await storage.deleteHealthRecord(id, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting health record:", error);
      res.status(500).json({ message: "Failed to delete health record" });
    }
  });

  // Medications Routes
  app.get('/api/medications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const medications = await storage.getUserMedications(userId);
      res.json(medications);
    } catch (error) {
      console.error("Error fetching medications:", error);
      res.status(500).json({ message: "Failed to fetch medications" });
    }
  });

  app.post('/api/medications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertMedicationSchema.parse(req.body);
      const medication = await storage.createMedication(userId, validatedData);
      res.json(medication);
    } catch (error) {
      console.error("Error creating medication:", error);
      res.status(500).json({ message: "Failed to create medication" });
    }
  });

  app.patch('/api/medications/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const validatedData = insertMedicationSchema.partial().parse(req.body);
      const medication = await storage.updateMedication(id, userId, validatedData);
      res.json(medication);
    } catch (error) {
      console.error("Error updating medication:", error);
      res.status(500).json({ message: "Failed to update medication" });
    }
  });

  app.delete('/api/medications/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      await storage.deleteMedication(id, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting medication:", error);
      res.status(500).json({ message: "Failed to delete medication" });
    }
  });

  // Allergies Routes
  app.get('/api/allergies', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const allergies = await storage.getUserAllergies(userId);
      res.json(allergies);
    } catch (error) {
      console.error("Error fetching allergies:", error);
      res.status(500).json({ message: "Failed to fetch allergies" });
    }
  });

  app.post('/api/allergies', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertAllergySchema.parse(req.body);
      const allergy = await storage.createAllergy(userId, validatedData);
      res.json(allergy);
    } catch (error) {
      console.error("Error creating allergy:", error);
      res.status(500).json({ message: "Failed to create allergy" });
    }
  });

  app.delete('/api/allergies/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      await storage.deleteAllergy(id, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting allergy:", error);
      res.status(500).json({ message: "Failed to delete allergy" });
    }
  });

  // Appointments Routes
  app.get('/api/appointments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const appointments = await storage.getUserAppointments(userId);
      res.json(appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  app.post('/api/appointments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(userId, validatedData);
      res.json(appointment);
    } catch (error) {
      console.error("Error creating appointment:", error);
      res.status(500).json({ message: "Failed to create appointment" });
    }
  });

  app.patch('/api/appointments/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const validatedData = insertAppointmentSchema.partial().parse(req.body);
      const appointment = await storage.updateAppointment(id, userId, validatedData);
      res.json(appointment);
    } catch (error) {
      console.error("Error updating appointment:", error);
      res.status(500).json({ message: "Failed to update appointment" });
    }
  });

  app.delete('/api/appointments/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      await storage.deleteAppointment(id, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting appointment:", error);
      res.status(500).json({ message: "Failed to delete appointment" });
    }
  });

  // Vaccinations Routes
  app.get('/api/vaccinations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const vaccinations = await storage.getUserVaccinations(userId);
      res.json(vaccinations);
    } catch (error) {
      console.error("Error fetching vaccinations:", error);
      res.status(500).json({ message: "Failed to fetch vaccinations" });
    }
  });

  app.post('/api/vaccinations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertVaccinationSchema.parse(req.body);
      const vaccination = await storage.createVaccination(userId, validatedData);
      res.json(vaccination);
    } catch (error) {
      console.error("Error creating vaccination:", error);
      res.status(500).json({ message: "Failed to create vaccination" });
    }
  });

  app.delete('/api/vaccinations/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      await storage.deleteVaccination(id, userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting vaccination:", error);
      res.status(500).json({ message: "Failed to delete vaccination" });
    }
  });

  // PDF Export Route
  app.get('/api/export/pdf', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const healthRecords = await storage.getUserHealthRecords(userId);
      const medications = await storage.getUserMedications(userId);
      const allergies = await storage.getUserAllergies(userId);
      const vaccinations = await storage.getUserVaccinations(userId);

      const doc = new PDFDocument();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="health-records.pdf"');
      doc.pipe(res);

      // Header
      doc.fontSize(20).text('HealthVault - Personal Health Records', { align: 'center' });
      doc.moveDown();

      // User Info
      doc.fontSize(16).text('Patient Information', { underline: true });
      doc.fontSize(12)
        .text(`Name: ${user?.firstName || ''} ${user?.lastName || ''}`)
        .text(`Email: ${user?.email || ''}`)
        .text(`Blood Type: ${user?.bloodType || 'Not specified'}`)
        .text(`Emergency Contact: ${user?.emergencyContact || 'Not specified'}`);
      doc.moveDown();

      // Health Records
      if (healthRecords.length > 0) {
        doc.fontSize(16).text('Health Records', { underline: true });
        healthRecords.forEach(record => {
          doc.fontSize(12)
            .text(`${record.title} - ${record.recordDate}`)
            .text(`  Type: ${record.recordType}`)
            .text(`  Value: ${record.value || 'N/A'}`)
            .text(`  Provider: ${record.provider || 'N/A'}`)
            .text(`  Description: ${record.description || 'N/A'}`);
          doc.moveDown(0.5);
        });
        doc.moveDown();
      }

      // Medications
      if (medications.length > 0) {
        doc.fontSize(16).text('Current Medications', { underline: true });
        medications.filter(med => med.isActive).forEach(medication => {
          doc.fontSize(12)
            .text(`${medication.name} - ${medication.dosage}`)
            .text(`  Frequency: ${medication.frequency}`)
            .text(`  Prescribed by: ${medication.prescribedBy || 'N/A'}`)
            .text(`  Instructions: ${medication.instructions || 'N/A'}`);
          doc.moveDown(0.5);
        });
        doc.moveDown();
      }

      // Allergies
      if (allergies.length > 0) {
        doc.fontSize(16).text('Allergies', { underline: true });
        allergies.forEach(allergy => {
          doc.fontSize(12)
            .text(`${allergy.allergen}`)
            .text(`  Severity: ${allergy.severity || 'Not specified'}`)
            .text(`  Reaction: ${allergy.reaction || 'Not specified'}`);
          doc.moveDown(0.5);
        });
        doc.moveDown();
      }

      // Vaccinations
      if (vaccinations.length > 0) {
        doc.fontSize(16).text('Vaccination History', { underline: true });
        vaccinations.forEach(vaccination => {
          doc.fontSize(12)
            .text(`${vaccination.vaccine} - ${vaccination.administeredDate}`)
            .text(`  Provider: ${vaccination.provider || 'N/A'}`)
            .text(`  Lot Number: ${vaccination.lotNumber || 'N/A'}`);
          doc.moveDown(0.5);
        });
      }

      doc.end();
    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).json({ message: "Failed to generate PDF" });
    }
  });

  // Data Export Routes
  app.get('/api/export/json', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const healthRecords = await storage.getUserHealthRecords(userId);
      const medications = await storage.getUserMedications(userId);
      const allergies = await storage.getUserAllergies(userId);
      const appointments = await storage.getUserAppointments(userId);
      const vaccinations = await storage.getUserVaccinations(userId);

      const exportData = {
        user,
        healthRecords,
        medications,
        allergies,
        appointments,
        vaccinations,
        exportedAt: new Date().toISOString(),
      };

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename="health-data.json"');
      res.json(exportData);
    } catch (error) {
      console.error("Error exporting JSON:", error);
      res.status(500).json({ message: "Failed to export data" });
    }
  });

  app.get('/api/export/csv', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const healthRecords = await storage.getUserHealthRecords(userId);
      const medications = await storage.getUserMedications(userId);
      const allergies = await storage.getUserAllergies(userId);

      let csv = '';
      
      // Health Records CSV
      csv += 'Health Records\n';
      csv += 'Title,Type,Value,Provider,Date,Description\n';
      healthRecords.forEach(record => {
        csv += `"${record.title}","${record.recordType}","${record.value || ''}","${record.provider || ''}","${record.recordDate}","${record.description || ''}"\n`;
      });
      
      csv += '\nMedications\n';
      csv += 'Name,Dosage,Frequency,Prescribed By,Active,Start Date,End Date\n';
      medications.forEach(med => {
        csv += `"${med.name}","${med.dosage}","${med.frequency}","${med.prescribedBy || ''}","${med.isActive}","${med.startDate || ''}","${med.endDate || ''}"\n`;
      });
      
      csv += '\nAllergies\n';
      csv += 'Allergen,Severity,Reaction\n';
      allergies.forEach(allergy => {
        csv += `"${allergy.allergen}","${allergy.severity || ''}","${allergy.reaction || ''}"\n`;
      });

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="health-data.csv"');
      res.send(csv);
    } catch (error) {
      console.error("Error exporting CSV:", error);
      res.status(500).json({ message: "Failed to export data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
