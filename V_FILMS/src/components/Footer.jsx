import footerVector from "@/assets/footer-vector.png";
import vfilmsLogo from "@/assets/vfilms-logo.png";

const Footer = () => {
  return (
    <footer className="relative bg-secondary py-8 overflow-hidden">
      {/* Footer Vector Pattern */}
      <div 
        className="absolute left-0 bottom-0 w-full h-full opacity-15"
        style={{
          backgroundImage: `url(${footerVector})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'bottom left',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center space-y-4">
          <img 
            src={vfilmsLogo} 
            alt="V Films" 
            className="h-8 w-auto object-contain"
          />
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-accent transition-colors">
              Services
            </a>
            <a href="#their-stories" className="hover:text-accent transition-colors">
              Their Stories
            </a>
            <a href="#our-story" className="hover:text-accent transition-colors">
              Our Story
            </a>
            <a href="#varnan" className="hover:text-accent transition-colors">
              Varnan
            </a>
          </div>

          <div className="text-center space-y-1">
            <a 
              href="mailto:vernita@varnanfilms.co.in" 
              className="block text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              vernita@varnanfilms.co.in
            </a>
            <a 
              href="tel:+919873684567" 
              className="block text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              +91 98736 84567
            </a>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} V Films. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
