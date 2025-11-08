import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import footerVector from "@/assets/footer-vector.png";

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      phone: "",
      message: "",
    };

    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields correctly.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Form Submitted",
          description: "Form Submitted",
          variant: "default",
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 overflow-hidden">
{/* subtle texture overlay (optional - add a small noise PNG in /src/assets/texture.png for best result) */}
<div
  className="absolute inset-0 contact-texture pointer-events-none"
  aria-hidden="true"
  style={{
    backgroundImage: `url(${/* if you have a texture file use: require('@/assets/texture.png') */ ""})`,
    backgroundRepeat: "repeat",
    backgroundSize: "auto",
    opacity: 0.12,
  }}
/>

{/* big bottom-left mandala (visible part) */}
<div
  className="absolute contact-mandala-bl pointer-events-none"
  aria-hidden="true"
  style={{
    backgroundImage: `url(${footerVector})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "left bottom",
    backgroundSize: "contain",
    opacity: 0.95,
    transform: "translateX(-6%) translateY(6%)",
  }}
/>

{/* decorative top-right mandala (cropped, subtle) */}
<div
  className="absolute contact-mandala-tr pointer-events-none"
  aria-hidden="true"
  style={{
    backgroundImage: `url(${footerVector})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right top",
    backgroundSize: "60%",
    opacity: 0.6,
    transform: "translateX(20%) translateY(-12%)",
  }}
/>





      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <h2 className="font-script text-4xl sm:text-5xl lg:text-6xl text-foreground">
              Join the Story
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Ready to bring your vision to life? Let's talk.
            </p>
            <div className="space-y-4 pt-8">
              <p className="text-base text-foreground">
                Whether you have an idea, a question, or simply want to explore how V can work together, V're just a message away.
              </p>
              <p className="text-base text-foreground">
                Let's catch up over coffee ☕
              </p>
              <p className="font-script text-2xl text-foreground">
                Great stories always begin with a good conversation
              </p>

              <div className="pt-6 space-y-2">
                <a
                  href="mailto:vernita@varnanfilms.co.in"
                  className="block text-accent hover:text-accent/80 transition-colors text-base sm:text-lg"
                >
                  vernita@varnanfilms.co.in
                </a>
                <a
                  href="tel:+919873684567"
                  className="block text-accent hover:text-accent/80 transition-colors text-base sm:text-lg"
                >
                  +91 98736 84567
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="bg-card rounded-2xl shadow-lg p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Your name*"
                  value={formData.name}
                  onChange={handleChange}
                  className={`bg-background border-border ${errors.name ? 'border-destructive' : ''}`}
                />
                {errors.name && (
                  <p className="text-destructive text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Your email*"
                  value={formData.email}
                  onChange={handleChange}
                  className={`bg-background border-border ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && (
                  <p className="text-destructive text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`bg-background border-border ${errors.phone ? 'border-destructive' : ''}`}
                />
                {errors.phone && (
                  <p className="text-destructive text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="Your message*"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`bg-background border-border resize-none ${errors.message ? 'border-destructive' : ''}`}
                />
                {errors.message && (
                  <p className="text-destructive text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-accent/90 text-white py-3 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-lg"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
