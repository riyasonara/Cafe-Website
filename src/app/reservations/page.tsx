"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageTransition } from "@/components/animations/PageTransition";
import { reservationSchema, ReservationFormData } from "@/lib/schemas";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircle2, Calendar, Clock, Users, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";

export default function ReservationsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<ReservationFormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      guests: "2",
    }
  });

  const onSubmit = async (data: ReservationFormData) => {
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmittedData(data);
    setIsSubmitted(true);
    reset();
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Reservations"
        title="Book a Table"
        description="Reserve our quiet corner booths, group worktables, or a spot in our private roastery cupping room for your next gathering."
        image={PAGE_HERO_IMAGES.reservations}
      />

      {/* Form Section */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto max-w-3xl">
          {isSubmitted && submittedData ? (
            <Card className="p-8 md:p-12 flex flex-col items-center text-center gap-6 border-emerald-900/20 shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                <CheckCircle2 size={36} />
              </div>
              
              <div className="flex flex-col gap-2">
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-[var(--fg)]">
                  Reservation Confirmed!
                </h2>
                <p className="text-sm text-[var(--muted-color)] max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[var(--fg)]">{submittedData.name}</span>. Your booking details have been successfully registered. A confirmation email has been sent to <span className="text-[var(--fg)] font-medium">{submittedData.email}</span>.
                </p>
              </div>

              {/* Booking Summary details */}
              <div className="grid grid-cols-3 gap-4 border-t border-b border-[var(--border-color)] py-6 my-2 w-full max-w-md text-xs md:text-sm text-[var(--fg)] font-semibold">
                <div className="flex flex-col items-center gap-1.5">
                  <Calendar size={18} className="text-[var(--color-caramel)]" />
                  <span className="text-[10px] text-[var(--muted-color)] uppercase tracking-wider font-semibold">Date</span>
                  <span>{submittedData.date}</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <Clock size={18} className="text-[var(--color-caramel)]" />
                  <span className="text-[10px] text-[var(--muted-color)] uppercase tracking-wider font-semibold">Time</span>
                  <span>{submittedData.time}</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <Users size={18} className="text-[var(--color-caramel)]" />
                  <span className="text-[10px] text-[var(--muted-color)] uppercase tracking-wider font-semibold">Guests</span>
                  <span>{submittedData.guests} People</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-2">
                <p className="text-xs text-[var(--muted-color)] italic max-w-xs leading-relaxed">
                  * Table reservations are held for 15 minutes. Please contact us at +1 (555) 123-4567 for immediate changes.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-2 self-center cursor-pointer">
                  Make Another Booking
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="p-8 md:p-12 shadow-2xl">
              <SectionHeading
                title="Secure Your Corner"
                subtitle="Walk-ins are always welcome, but booking is recommended for peak weekend brunch slots and corporate groups."
                center={false}
                className="mb-8"
              />
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <Input
                    label="Full Name"
                    placeholder="Enter your name"
                    {...register("name")}
                    error={errors.name?.message}
                  />
                  {/* Email */}
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter email address"
                    {...register("email")}
                    error={errors.email?.message}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Phone */}
                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="(555) 000-0000"
                    {...register("phone")}
                    error={errors.phone?.message}
                  />
                  {/* Date */}
                  <Input
                    label="Date"
                    type="date"
                    {...register("date")}
                    error={errors.date?.message}
                  />
                  {/* Time */}
                  <Input
                    label="Time"
                    type="time"
                    {...register("time")}
                    error={errors.time?.message}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {/* Guests */}
                  <div className="w-full">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-color)] mb-2">
                      Number of Guests
                    </label>
                    <select
                      {...register("guests")}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] transition-colors focus:border-[var(--color-caramel)] focus:outline-none text-sm cursor-pointer"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5 People</option>
                      <option value="6">6 People</option>
                      <option value="7">7 People</option>
                      <option value="8">8+ People (Event room)</option>
                    </select>
                    {errors.guests && (
                      <p className="text-red-500 text-xs mt-1">{errors.guests.message}</p>
                    )}
                  </div>
                  
                  {/* Notes */}
                  <Textarea
                    label="Special Notes or Requests (Optional)"
                    placeholder="E.g., high chair, vegan menu preference, quiet booth request..."
                    {...register("notes")}
                    error={errors.notes?.message}
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto cursor-pointer">
                    {isSubmitting ? "Confirming..." : "Confirm Reservation"}
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
