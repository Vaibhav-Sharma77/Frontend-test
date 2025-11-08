import mandalaPattern from "@/assets/mandala.png";
import vfilmsLogo from "@/assets/vfilms-logo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left side - Mandala with VFilms overlapping */}
          <div className="relative flex items-center justify-center lg:justify-start">
            
            {/* Mandala */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                top: "50%",
                left: "-10%", // mandala position
                transform: "translateY(-50%)",
                width: "520px",
                height: "520px",
                backgroundImage: `url(${mandalaPattern})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "contain",
                opacity: 0.85,
                zIndex: 0,
              }}
            />

            {/* Logo placed over mandala */}
            <img
              src={vfilmsLogo}
              alt="V Films"
              className="relative z-10 w-72 sm:w-80 lg:w-96 object-contain"
              style={{
                position: "absolute",
                left: "5%", // 👈 moves logo left, adjust -5% to -15% as needed
                transform: "translateY(-20%)",
              }}
            />
          </div>

          {/* Right side - Tagline and description */}
          <div className="text-center lg:text-left space-y-8">
            <h2 className="font-script text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
              Varnan is where stories find their voice and form
            </h2>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xl sm:text-2xl">
              <span className="text-accent font-semibold">Films</span>
              <span className="text-muted-foreground">.</span>
              <span className="text-accent font-semibold">Brands</span>
              <span className="text-muted-foreground">.</span>
              <span className="text-accent font-semibold">Art</span>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Since 2009, V've been telling stories — stories of people, their journeys,
              and the places that shape them. Some begin in polished boardrooms, others
              in humble village squares. But every story starts the same way — by
              listening with intention. V believes it takes trust, patience, and an eye
              for the unseen to capture what truly matters.
              <br />
              <br />
              V doesn't just tell stories — V honors them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
