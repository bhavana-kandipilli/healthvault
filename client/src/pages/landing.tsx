import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Shield, Download, Users } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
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
            
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Your Health,
              <span className="text-primary"> Secured</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Manage your personal health records, track medications, and stay on top of your wellness journey with our secure, eco-friendly platform.
            </p>
            
            <Button 
              size="lg"
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-4 h-auto"
              data-testid="button-get-started"
            >
              Get Started Today
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <Card className="glass-card border-border">
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Secure & Private</h3>
                <p className="text-sm text-muted-foreground">
                  End-to-end encryption and HIPAA compliance ensure your health data stays private.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardContent className="p-6 text-center">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Complete Records</h3>
                <p className="text-sm text-muted-foreground">
                  Track medications, allergies, appointments, and vitals all in one place.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardContent className="p-6 text-center">
                <Download className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Easy Export</h3>
                <p className="text-sm text-muted-foreground">
                  Export your data as PDF, JSON, or CSV for sharing with healthcare providers.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardContent className="p-6 text-center">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Controlled Access</h3>
                <p className="text-sm text-muted-foreground">
                  Share your records with healthcare providers through secure, temporary access.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="glass-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="bg-primary rounded-lg p-2">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-foreground font-medium">HealthVault - Secure Health Records</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>HIPAA Compliant</span>
              <span>•</span>
              <span>End-to-End Encrypted</span>
              <span>•</span>
              <span>Eco-Friendly Design</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
