"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageTransition } from "@/components/animations/PageTransition";
import { careerSchema, CareerFormData } from "@/lib/schemas";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { careers } from "@/data/careers";
import { CheckCircle2, ChevronRight, Briefcase, MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";

export default function CareersPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedJob, setSelectedJob] = useState<string>("c1");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormData>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      position: "Barista",
    }
  });

  const onSubmit = async () => {
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const currentJobDetail = careers.find(j => j.id === selectedJob) || careers[0];

  return (
    <PageTransition>
      <PageHero
        eyebrow="Join the Crew"
        title="Careers at Velvet"
        description="Do you love specialty coffee, hospitality, and artisanal pastry baking? Explore our open positions and join our team."
        image={PAGE_HERO_IMAGES.careers}
      />

      {/* Careers Section */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Job Selector List */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h3 className="font-heading font-bold text-xl text-[var(--fg)] mb-2 px-2">
                Open Positions
              </h3>
              <div className="flex flex-col gap-3">
                {careers.map((job) => {
                  const isSelected = selectedJob === job.id;
                  return (
                    <button
                      key={job.id}
                      onClick={() => setSelectedJob(job.id)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? "bg-[var(--surface-hover)] border-[var(--color-caramel)] shadow-md text-[var(--color-caramel)]"
                          : "bg-[var(--surface)] border-[var(--border-color)] text-[var(--fg)] hover:bg-[var(--surface-hover)]"
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-heading font-semibold text-base">{job.title}</span>
                        <span className="text-[10px] text-[var(--muted-color)] uppercase tracking-wider font-semibold">
                          {job.type} &bull; {job.location}
                        </span>
                      </div>
                      <ChevronRight size={16} className={isSelected ? "text-[var(--color-caramel)]" : "text-[var(--border-color)]"} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Job details + form container */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Job Details Card */}
              <Card className="p-6 md:p-8">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5 border-b border-[var(--border-color)] pb-4">
                    <h2 className="font-heading font-bold text-2xl text-[var(--fg)]">
                      {currentJobDetail.title}
                    </h2>
                    <div className="flex items-center gap-4 text-xs text-[var(--muted-color)] mt-1.5 font-semibold uppercase tracking-wider">
                      <span className="flex items-center gap-1"><Briefcase size={14} />{currentJobDetail.type}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} />{currentJobDetail.location}</span>
                    </div>
                  </div>
                  
                  <div className="text-xs md:text-sm text-[var(--fg)] leading-relaxed mt-2">
                    <h4 className="font-bold uppercase tracking-wider text-[var(--muted-color)] mb-2 text-xs">Role Description</h4>
                    <p>{currentJobDetail.description}</p>
                  </div>

                  <div className="text-xs md:text-sm text-[var(--fg)] leading-relaxed mt-4">
                    <h4 className="font-bold uppercase tracking-wider text-[var(--muted-color)] mb-3 text-xs">Requirements</h4>
                    <ul className="list-disc list-inside space-y-2 text-[var(--muted-color)] pl-2">
                      {currentJobDetail.requirements.map((req, idx) => (
                        <li key={idx} className="text-[var(--fg)]"><span className="text-[var(--muted-color)]">{req}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Application Form */}
              <Card className="p-6 md:p-8">
                <h3 className="font-heading font-bold text-xl text-[var(--fg)] mb-6 border-b border-[var(--border-color)] pb-3">
                  Apply for this position
                </h3>

                {isSubmitted ? (
                  <div className="flex items-center gap-3 bg-emerald-950/40 border border-emerald-900/40 rounded-2xl p-5 text-emerald-400">
                    <CheckCircle2 size={24} className="flex-shrink-0" />
                    <div>
                      <h4 className="font-heading font-semibold text-sm mb-1 dark:text-white text-neutral-900">Application Sent!</h4>
                      <p className="text-xs text-emerald-400/80">Thank you for applying to Velvet Roast. Our hiring managers will review your application and get back to you shortly.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        placeholder="Enter your email"
                        {...register("email")}
                        error={errors.email?.message}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Position Select */}
                      <div className="w-full">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-color)] mb-2">
                          Applying For
                        </label>
                        <select
                          {...register("position")}
                          className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] transition-colors focus:border-[var(--color-caramel)] focus:outline-none text-sm cursor-pointer"
                        >
                          <option value="Barista">Senior Barista</option>
                          <option value="Store Manager">Assistant Store Manager</option>
                          <option value="Marketing Executive">Marketing &amp; Community Specialist</option>
                        </select>
                        {errors.position && (
                          <p className="text-red-500 text-xs mt-1">{errors.position.message}</p>
                        )}
                      </div>

                      {/* Fake Resume Upload */}
                      <div className="w-full flex flex-col">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-color)] mb-2">
                          Resume / CV (PDF)
                        </label>
                        <input
                          type="file"
                          accept=".pdf"
                          className="w-full text-xs text-[var(--muted-color)] file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border file:border-[var(--border-color)] file:text-xs file:font-semibold file:bg-[var(--surface)] file:text-[var(--fg)] file:cursor-pointer hover:file:bg-[var(--surface-hover)] border border-[var(--border-color)] bg-[var(--surface)] rounded-xl py-1.5 px-3 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Cover Message */}
                    <Textarea
                      label="Tell us why you want to join Velvet Roast"
                      placeholder="Share your experience, passion, and availability..."
                      {...register("message")}
                      error={errors.message?.message}
                    />

                    <div className="flex justify-end pt-4">
                      <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto cursor-pointer">
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    </div>
                  </form>
                )}
              </Card>

            </div>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}
