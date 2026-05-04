import React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Phone, Mail, MapPin } from "lucide-react";
import { SiYoutube, SiX, SiInstagram, SiFacebook } from "react-icons/si";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

const socials = [
  {
    Icon: SiYoutube,
    color: "hover:bg-[#FF0000]",
    href: "https://www.youtube.com/@VtalkTV",
    label: "YouTube",
  },
  {
    Icon: SiX,
    color: "hover:bg-white/25",
    href: "#",
    label: "X / Twitter",
  },
  {
    Icon: SiInstagram,
    color: "hover:bg-[#E1306C]",
    href: "#",
    label: "Instagram",
  },
  {
    Icon: SiFacebook,
    color: "hover:bg-[#1877F2]",
    href: "https://www.facebook.com/vtalkstv/",
    label: "Facebook",
  },
];

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent Successfully",
      description: "Thank you for reaching out. Our team will contact you shortly.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left Column — Logo first, then contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* Logo at the top */}
            <div className="mb-8">
              <img
                src="/logo.png"
                alt="VTalk TV"
                className="h-20 md:h-24 w-auto object-contain"
              />
            </div>

            {/* Heading + description below logo */}
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">
              Get In Touch
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Let's Start a Conversation.
            </h3>
            <p className="text-base text-muted-foreground mb-10 max-w-md leading-relaxed">
              Whether you're interested in advertising, partnerships, or have a story to share, our team is ready to listen.
            </p>

            <div className="flex flex-col gap-6 mb-12">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Call Us</p>
                  <a
                    href="tel:+919848828113"
                    className="block text-base font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    +91 98488 28113
                  </a>
                  <a
                    href="tel:+9193819922439"
                    className="block text-base font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    +91 93819 22439
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Email Us</p>
                  <a
                    href="mailto:nsmediaads9@gmail.com"
                    className="text-base font-semibold text-foreground hover:text-primary transition-colors break-all"
                  >
                    nsmediaads9@gmail.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Studio Location</p>
                  <p className="text-base font-semibold text-foreground leading-relaxed">
                    #1-147 Baji Junction, NAD,<br />
                    Gopalpatnam, Visakhapatnam – 530027
                  </p>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4 text-foreground">
                Connect With Us
              </p>
              <div className="flex gap-3">
                {socials.map(({ Icon, color, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className={`w-11 h-11 rounded-full bg-muted flex items-center justify-center text-muted-foreground transition-all duration-300 hover:text-white hover:scale-110 ${color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column — Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              <h4 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h4>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder=""
                            className="bg-background"
                            {...field}
                            data-testid="input-contact-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder=""
                            type="email"
                            className="bg-background"
                            {...field}
                            data-testid="input-contact-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input
                            placeholder=""
                            className="bg-background"
                            {...field}
                            data-testid="input-contact-subject"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder=""
                            className="min-h-[120px] bg-background resize-none"
                            {...field}
                            data-testid="input-contact-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full text-base py-6 hover:scale-[1.02] transition-transform"
                    data-testid="button-contact-submit"
                  >
                    Send Message
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
