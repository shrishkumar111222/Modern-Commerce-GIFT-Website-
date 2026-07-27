"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const reasons = [
  { value: "general", label: "General Inquiry" },
  { value: "bulk", label: "Bulk / Corporate Order" },
  { value: "availability", label: "Product Availability" },
  { value: "return", label: "Return / Refund" },
  { value: "other", label: "Other" },
];

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a valid phone number")
    .max(15, "Enter a valid phone number"),
  reason: z.string(),
  message: z.string().trim().min(10, "Tell us a little more (min. 10 characters)"),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm({ defaultReason = "general" }: { defaultReason?: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { reason: defaultReason },
  });

  async function onSubmit(values: ContactValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset({ ...values, name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border-border bg-surface-muted flex flex-col items-center gap-3 rounded-2xl border p-10 text-center">
        <CheckCircle2 className="text-green-700 h-10 w-10" />
        <h3 className="text-ink text-lg font-bold">Message sent!</h3>
        <p className="text-ink-muted max-w-sm text-sm">
          Thanks for reaching out — our team typically responds within a few hours during business
          time. For urgent questions, WhatsApp us directly.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Full Name</Label>
          <Input
            id="contact-name"
            {...register("name")}
            aria-invalid={!!errors.name}
            placeholder="Jane Doe"
          />
          {errors.name && (
            <p role="alert" className="text-red-700 mt-1 text-xs">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="contact-phone">Phone Number</Label>
          <Input
            id="contact-phone"
            type="tel"
            {...register("phone")}
            aria-invalid={!!errors.phone}
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p role="alert" className="text-red-700 mt-1 text-xs">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="contact-email">Email Address</Label>
        <Input
          id="contact-email"
          type="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p role="alert" className="text-red-700 mt-1 text-xs">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="contact-reason">I&apos;m reaching out about</Label>
        <select
          id="contact-reason"
          {...register("reason")}
          className="border-border text-ink focus:border-primary-600 h-11 w-full rounded-xl border bg-white px-4 text-sm focus:outline-none"
        >
          {reasons.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          {...register("message")}
          aria-invalid={!!errors.message}
          placeholder="How can we help?"
        />
        {errors.message && (
          <p role="alert" className="text-red-700 mt-1 text-xs">
            {errors.message.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="text-red-700 text-sm">
          Something went wrong sending your message. Please try again or WhatsApp us directly.
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="self-start">
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
