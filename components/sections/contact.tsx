"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormError } from "@/components/ui/form-error"
import { Mail, Phone, MapPin } from "lucide-react"

// Zod validation schema
const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactFormData = z.infer<typeof contactFormSchema>

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
}

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
  try {
    const response = await fetch(
      "https://formspree.io/f/mrevjawv",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          _replyto: data.email,
        }),
      }
    )

    if (!response.ok) {
      throw new Error("Failed to send message")
    }

    setSubmitted(true)
    reset()

    setTimeout(() => {
      setSubmitted(false)
    }, 3000)
  } catch (error) {
    console.error("Form submission error:", error)
    alert(
      "Sorry, something went wrong while sending your message. Please try again."
    )
  }
}

  return (
    <section id="contact" data-section="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div className="space-y-4 text-center" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold">Get In Touch</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a question or want to collaborate? Feel free to reach out. I&apos;ll get back to you as soon as
              possible.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {/* Contact Info */}
            <motion.div className="space-y-6" variants={itemVariants}>
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "work.vinayjangid@gmail.com",
                  href: "mailto:work.vinayjangid@gmail.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 8949381125",
                  href: "tel:+918949381125",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Kota Rajasthan, IN",
                  href: "https://maps.app.goo.gl/TtjDT1BZHBBVpcNS8",
                },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    className="p-6 rounded-lg bg-muted/50 border border-border/50 hover:border-primary/50 transition-all"
                    whileHover={{ y: -5 }}
                  >
                    <Icon className="w-6 h-6 text-primary mb-3" />
                    <h4 className="font-semibold mb-1">{item.label}</h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    )}
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-2 p-8 rounded-lg bg-card/30 border border-border/50"
              variants={itemVariants}
            >
              <div className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    placeholder="Your name"
                    {...register("name")}
                    className="bg-background"
                  />
                  {errors.name && (
                    <FormError>{errors.name.message}</FormError>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    {...register("email")}
                    className="bg-background"
                  />
                  {errors.email && (
                    <FormError>{errors.email.message}</FormError>
                  )}
                </div>

                {/* Subject Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input
                    placeholder="What's this about?"
                    {...register("subject")}
                    className="bg-background"
                  />
                  {errors.subject && (
                    <FormError>{errors.subject.message}</FormError>
                  )}
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea
                    placeholder="Your message here..."
                    rows={5}
                    {...register("message")}
                    className="bg-background"
                  />
                  {errors.message && (
                    <FormError>{errors.message.message}</FormError>
                  )}
                </div>

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    className="p-4 rounded-lg bg-green-500/10 border border-green-500/50 text-green-700 dark:text-green-400 text-sm"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✓ Thank you! Your message has been sent successfully.
                  </motion.div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </motion.form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
