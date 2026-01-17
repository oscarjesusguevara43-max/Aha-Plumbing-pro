import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, MapPin, Clock, ShieldCheck, Wrench, Thermometer, Droplets, Flame, Star, CreditCard, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

// Import assets
import heroImage from "@assets/generated_images/professional_plumber_working_on_a_sink_repair.png";
import logoImage from "@assets/Screenshot_20260117-145322_(1)_1768686183980.jpg";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Request Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    form.reset();
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <img src={logoImage} alt="Aha Plumbing Logo" className="h-12 w-12 rounded-full object-cover border-2 border-primary" />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl leading-none text-primary">Aha Plumbing</span>
              <span className="text-xs text-muted-foreground font-semibold">& Heating Ltd.</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("hero")} className="text-sm font-medium hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection("services")} className="text-sm font-medium hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection("about")} className="text-sm font-medium hover:text-primary transition-colors">About Us</button>
            <button onClick={() => scrollToSection("testimonials")} className="text-sm font-medium hover:text-primary transition-colors">Testimonials</button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium hover:text-primary transition-colors">Contact</button>
            <Button className="bg-destructive hover:bg-destructive/90 text-white font-bold" onClick={() => scrollToSection("contact")}>
              <Phone className="mr-2 h-4 w-4" /> (604) 780-0790
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4 shadow-lg absolute w-full">
            <button onClick={() => scrollToSection("hero")} className="text-left py-2 font-medium hover:text-primary">Home</button>
            <button onClick={() => scrollToSection("services")} className="text-left py-2 font-medium hover:text-primary">Services</button>
            <button onClick={() => scrollToSection("about")} className="text-left py-2 font-medium hover:text-primary">About Us</button>
            <button onClick={() => scrollToSection("testimonials")} className="text-left py-2 font-medium hover:text-primary">Testimonials</button>
            <button onClick={() => scrollToSection("contact")} className="text-left py-2 font-medium hover:text-primary">Contact</button>
            <Button className="w-full bg-destructive hover:bg-destructive/90 text-white font-bold" onClick={() => window.location.href = "tel:6047800790"}>
              Call Now 24/7
            </Button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-primary/5">
          <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-primary/80 mix-blend-multiply z-10" />
             <img src={heroImage} alt="Professional Plumber" className="w-full h-full object-cover" />
          </div>
          
          <div className="container relative z-20 px-4 py-20 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6 drop-shadow-lg tracking-tight">
              Fast & Reliable Plumbing<br/>and Heating Solutions
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90 font-light">
              Plumbing or heating problems? At Aha Plumbing & Heating Ltd., we offer fast, clean, and guaranteed solutions in Surrey and surrounding areas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-destructive hover:bg-destructive/90 text-white font-bold text-lg h-14 px-8 shadow-xl hover:scale-105 transition-transform" onClick={() => scrollToSection("contact")}>
                Request Service 24/7
              </Button>
              <div className="flex items-center gap-2 text-white font-semibold bg-white/10 backdrop-blur px-4 py-3 rounded-md">
                 <Clock className="h-5 w-5 text-accent" />
                 <span>Available 24 Hours / 7 Days</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-secondary/30">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Our Services</h2>
              <div className="h-1 w-20 bg-destructive mx-auto rounded-full" />
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">We handle everything from minor repairs to major installations with professionalism and care.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Droplets, title: "Leak Repair", desc: "Expert detection and repair of water leaks to prevent damage to your property." },
                { icon: Thermometer, title: "Water Heaters", desc: "Installation and repair of tank and tankless water heater systems." },
                { icon: Flame, title: "Heating & Gas", desc: "Complete heating system services including furnace repair and gas line installation." },
                { icon: Clock, title: "24/7 Emergency", desc: "Immediate response for urgent plumbing and heating disasters, day or night." },
                { icon: ShieldCheck, title: "Preventive Maintenance", desc: "Regular check-ups to keep your systems running efficiently and prevent costly breakdowns." },
                { icon: Wrench, title: "General Plumbing", desc: "Faucet installation, toilet repairs, pipe replacement, and drain cleaning." },
              ].map((service, index) => (
                <Card key={index} className="border-none shadow-md hover:shadow-lg transition-all hover:-translate-y-1 group bg-white">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                      <service.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Us */}
        <section id="about" className="py-20">
          <div className="container px-4 mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full text-sm">About Us</div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary">Your Trusted Local Plumbers</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are a family-owned business with over <strong className="text-primary">15 years of experience</strong> in plumbing and heating. Our commitment is to provide honest, professional, and punctual service to every client.
              </p>
              <ul className="space-y-4 mt-6">
                {[
                  "Family-owned and operated business",
                  "Focus on trust, cleanliness, and speed",
                  "Fully certified and licensed professionals",
                  "Satisfaction guaranteed on all work"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="font-medium text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="bg-primary hover:bg-primary/90 text-white mt-4" onClick={() => scrollToSection("contact")}>
                Contact Us Today
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-slate-100 border-8 border-white">
                <img src={heroImage} alt="About Aha Plumbing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                </div>
                <p className="text-sm font-medium text-slate-600">"Best service in Surrey! Highly recommended."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 bg-slate-50">
          <div className="container px-4 mx-auto">
             <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">What Our Clients Say</h2>
              <div className="h-1 w-20 bg-destructive mx-auto rounded-full" />
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Laura M.", loc: "Surrey", text: "I called for a water leak and they arrived in less than 30 minutes. Very professional and friendly. Recommended!" },
                { name: "David K.", loc: "Langley", text: "Excellent service on our furnace installation. The team was clean, respectful, and finished on time. Great pricing too." },
                { name: "Sarah P.", loc: "Delta", text: "Finally found a plumber I can trust. They fixed my drainage issue quickly and explained everything clearly. 5 stars!" }
              ].map((review, i) => (
                <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />)}
                    </div>
                    <p className="text-slate-600 mb-6 italic">"{review.text}"</p>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{review.name}</p>
                        <p className="text-xs text-muted-foreground">{review.loc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container px-4 mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">Contact Us</h2>
                <p className="text-lg text-muted-foreground mb-8">Ready to get started? Get in touch with us for a free quote or emergency service.</p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Our Location</h4>
                      <p className="text-slate-600">6330 134a St, Surrey, BC V3W 1J5, Canada</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Phone & WhatsApp</h4>
                      <p className="text-slate-600">(604) 780-0790</p>
                      <p className="text-sm text-green-600 font-medium">Available 24/7 for Emergencies</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Working Hours</h4>
                      <p className="text-slate-600">Monday to Sunday: 24 Hours</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 h-64 w-full rounded-xl overflow-hidden shadow-lg border border-slate-200">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2606.595786416629!2d-122.8465!3d49.1235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d9c2e0e0e0e1%3A0x0!2zNjMzMCAxMzRhIFN0LCBTdXJyZXksIEJDIFYzVyAxSjUsIENhbmFkYQ!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h3 className="text-2xl font-bold text-primary mb-6">Send us a message</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} className="bg-white" />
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
                            <Input placeholder="your.email@example.com" {...field} className="bg-white" />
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
                            <Input placeholder="(604) 555-0123" {...field} className="bg-white" />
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
                            <Textarea placeholder="How can we help you?" className="min-h-[120px] bg-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-destructive hover:bg-destructive/90 text-white font-bold h-12">
                      Send Request
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white pt-16 pb-8">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <img src={logoImage} alt="Aha Plumbing Logo" className="h-10 w-10 rounded-full border border-white/20" />
                <span className="font-heading font-bold text-2xl">Aha Plumbing</span>
              </div>
              <p className="text-blue-100 max-w-sm mb-6">
                Your trusted partner for all plumbing and heating needs in Surrey and beyond. Fast, reliable, and professional service 24/7.
              </p>
              <div className="flex gap-4">
                <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-blue-100">
                <li><button onClick={() => scrollToSection("hero")} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">We Accept</h4>
              <div className="flex flex-wrap gap-2 text-blue-100 mb-4">
                 <div className="px-3 py-1 bg-white/10 rounded flex items-center gap-2">
                    <CreditCard className="h-4 w-4" /> Visa
                 </div>
                 <div className="px-3 py-1 bg-white/10 rounded flex items-center gap-2">
                    <CreditCard className="h-4 w-4" /> Mastercard
                 </div>
                 <div className="px-3 py-1 bg-white/10 rounded flex items-center gap-2">
                    <CreditCard className="h-4 w-4" /> Debit
                 </div>
                 <div className="px-3 py-1 bg-white/10 rounded flex items-center gap-2">
                    <span className="font-bold">$</span> Cash
                 </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-blue-200">
            <p>&copy; 2026 Aha Plumbing & Heating Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
