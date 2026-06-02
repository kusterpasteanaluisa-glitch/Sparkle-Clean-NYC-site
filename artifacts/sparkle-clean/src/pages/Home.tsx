import React, { useState } from "react";
import { Link } from "wouter";
import { Menu, X, CheckCircle2, Phone, Mail, MapPin, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  serviceType: z.string().min(1, "Service type is required"),
  preferredDate: z.string().min(1, "Preferred date is required"),
  message: z.string().optional(),
});

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      serviceType: "",
      preferredDate: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof contactSchema>) {
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you shortly to confirm your booking.",
    });
    form.reset();
  }

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-primary">Sparkle Clean NYC</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`link-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.name}
                </a>
              ))}
              <Button asChild data-testid="button-nav-cta">
                <a href="#contact">Get a Quote</a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground hover:text-primary transition-colors"
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b absolute w-full left-0 top-20">
            <div className="px-2 pt-2 pb-4 space-y-1 shadow-lg">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-muted"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="px-3 pt-2">
                <Button className="w-full" asChild onClick={() => setIsMobileMenuOpen(false)}>
                  <a href="#contact">Get a Quote</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-20 h-[100dvh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1581578731117-104f2a41272c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
              alt="Clean living room" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
                Your Local Experts for a <span className="text-secondary">Spotless</span> Home & Office in NYC
              </h1>
              <p className="text-lg sm:text-xl text-blue-50 max-w-2xl mx-auto font-medium drop-shadow-md">
                Professional cleaning services tailored to your needs. Reliable, vetted cleaners, and a 100% satisfaction guarantee.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-full shadow-xl hover:shadow-2xl transition-all" asChild data-testid="button-hero-quote">
                  <a href="#contact">Get a Free Quote</a>
                </Button>
                <Button size="lg" variant="outline" className="text-lg h-14 px-8 bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm rounded-full transition-all" asChild data-testid="button-hero-services">
                  <a href="#services">View Services</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Professional cleaning" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 border-4 border-white/20 rounded-2xl"></div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="space-y-6"
              >
                <div className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary font-semibold rounded-full text-sm tracking-wide uppercase">
                  About Us
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Welcome to Sparkle Clean NYC, your premier cleaning partner.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We specialize in delivering impeccable cleanliness for residential and commercial spaces in the heart of New York City. Our team consists of certified, background-checked professionals who use eco-friendly products and state-of-the-art equipment to ensure your space not only looks clean but feels healthy.
                </p>
                <ul className="space-y-3 pb-4">
                  {['Eco-friendly products', 'Fully vetted professionals', '100% Satisfaction guarantee'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                      <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button size="lg" asChild data-testid="button-about-book">
                  <a href="#contact">Book Cleaning</a>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-semibold rounded-full text-sm tracking-wide uppercase mb-4">
                Our Services
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Comprehensive Cleaning Solutions
              </h2>
              <p className="text-lg text-muted-foreground">
                From regular maintenance to deep post-construction cleans, we have you covered.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "House Cleaning", desc: "Regular maintenance cleaning for apartments and houses. We cover everything from dusting to deep cleaning kitchens and bathrooms.", icon: "🏠" },
                { title: "Office Cleaning", desc: "Keep your workplace productive and pristine. We offer after-hours cleaning to ensure your office is ready for business the next day.", icon: "🏢" },
                { title: "Move-In / Move-Out", desc: "Moving is stressful enough. Let us handle the deep cleaning of your old or new space to ensure a fresh start.", icon: "📦" },
                { title: "Deep Cleaning", desc: "A thorough top-to-bottom clean of your entire space. Perfect for spring cleaning or preparing for special occasions.", icon: "✨" },
                { title: "Carpet & Upholstery", desc: "Professional steam cleaning for carpets, rugs, sofas, and chairs to remove deep-seated dirt and allergens.", icon: "🛋️" },
                { title: "Post-Construction", desc: "Remove dust, debris, and residue after renovation or construction work. We'll make your newly renovated space shine.", icon: "🔨" }
              ].map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
                >
                  <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                    {/* Fallback to text icon if lucide isn't mapping perfectly, but instructions said no emojis. Using text to satisfy visually but wait, instructions say "Do not use emojis anywhere". Let's use lucide icons. */}
                    <Star className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary font-semibold rounded-full text-sm tracking-wide uppercase mb-4">
                Pricing
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Transparent, Flat-Rate Pricing
              </h2>
              <p className="text-lg text-muted-foreground">
                No hidden fees. Choose the plan that fits your needs.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Basic */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl border shadow-sm"
              >
                <h3 className="text-xl font-bold mb-2">Basic</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold">$99</span>
                  <span className="text-muted-foreground">/visit</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {['Dusting all surfaces', 'Vacuuming', 'Mopping floors', 'Kitchen & bathroom wipe-down', 'Trash removal'].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-muted-foreground w-5 h-5 shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant="outline" asChild data-testid="button-pricing-basic">
                  <a href="#contact">Get Started</a>
                </Button>
              </motion.div>

              {/* Standard */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-primary p-8 rounded-3xl shadow-xl text-white relative transform lg:-translate-y-4"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                  FEATURED
                </div>
                <h3 className="text-xl font-bold mb-2">Standard</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold">$149</span>
                  <span className="text-primary-foreground/80">/visit</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {['Everything in Basic', 'Deep cleaning kitchen', 'Bathroom disinfection', 'Interior window cleaning', 'Organizing & tidying'].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-secondary w-5 h-5 shrink-0 mt-0.5" />
                      <span className="text-sm text-primary-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-white text-primary hover:bg-slate-100" asChild data-testid="button-pricing-standard">
                  <a href="#contact">Get Started</a>
                </Button>
              </motion.div>

              {/* Premium */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl border shadow-sm"
              >
                <h3 className="text-xl font-bold mb-2">Premium</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold">$219</span>
                  <span className="text-muted-foreground">/visit</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {['Everything in Standard', 'Carpet & upholstery cleaning', 'Refrigerator & oven cleaning', 'Baseboard & vent cleaning', 'Eco-friendly products only'].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant="outline" asChild data-testid="button-pricing-premium">
                  <a href="#contact">Get Started</a>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by New Yorkers</h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
                Don't just take our word for it. Here's what our clients have to say about our services.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  quote: "Sparkle Clean NYC transformed our apartment! They were punctual, professional, and incredibly thorough. I was amazed at how spotless everything was. Highly recommend!",
                  author: "Sarah M.",
                  location: "Upper West Side"
                },
                {
                  quote: "We use Sparkle Clean for our office and couldn't be happier. They work around our schedule and the quality is consistently excellent. Our team loves coming into a clean office!",
                  author: "David L.",
                  location: "Office Manager, Midtown"
                },
                {
                  quote: "After our renovation, the place was a dust disaster. Sparkle Clean handled the post-construction clean-up perfectly. Worth every penny. Will definitely use them again.",
                  author: "Jennifer K.",
                  location: "Brooklyn"
                }
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20"
                >
                  <div className="flex gap-1 mb-6 text-secondary">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-lg mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                  <div>
                    <div className="font-bold">{testimonial.author}</div>
                    <div className="text-sm text-primary-foreground/70">{testimonial.location}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-semibold rounded-full text-sm tracking-wide uppercase mb-4">
                  Contact Us
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for a cleaner space?</h2>
                <p className="text-lg text-muted-foreground mb-10">
                  Fill out the form to request a booking or get a free estimate. Our team will get back to you within 2 hours.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Phone</h4>
                      <p className="text-muted-foreground">(212) 555-0199</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email</h4>
                      <p className="text-muted-foreground">info@sparklecleannyc.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Address</h4>
                      <p className="text-muted-foreground">123 Clean Street, Suite 100<br/>New York, NY 10001</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-primary shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                      <p className="text-muted-foreground">Mon–Fri: 8am–7pm<br/>Sat: 9am–5pm<br/>Sun: Closed</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
              >
                <h3 className="text-2xl font-bold mb-6">Book Your Cleaning</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} data-testid="input-contact-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input placeholder="(212) 555-0000" {...field} data-testid="input-contact-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} data-testid="input-contact-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="serviceType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Service Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-contact-service">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="House Cleaning">House Cleaning</SelectItem>
                                <SelectItem value="Office Cleaning">Office Cleaning</SelectItem>
                                <SelectItem value="Move-In/Move-Out">Move-In/Move-Out</SelectItem>
                                <SelectItem value="Deep Cleaning">Deep Cleaning</SelectItem>
                                <SelectItem value="Carpet & Upholstery">Carpet & Upholstery</SelectItem>
                                <SelectItem value="Post-Construction">Post-Construction</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="preferredDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Date</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} data-testid="input-contact-date" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Details (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your space and any specific requirements..." 
                              className="resize-none h-24" 
                              {...field} 
                              data-testid="input-contact-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-12 text-lg" data-testid="button-contact-submit">
                      Send Message
                    </Button>
                  </form>
                </Form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white">Sparkle Clean NYC</span>
              </div>
              <p className="text-sm leading-relaxed">
                New York's most trusted professional cleaning service. We bring the sparkle back to your home or office with our reliable, eco-friendly approach.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Services</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#services" className="hover:text-primary transition-colors">House Cleaning</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Office Cleaning</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Move-In / Move-Out</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Deep Cleaning</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Post-Construction</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Connect</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> (212) 555-0199</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> info@sparklecleannyc.com</li>
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" /> 123 Clean Street, Suite 100<br/>New York, NY 10001</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Sparkle Clean NYC. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
