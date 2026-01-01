import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { User, Mail, Lock, Building2, CheckCircle2, ArrowRight } from "lucide-react"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col md:flex-row overflow-x-hidden">
      {/* Left Side: Professional Branding */}
      <div className="relative hidden md:flex flex-1 flex-col justify-between p-16 overflow-hidden border-r border-border">
        {/* Subtle decorative background elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-primary/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="size-11 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-lg shadow-primary/20">
            H
          </div>
          <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70">
            HRIS Pro
          </span>
        </div>

        <div className="relative z-10 space-y-10 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-balance">
              The <span className="text-primary italic">complete</span> workforce platform.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              Empower your HR team with AI-driven analytics, seamless payroll, and automated attendance tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-4">
            {[
              "Automated Payroll & Tax Compliance",
              "Smart Attendance & Leave Management",
              "Performance Reviews & Goal Tracking",
              "Employee Self-Service Portal",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3 group cursor-default">
                <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <CheckCircle2 className="text-primary size-3.5" />
                </div>
                <span className="font-medium text-lg text-foreground/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-sm text-muted-foreground border-t border-border/50 pt-8">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-green-500 animate-pulse" />
              System Status: Optimal
            </span>
          </div>
          <span>&copy; 2026 HRIS Pro System</span>
        </div>
      </div>

      {/* Right Side: Centered Form Section */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-20 bg-linear-to-b from-transparent to-muted/20">
        <div className="w-full max-w-[420px] space-y-10">
          {/* Mobile Logo */}
          <div className="md:hidden flex flex-col items-center gap-4 mb-8">
            <div className="size-14 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-xl shadow-primary/20">
              H
            </div>
            <span className="text-2xl font-bold tracking-tight">HRIS Pro</span>
          </div>

          <div className="space-y-3 text-center md:text-left">
            <h2 className="text-4xl font-bold tracking-tight">Create your account</h2>
            <p className="text-muted-foreground text-lg">Set up your workspace in less than 2 minutes.</p>
          </div>

          <form className="space-y-8">
            <div className="space-y-5">
              <div className="space-y-2.5">
                <label className="text-sm font-semibold tracking-wide text-foreground/70" htmlFor="full-name">
                  Full Name
                </label>
                <InputGroup className="h-13 bg-card border-border/60 hover:border-primary/50 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/5 transition-all duration-300">
                  <InputGroupAddon className="pl-4">
                    <User className="size-4.5 opacity-40" />
                  </InputGroupAddon>
                  <InputGroupInput id="full-name" placeholder="E.g. Alexander Pierce" className="text-base py-4" />
                </InputGroup>
              </div>

              <div className="space-y-2.5">
                <label className="text-sm font-semibold tracking-wide text-foreground/70" htmlFor="email">
                  Work Email Address
                </label>
                <InputGroup className="h-13 bg-card border-border/60">
                  <InputGroupAddon className="pl-4">
                    <Mail className="size-4.5 opacity-40" />
                  </InputGroupAddon>
                  <InputGroupInput id="email" type="email" placeholder="name@company.com" className="text-base py-4" />
                </InputGroup>
              </div>

              <div className="space-y-2.5">
                <label className="text-sm font-semibold tracking-wide text-foreground/70" htmlFor="company">
                  Organization Name
                </label>
                <InputGroup className="h-13 bg-card border-border/60">
                  <InputGroupAddon className="pl-4">
                    <Building2 className="size-4.5 opacity-40" />
                  </InputGroupAddon>
                  <InputGroupInput id="company" placeholder="Acme International" className="text-base py-4" />
                </InputGroup>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold tracking-wide text-foreground/70" htmlFor="password">
                    Password
                  </label>
                </div>
                <InputGroup className="h-13 bg-card border-border/60">
                  <InputGroupAddon className="pl-4">
                    <Lock className="size-4.5 opacity-40" />
                  </InputGroupAddon>
                  <InputGroupInput id="password" type="password" placeholder="••••••••" className="text-base py-4" />
                </InputGroup>
                <div className="flex gap-1.5 mt-2 ml-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-1 flex-1 bg-muted rounded-full" />
                  ))}
                  <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider ml-2">
                    Security: High
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                className="w-full h-14 font-bold text-lg bg-primary hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 rounded-xl group"
                size="lg"
              >
                Get Started
                <ArrowRight className="size-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <p className="text-center text-xs text-muted-foreground leading-relaxed px-4">
                By clicking "Get Started", you agree to our{" "}
                <a href="#" className="font-bold text-foreground hover:text-primary transition-colors">
                  Terms of Service
                </a>{" "}
                and acknowledge our{" "}
                <a href="#" className="font-bold text-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            <div className="text-center pt-8">
              <p className="text-base text-muted-foreground">
                Already have an account?{" "}
                <a href="#" className="text-primary font-bold hover:text-primary/80 transition-colors">
                  Sign in
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
