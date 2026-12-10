
"use client";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlineUser,
  HiOutlineLocationMarker,
  HiOutlineChatAlt2,
} from "react-icons/hi";
import EmailLink from "@/components/EmailLink";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/md-tanjid-khan",
    icon: FaLinkedinIn,
  },
  {
    name: "GitHub",
    href: "https://github.com/mdtanjidkhan",
    icon: FaGithub,
  },
];

export default function Contacts() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const messageValue = watch("message", "");

  const onSubmit = async (data) => {
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_WEB3FORMS_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `New Portfolio Message from ${data.name}`,
          from_name: "Tanjid Portfolio",
          source: "Portfolio Contact Form",
          page_url: typeof window !== "undefined" ? window.location.href : "",
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Message sent! I'll get back to you soon.");
        reset();
      } else {
        toast.error(
          result.message || "Oops! Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        "Network error! Please check your internet connection and try again."
      );
    }
  };

  return (
    <section className="relative container mx-auto px-4 md:px-8 py-20 max-w-6xl overflow-hidden">
      {/* Subtle Background Radial Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

      {/* Section Header */}
      <div className="mb-14 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/20">
          Contact
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <p className="text-base-content/60 text-sm sm:text-base max-w-md mx-auto mt-3 leading-relaxed">
          Have a project in mind or want to collaborate? Feel free to drop a
          message!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Contact Info */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-2xl font-bold tracking-tight mb-3">
              Have a project in mind? Let’s talk.
            </h3>
            <p className="text-base-content/70 text-sm sm:text-base leading-relaxed">
              I’m currently open to full-stack developer roles, freelance
              projects, and meaningful collaborations. Reach out directly or
              send a message through the form.
            </p>
          </div>

          <div className="space-y-3.5">
            {/* Email Card */}
            <div className="group flex items-center justify-between bg-base-200/40 hover:bg-base-200/70 p-4 rounded-2xl border border-base-content/10 hover:border-primary/35 transition-all duration-300">
              <div className="flex items-center gap-4 min-w-0">
                <div className="p-3 bg-primary/10 text-primary rounded-xl group-hover:scale-105 transition-transform">
                  <HiOutlineMail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-base-content/50 font-semibold">
                    Email
                  </p>
                  <EmailLink className="text-sm sm:text-base font-semibold text-base-content/90 hover:text-primary transition-colors truncate block" />
                </div>
              </div>
              <HiOutlineArrowUpRight className="w-4 h-4 text-base-content/30 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/8801831562894"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-base-200/40 hover:bg-base-200/70 p-4 rounded-2xl border border-base-content/10 hover:border-emerald-500/35 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl group-hover:scale-105 transition-transform">
                  <FaWhatsapp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-base-content/50 font-semibold">
                    WhatsApp
                  </p>
                  <p className="text-sm sm:text-base font-semibold group-hover:text-emerald-400 transition-colors">
                    +880 1831562894
                  </p>
                </div>
              </div>
              <HiOutlineArrowUpRight className="w-4 h-4 text-base-content/30 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-4 bg-base-200/40 p-4 rounded-2xl border border-base-content/10">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <HiOutlineLocationMarker className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-base-content/50 font-semibold">
                  Location
                </p>
                <p className="text-sm sm:text-base font-semibold">
                  Sirajganj, Bangladesh
                </p>
              </div>
            </div>

            {/* Social Profiles Card */}
            <div className="flex items-center justify-between bg-base-200/40 p-4 rounded-2xl border border-base-content/10">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-base-content/50 font-semibold">
                  Profiles
                </p>
                <p className="text-sm font-semibold mt-0.5">Connect Online</p>
              </div>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="p-2.5 rounded-xl bg-base-100/90 border border-base-content/10 text-base-content/80 hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 shadow-sm transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Premium Glass Form Card */}
        <div className="lg:col-span-7 relative flex">
          {/* Ambient Outer Glow */}
          <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/25 via-transparent to-secondary/25 rounded-3xl blur-xl opacity-70 pointer-events-none" />

          <div className="relative w-full flex flex-col justify-between bg-base-200/55 backdrop-blur-xl border border-base-content/10 ring-1 ring-white/5 p-6 sm:p-9 rounded-3xl shadow-2xl overflow-hidden">
            {/* Top Subtle Shimmer Border */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

            {/* Card Header + Live Availability Pill */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-7">
              <div>
                <h4 className="text-xl font-bold tracking-tight">
                  Send a Direct Message
                </h4>
                <p className="text-xs sm:text-sm text-base-content/60 mt-1">
                  Fill out the form below — typical response time is under 24h.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Work
              </span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="form-control w-full">
                  <label className="label pb-1.5 pt-0">
                    <span className="label-text text-xs font-semibold uppercase tracking-wider text-base-content/70">
                      Your Name <span className="text-primary">*</span>
                    </span>
                  </label>
                  <div className="relative group">
                    <HiOutlineUser className="w-5 h-5 text-base-content/40 group-focus-within:text-primary transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      className={`input input-bordered w-full pl-11 bg-base-100/75 border-base-content/15 rounded-xl transition-all duration-200 focus:bg-base-100 focus:border-primary focus:ring-4 focus:ring-primary/15 focus:outline-none ${
                        errors.name
                          ? "border-error focus:border-error focus:ring-error/15"
                          : ""
                      }`}
                      {...register("name", { required: "Name is required" })}
                    />
                  </div>
                  {errors.name && (
                    <span className="text-error text-xs mt-1.5">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="form-control w-full">
                  <label className="label pb-1.5 pt-0">
                    <span className="label-text text-xs font-semibold uppercase tracking-wider text-base-content/70">
                      Your Email <span className="text-primary">*</span>
                    </span>
                  </label>
                  <div className="relative group">
                    <HiOutlineMail className="w-5 h-5 text-base-content/40 group-focus-within:text-primary transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className={`input input-bordered w-full pl-11 bg-base-100/75 border-base-content/15 rounded-xl transition-all duration-200 focus:bg-base-100 focus:border-primary focus:ring-4 focus:ring-primary/15 focus:outline-none ${
                        errors.email
                          ? "border-error focus:border-error focus:ring-error/15"
                          : ""
                      }`}
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-error text-xs mt-1.5">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="form-control w-full">
                <div className="flex items-center justify-between pb-1.5">
                  <label className="label p-0">
                    <span className="label-text text-xs font-semibold uppercase tracking-wider text-base-content/70">
                      Message <span className="text-primary">*</span>
                    </span>
                  </label>
                  <span className="text-[11px] text-base-content/45 tabular-nums">
                    {messageValue?.length || 0} / 1000
                  </span>
                </div>
                <div className="relative group">
                  <HiOutlineChatAlt2 className="w-5 h-5 text-base-content/40 group-focus-within:text-primary transition-colors absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    rows="5"
                    maxLength={1000}
                    placeholder="Tell me about your project, role, or idea..."
                    className={`textarea textarea-bordered w-full pl-11 pt-3 bg-base-100/75 border-base-content/15 rounded-xl text-sm sm:text-base leading-relaxed transition-all duration-200 focus:bg-base-100 focus:border-primary focus:ring-4 focus:ring-primary/15 focus:outline-none ${
                      errors.message
                        ? "border-error focus:border-error focus:ring-error/15"
                        : ""
                    }`}
                    {...register("message", {
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message:
                          "Message should be at least 10 characters long",
                      },
                      maxLength: {
                        value: 1000,
                        message: "Message cannot exceed 1000 characters",
                      },
                    })}
                  />
                </div>
                {errors.message && (
                  <span className="text-error text-xs mt-1.5">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group btn btn-primary w-full h-12 rounded-xl normal-case text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 active:scale-[0.99] transition-all duration-300 gap-2.5 mt-2"
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.2}
                    stroke="currentColor"
                    className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                    />
                  </svg>
                )}
                {isSubmitting ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


