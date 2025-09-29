import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, TrendingUp, PieChart, Shield } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <Wallet className="w-5 h-5 text-white" />
            <span className="text-white font-medium">Smart Financial Management</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            WALLETIE
            <span className="block text-2xl md:text-3xl font-light mt-2 text-white/90">
              Take Control of Your Finances
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            A powerful expense tracker built by students, for everyone. 
            Save more, spend smarter, and achieve your financial goals.
          </p>
          
          <Button 
            onClick={onGetStarted}
            size="lg"
            className="px-8 py-6 text-lg font-semibold bg-white text-primary hover:bg-white/90 shadow-elegant transition-all duration-300 hover:scale-105"
          >
            Get Started Free
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Manage Money
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built with modern technology and designed for simplicity
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Expense Tracking"
              description="Track every expense with smart categorization and monthly organization"
            />
            <FeatureCard
              icon={<PieChart className="w-8 h-8" />}
              title="Savings Goals"
              description="Set budgets and watch your savings grow with visual progress tracking"
            />
            <FeatureCard
              icon={<Wallet className="w-8 h-8" />}
              title="Monthly Reports"
              description="Get detailed insights into your spending patterns and financial health"
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Secure & Private"
              description="Your financial data is encrypted and stored securely with complete privacy"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            About Walletie
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Walletie is a student-driven initiative aimed at helping people manage their personal finances effectively. 
            Our mission is to provide easy-to-use tools and resources to enable users to save more and better 
            understand their financial health. Built with modern web technologies and a focus on user experience, 
            we're making financial management accessible to everyone.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground mb-2">
            © 2024 Walletie. All rights reserved.
          </p>
          <p className="text-muted-foreground">
            Built with ❤️ by students, for everyone
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) {
  return (
    <Card className="border-0 shadow-card bg-gradient-card hover:shadow-elegant transition-all duration-300 hover:scale-105">
      <CardContent className="p-6 text-center">
        <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-glow">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}