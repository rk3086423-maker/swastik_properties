"use client";

import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Home buyer, Pune",
    quote:
      "Swastik Properties made our search simple. The team was responsive and we found a flat that matched our budget within weeks.",
  },
  {
    name: "Rahul Verma",
    role: "Seller, Mumbai",
    quote:
      "Listing was straightforward and enquiries were handled professionally. Recommended for anyone selling in the city.",
  },
  {
    name: "Anita Desai",
    role: "Investor",
    quote:
      "Clear listings, good photos, and honest details. I use the site whenever I compare options before site visits.",
  },
];

const faqs = [
  {
    q: "How do I schedule a site visit?",
    a: "Send an enquiry from the property page or call us. Our team will coordinate with the seller and confirm a convenient time.",
  },
  {
    q: "Are listings verified?",
    a: "Seller listings go through an admin review before they appear publicly. We aim to keep information accurate and up to date.",
  },
  {
    q: "What fees do buyers pay?",
    a: "Browsing and enquiries on the platform are free. Any brokerage or legal fees depend on your agreement with us or third parties.",
  },
  {
    q: "How can I list my property?",
    a: "Register as a seller, complete your profile, and use Add Property from your dashboard. Upload photos and details; once approved, your listing goes live.",
  },
];

export function HomeTestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 scroll-mt-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">What people say</h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          Stories from buyers and sellers who used Swastik Properties.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <Card key={t.name} className="border shadow-sm">
              <CardContent className="pt-6">
                <p className="text-muted-foreground italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContactSection() {
  return (
    <section id="contact" className="py-16 scroll-mt-20 bg-muted/40">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Contact us</h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          Have questions about a listing or need help? Reach out—we respond within business hours.
        </p>
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
            <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Phone</p>
              <p className="text-muted-foreground">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
            <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Email</p>
              <p className="text-muted-foreground">info@swastikproperties.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
            <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Office</p>
              <p className="text-muted-foreground">
                Swastik Properties, Business District, India
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-card border">
            <MessageCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Hours</p>
              <p className="text-muted-foreground">Mon–Sat, 10:00–19:00 IST</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFaqSection() {
  return (
    <section id="faq" className="py-16 scroll-mt-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Frequently asked questions</h2>
        <p className="text-center text-muted-foreground mb-10">
          Quick answers about using Swastik Properties.
        </p>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
