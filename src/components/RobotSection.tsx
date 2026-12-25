import robotImage from "@/assets/robot-2026.jpeg.asset.json";

const RobotSection = () => {
  return <section id="robot" className="py-24 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Creation
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Meet Our Robot
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hours of design, building, and testing go into creating our competition robot each season.
          </p>
        </div>

        {/* Robot Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Robot Image */}
          <div className="bg-card rounded-3xl p-8 shadow-lg">
            <div className="aspect-square rounded-2xl bg-muted flex items-center justify-center overflow-hidden">
              <img 
                src={`https://beyond-pi-website.lovable.app${robotImage.url}`}
                alt="Beyond Pi #26123 robot for the 2026-2027 season"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Robot Info */}
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                Season 2026-2027
              </h3>
              <p className="text-muted-foreground">
                Our newest robot combines a camera-aimed turret with an underhand
                shooter and a PID-controlled drivetrain.
              </p>
            </div>

            <dl aria-label="Robot specifications" className="grid grid-cols-2 border-y border-foreground/20 py-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pr-4">
                <dt className="text-muted-foreground text-sm">Max Size</dt>
                <dd className="text-3xl font-display font-bold text-foreground">18"</dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l border-foreground/20 pl-4">
                <dt className="text-muted-foreground text-sm">Weight</dt>
                <dd className="text-3xl font-display font-bold text-foreground">34 lbs</dd>
              </div>
            </dl>

            <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
              <h3 className="font-display text-xl font-bold mb-2">
                Key Features
              </h3>
              <ul className="space-y-2 text-primary-foreground/90">
                <li>• Turret Shooter</li>
                <li>• Underhand Shooter</li>
                <li>• PID Drivetrain</li>
                <li>• Camera Turret Aiming</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default RobotSection;