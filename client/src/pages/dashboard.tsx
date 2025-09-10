import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Heart, 
  Pill, 
  Calendar, 
  AlertTriangle, 
  Syringe, 
  Download, 
  Plus, 
  Edit, 
  Trash2, 
  User,
  FileText,
  Shield,
  Database,
  UserPlus
} from "lucide-react";
import HealthRecordForm from "@/components/health-record-form";
import MedicationForm from "@/components/medication-form";
import AllergyForm from "@/components/allergy-form";

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedMedication, setSelectedMedication] = useState(null);
  const [isRecordDialogOpen, setIsRecordDialogOpen] = useState(false);
  const [isMedicationDialogOpen, setIsMedicationDialogOpen] = useState(false);
  const [isAllergyDialogOpen, setIsAllergyDialogOpen] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, authLoading, toast]);

  // Data queries
  const { data: healthRecords = [] } = useQuery({
    queryKey: ["/api/health-records"],
    enabled: !!user,
  });

  const { data: medications = [] } = useQuery({
    queryKey: ["/api/medications"],
    enabled: !!user,
  });

  const { data: allergies = [] } = useQuery({
    queryKey: ["/api/allergies"],
    enabled: !!user,
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["/api/appointments"],
    enabled: !!user,
  });

  const { data: vaccinations = [] } = useQuery({
    queryKey: ["/api/vaccinations"],
    enabled: !!user,
  });

  // Mutations
  const deleteHealthRecordMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/health-records/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/health-records"] });
      toast({ title: "Success", description: "Health record deleted successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete health record",
        variant: "destructive",
      });
    },
  });

  const deleteMedicationMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/medications/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/medications"] });
      toast({ title: "Success", description: "Medication deleted successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete medication",
        variant: "destructive",
      });
    },
  });

  const deleteAllergyMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/allergies/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/allergies"] });
      toast({ title: "Success", description: "Allergy deleted successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete allergy",
        variant: "destructive",
      });
    },
  });

  // Export functions
  const exportPDF = () => {
    window.open('/api/export/pdf', '_blank');
  };

  const exportJSON = () => {
    window.open('/api/export/json', '_blank');
  };

  const exportCSV = () => {
    window.open('/api/export/csv', '_blank');
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const activeMedications = medications.filter(med => med.isActive);
  const upcomingAppointments = appointments.filter(apt => 
    new Date(apt.appointmentDate) > new Date() && !apt.isCompleted
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-lg p-2">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">HealthVault</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                onClick={exportPDF}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-export-pdf"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-accent-foreground" />
                </div>
                <span className="text-foreground font-medium" data-testid="text-username">
                  {user.firstName} {user.lastName}
                </span>
              </div>
              <Button 
                variant="outline"
                onClick={() => window.location.href = '/api/logout'}
                data-testid="button-logout"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 glass-card">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="records" data-testid="tab-records">Records</TabsTrigger>
            <TabsTrigger value="medications" data-testid="tab-medications">Medications</TabsTrigger>
            <TabsTrigger value="allergies" data-testid="tab-allergies">Allergies</TabsTrigger>
            <TabsTrigger value="export" data-testid="tab-export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Profile and Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Profile</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground" data-testid="text-profile-name">
                          {user.firstName} {user.lastName}
                        </h3>
                        <p className="text-muted-foreground" data-testid="text-profile-email">{user.email}</p>
                        <p className="text-sm text-muted-foreground" data-testid="text-profile-blood-type">
                          Blood Type: {user.bloodType || 'Not specified'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Emergency Contact</span>
                        <span className="text-foreground font-medium" data-testid="text-emergency-contact">
                          {user.emergencyContact || 'Not specified'}
                        </span>
                      </div>
                      {user.emergencyPhone && (
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Emergency Phone</span>
                          <span className="text-foreground font-medium" data-testid="text-emergency-phone">
                            {user.emergencyPhone}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="lg:col-span-2">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="glass-card border-border text-center">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Pill className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-foreground" data-testid="stat-medications">
                        {activeMedications.length}
                      </div>
                      <div className="text-sm text-muted-foreground">Active Meds</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="glass-card border-border text-center">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Calendar className="w-6 h-6 text-accent" />
                      </div>
                      <div className="text-2xl font-bold text-foreground" data-testid="stat-appointments">
                        {upcomingAppointments.length}
                      </div>
                      <div className="text-sm text-muted-foreground">Upcoming</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="glass-card border-border text-center">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <AlertTriangle className="w-6 h-6 text-yellow-500" />
                      </div>
                      <div className="text-2xl font-bold text-foreground" data-testid="stat-allergies">
                        {allergies.length}
                      </div>
                      <div className="text-sm text-muted-foreground">Allergies</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="glass-card border-border text-center">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Syringe className="w-6 h-6 text-green-500" />
                      </div>
                      <div className="text-2xl font-bold text-foreground" data-testid="stat-vaccinations">
                        {vaccinations.length}
                      </div>
                      <div className="text-sm text-muted-foreground">Vaccinations</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card className="glass-card border-border mt-6">
                  <CardHeader>
                    <CardTitle>Recent Health Records</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {healthRecords.length === 0 ? (
                      <p className="text-muted-foreground text-center py-4">
                        No health records yet. Add your first record to get started.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {healthRecords.slice(0, 3).map((record) => (
                          <div 
                            key={record.id} 
                            className="flex items-center justify-between p-3 bg-muted/20 rounded-lg"
                            data-testid={`record-item-${record.id}`}
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <FileText className="w-4 h-4 text-primary-foreground" />
                              </div>
                              <div>
                                <p className="text-foreground font-medium">{record.title}</p>
                                <p className="text-sm text-muted-foreground">{record.recordType}</p>
                              </div>
                            </div>
                            <span className="text-sm text-accent font-medium">
                              {new Date(record.recordDate).toLocaleDateString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="records" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Health Records</h2>
              <Dialog open={isRecordDialogOpen} onOpenChange={setIsRecordDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    data-testid="button-add-record"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Record
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-border">
                  <DialogHeader>
                    <DialogTitle>
                      {selectedRecord ? 'Edit Health Record' : 'Add Health Record'}
                    </DialogTitle>
                  </DialogHeader>
                  <HealthRecordForm 
                    record={selectedRecord}
                    onSuccess={() => {
                      setIsRecordDialogOpen(false);
                      setSelectedRecord(null);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {healthRecords.length === 0 ? (
                <Card className="glass-card border-border">
                  <CardContent className="p-8 text-center">
                    <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      No health records yet. Add your first record to start tracking your health data.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                healthRecords.map((record) => (
                  <Card key={record.id} className="glass-card border-border">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-foreground">{record.title}</h4>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedRecord(record);
                              setIsRecordDialogOpen(true);
                            }}
                            data-testid={`button-edit-record-${record.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteHealthRecordMutation.mutate(record.id)}
                            data-testid={`button-delete-record-${record.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Type:</span>
                          <Badge variant="secondary">{record.recordType}</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Date:</span>
                          <span className="text-sm text-foreground">
                            {new Date(record.recordDate).toLocaleDateString()}
                          </span>
                        </div>
                        {record.value && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Value:</span>
                            <span className="text-sm text-foreground">{record.value}</span>
                          </div>
                        )}
                        {record.provider && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Provider:</span>
                            <span className="text-sm text-foreground">{record.provider}</span>
                          </div>
                        )}
                        {record.description && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground">Description:</p>
                            <p className="text-sm text-foreground">{record.description}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="medications" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Medications</h2>
              <Dialog open={isMedicationDialogOpen} onOpenChange={setIsMedicationDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    data-testid="button-add-medication"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Medication
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-border">
                  <DialogHeader>
                    <DialogTitle>
                      {selectedMedication ? 'Edit Medication' : 'Add Medication'}
                    </DialogTitle>
                  </DialogHeader>
                  <MedicationForm 
                    medication={selectedMedication}
                    onSuccess={() => {
                      setIsMedicationDialogOpen(false);
                      setSelectedMedication(null);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {medications.length === 0 ? (
                <Card className="glass-card border-border">
                  <CardContent className="p-8 text-center">
                    <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      No medications yet. Add your first medication to start tracking.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                medications.map((medication) => (
                  <Card key={medication.id} className="glass-card border-border">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-foreground">{medication.name}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge variant={medication.isActive ? "default" : "secondary"}>
                            {medication.isActive ? "Active" : "Inactive"}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedMedication(medication);
                              setIsMedicationDialogOpen(true);
                            }}
                            data-testid={`button-edit-medication-${medication.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteMedicationMutation.mutate(medication.id)}
                            data-testid={`button-delete-medication-${medication.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Dosage:</span>
                          <span className="text-sm text-foreground">{medication.dosage}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Frequency:</span>
                          <span className="text-sm text-foreground">{medication.frequency}</span>
                        </div>
                        {medication.prescribedBy && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Prescribed by:</span>
                            <span className="text-sm text-foreground">{medication.prescribedBy}</span>
                          </div>
                        )}
                        {medication.instructions && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground">Instructions:</p>
                            <p className="text-sm text-foreground">{medication.instructions}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="allergies" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Allergies</h2>
              <Dialog open={isAllergyDialogOpen} onOpenChange={setIsAllergyDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    data-testid="button-add-allergy"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Allergy
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border-border">
                  <DialogHeader>
                    <DialogTitle>Add Allergy</DialogTitle>
                  </DialogHeader>
                  <AllergyForm 
                    onSuccess={() => {
                      setIsAllergyDialogOpen(false);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {allergies.length === 0 ? (
                <Card className="glass-card border-border">
                  <CardContent className="p-8 text-center">
                    <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      No allergies recorded. Add any known allergies to keep your health providers informed.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                allergies.map((allergy) => (
                  <Card key={allergy.id} className="glass-card border-border border-yellow-500/20 bg-yellow-500/5">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-5 h-5 text-yellow-500" />
                          <h4 className="font-medium text-foreground">{allergy.allergen}</h4>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteAllergyMutation.mutate(allergy.id)}
                          data-testid={`button-delete-allergy-${allergy.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {allergy.severity && (
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Severity:</span>
                            <Badge variant={
                              allergy.severity === 'severe' ? 'destructive' : 
                              allergy.severity === 'moderate' ? 'default' : 'secondary'
                            }>
                              {allergy.severity}
                            </Badge>
                          </div>
                        )}
                        {allergy.reaction && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground">Reaction:</p>
                            <p className="text-sm text-foreground">{allergy.reaction}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="export" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Data Management</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-primary" />
                    <span>PDF Report</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Download your complete health history as a formatted PDF document.
                  </p>
                  <Button 
                    onClick={exportPDF}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    data-testid="button-export-pdf-detailed"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Generate PDF Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Database className="w-5 h-5 text-accent" />
                    <span>JSON Export</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Export your data in JSON format for backup or integration with other systems.
                  </p>
                  <Button 
                    onClick={exportJSON}
                    variant="outline"
                    className="w-full"
                    data-testid="button-export-json"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download JSON
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-green-500" />
                    <span>CSV Export</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Export your data in CSV format for spreadsheet analysis or sharing.
                  </p>
                  <Button 
                    onClick={exportCSV}
                    variant="outline"
                    className="w-full"
                    data-testid="button-export-csv"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download CSV
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Separator />

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-yellow-500" />
                  <span>Security & Compliance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h4 className="font-medium text-foreground">HIPAA Compliant</h4>
                    <p className="text-sm text-muted-foreground">Your data is protected according to healthcare standards</p>
                  </div>
                  <div>
                    <Database className="w-8 h-8 text-accent mx-auto mb-2" />
                    <h4 className="font-medium text-foreground">Encrypted Storage</h4>
                    <p className="text-sm text-muted-foreground">All health data is encrypted at rest and in transit</p>
                  </div>
                  <div>
                    <UserPlus className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <h4 className="font-medium text-foreground">Controlled Access</h4>
                    <p className="text-sm text-muted-foreground">Share securely with healthcare providers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
