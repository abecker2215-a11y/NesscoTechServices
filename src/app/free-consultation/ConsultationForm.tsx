"use client";

import { Button, Input, Textarea, Select, Alert } from "@/components/ui";
import { Send, CheckCircle, Loader2, ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";

type Step = 1 | 2;

const initialData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  employees: "",
  currentIt: "none",
  painPoints: "",
  honeypot: "",
};

export default function ConsultationForm() {
  const [formData, setFormData] = useState(initialData);
  const [step, setStep] = useState<Step>(1);
  const [startedAt] = useState(() => new Date().toISOString());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const startedRef = useRef(false);
  const submittedRef = useRef(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const isFirstRender = useRef(true);

  // Abandonment tracking (best-effort on tab-close).
  useEffect(() => {
    const onPageHide = () => {
      if (startedRef.current && !submittedRef.current) {
        trackEvent("consultation_abandon", { step });
      }
    };
    window.addEventListener("pagehide", onPageHide);
    return () => window.removeEventListener("pagehide", onPageHide);
  }, [step]);

  // Move focus to the first field when the step changes (not on first mount).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (step === 1) {
      firstFieldRef.current?.focus();
    } else {
      document.getElementById("employees")?.focus();
    }
  }, [step]);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("consultation_start");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep = (target: Step): boolean => {
    const newErrors: Record<string, string> = {};
    if (target === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email address";
      if (!formData.company.trim()) newErrors.company = "Company name is required";
      if (formData.phone.trim() && !/^\+?1?\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
        newErrors.phone = "Invalid phone number (10 digits)";
      }
    } else {
      if (!formData.employees) newErrors.employees = "Number of employees is required";
      if (!formData.currentIt) newErrors.currentIt = "Current IT setup is required";
      if (!formData.painPoints.trim()) newErrors.painPoints = "Tell us about your challenges";
      else if (formData.painPoints.trim().length < 10) {
        newErrors.painPoints = "Please provide more detail (at least 10 characters)";
      }
    }
    if (formData.honeypot) newErrors.honeypot = "Spam detected";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goToStep = (next: Step) => {
    setStep(next);
    setErrors({});
    trackEvent("consultation_step", { step: next });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (validateStep(1)) goToStep(2);
      return;
    }
    if (!validateStep(2)) return;
    setSubmitStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone.replace(/\D/g, ""),
          company: formData.company,
          employees: formData.employees,
          currentIt: formData.currentIt,
          message: formData.painPoints,
          subject: "consultation",
          honeypot: formData.honeypot,
          startedAt,
        }),
      });
      if (response.ok) {
        submittedRef.current = true;
        setSubmitStatus("success");
        trackEvent("consultation_request", { employees: formData.employees, currentIt: formData.currentIt });
        trackEvent("managed_it_assessment_request", { employees: formData.employees, currentIt: formData.currentIt });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="rounded-lg border border-border bg-background p-8 text-center">
        <CheckCircle className="mx-auto mb-6 h-16 w-16 text-success" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-foreground mb-4">Consultation Requested</h2>
        <p className="text-muted-foreground mb-8">
          Thanks! We&apos;ll review your submission and work to address your request as quickly as possible. Want to skip
          the wait? Pick a time on the calendar now.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="#booking">Pick a time now</Button>
          <Button variant="outline" href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
            <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
            Call {siteConfig.phone}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitStatus === "error" && (
        <Alert variant="destructive" title="Submission Failed">
          Something went wrong. Please try again or call us directly at {siteConfig.phone}.
        </Alert>
      )}

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span aria-live="polite">
          Step {step} of 2 &mdash; {step === 1 ? "About you" : "About your IT"}
        </span>
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className={`h-1.5 w-8 rounded-full ${step >= 1 ? "bg-primary" : "bg-border"}`} />
          <span className={`h-1.5 w-8 rounded-full ${step >= 2 ? "bg-primary" : "bg-border"}`} />
        </div>
      </div>

      {step === 1 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <Input
              ref={firstFieldRef}
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onFocus={markStarted}
              placeholder="John Doe"
              required
              autoComplete="name"
              error={errors.name}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
              Work Email <span className="text-red-500">*</span>
            </label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onFocus={markStarted}
              placeholder="john@company.com"
              required
              autoComplete="email"
              error={errors.email}
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-foreground mb-1">
              Company Name <span className="text-red-500">*</span>
            </label>
            <Input
              id="company"
              type="text"
              value={formData.company}
              onChange={(e) => handleChange("company", e.target.value)}
              onFocus={markStarted}
              placeholder="Acme Corp"
              required
              autoComplete="organization"
              error={errors.company}
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">
              Phone <span className="text-muted-foreground">(optional)</span>
            </label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              onFocus={markStarted}
              placeholder="(813) 555-0123"
              autoComplete="tel"
              error={errors.phone}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="employees" className="block text-sm font-medium text-foreground mb-1">
                Number of Employees <span className="text-red-500">*</span>
              </label>
              <Select
                id="employees"
                value={formData.employees}
                onChange={(e) => handleChange("employees", e.target.value)}
                options={[
                  { value: "1-4", label: "1-4 employees" },
                  { value: "5-10", label: "5-10 employees" },
                  { value: "11-25", label: "11-25 employees" },
                  { value: "26-50", label: "26-50 employees" },
                  { value: "51-100", label: "51-100 employees" },
                  { value: "100+", label: "100+ employees" },
                ]}
                placeholder="Select employee count"
                required
                error={errors.employees}
              />
            </div>
            <div>
              <label htmlFor="currentIt" className="block text-sm font-medium text-foreground mb-1">
                Current IT Setup <span className="text-red-500">*</span>
              </label>
              <Select
                id="currentIt"
                value={formData.currentIt}
                onChange={(e) => handleChange("currentIt", e.target.value)}
                options={[
                  { value: "none", label: "No dedicated IT (you handle it)" },
                  { value: "internal", label: "Internal IT staff (1-2 people)" },
                  { value: "team", label: "Internal IT team (3+ people)" },
                  { value: "msp", label: "Current MSP/outsourced IT" },
                  { value: "break-fix", label: "Break-fix as needed" },
                ]}
                placeholder="Select current setup"
                required
                error={errors.currentIt}
              />
            </div>
          </div>

          <div>
            <label htmlFor="painPoints" className="block text-sm font-medium text-foreground mb-1">
              Biggest IT Challenges <span className="text-red-500">*</span>
            </label>
            <Textarea
              id="painPoints"
              value={formData.painPoints}
              onChange={(e) => handleChange("painPoints", e.target.value)}
              placeholder="What’s not working? (e.g., frequent downtime, security concerns, slow support, no backup testing, compliance needs, scaling issues)"
              rows={4}
              required
              error={errors.painPoints}
            />
          </div>
        </div>
      )}

      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={(e) => handleChange("honeypot", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
        aria-hidden="true"
      />

      <div className="flex flex-col sm:flex-row items-center gap-3">
        {step === 2 && (
          <Button
            variant="outline"
            onClick={(e) => {
              e.preventDefault();
              goToStep(1);
            }}
          >
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Back
          </Button>
        )}
        <Button className="w-full sm:w-auto" loading={submitStatus === "submitting"}>
          {submitStatus === "submitting" ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
            </>
          ) : step === 1 ? (
            <>
              Continue <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Send Request <Send className="ml-2 h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>

      <p className="text-sm text-muted-foreground text-center">
        No spam, no sales script. We don&apos;t share your information.
      </p>
    </form>
  );
}