import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import pastRobot2024 from "@/assets/past-robot-2024.png";
import pastRobot2025 from "@/assets/robot-2025.png";
const PastSeasons = () => {
  return <div className="public-page min-h-screen bg-background text-foreground font-body">
      <Navbar />
      <main className="site-main">
        <div className="site-container">
          {/* Header */}
          <div className="page-heading">
            <h1 className="page-title">
              Past <span>Seasons</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A look back at our previous competition seasons and the robots we've built.
            </p>
          </div>

          {/* 2025-2026 Season */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
            {/* Robot Image */}
            <div className="robot-photo">
              <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
                <img src={pastRobot2025} alt="Beyond Pi #26123 robot for DECODE Season 2025-2026" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Robot Info */}
            <div className="space-y-6">
              <div className="season-intro">
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  Season 2025-2026
                </h3>
                <p className="text-muted-foreground">
                  Our robot was designed for the DECODE challenge, featuring
                  specialized mechanisms for quick intake and outtake cycles.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="season-stat">
                  <p className="text-3xl font-display font-bold text-foreground">18"</p>
                  <p className="text-muted-foreground text-sm">Max Size</p>
                </div>
                <div className="season-stat">
                  <p className="text-3xl font-display font-bold text-foreground">31 lbs</p>
                  <p className="text-muted-foreground text-sm">Weight</p>
                </div>
              </div>

              <div className="feature-list">
                <h3 className="font-display text-xl font-bold mb-2">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  <li>• Efficient Intake</li>
                  <li>• Ability to shoot from both near and far zones</li>
                  <li>• Quick Immediate Cycles</li>
                  <li>• High Scoring Autonomous Codes</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 2024-2025 Season */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Robot Image */}
          <div className="robot-photo">
            <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
              <img src={pastRobot2024} alt="Into the Deep Robot 2023-2024" className="w-full h-full object-contain" />
            </div>
          </div>

            {/* Robot Info */}
            <div className="space-y-6">
              <div className="season-intro">
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  Season 2024-2025
                </h3>
                <p className="text-muted-foreground">
                  In this season, we were required to hang specimens and 
                  drop samples into the dedicated baskets.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="season-stat">
                  <p className="text-3xl font-display font-bold text-foreground">18"</p>
                  <p className="text-muted-foreground text-sm">Max Size</p>
                </div>
                <div className="season-stat">
                  <p className="text-3xl font-display font-bold text-foreground">36 lbs</p>
                  <p className="text-muted-foreground text-sm">Weight</p>
                </div>
              </div>

              <div className="feature-list">
                <h3 className="font-display text-xl font-bold mb-2">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  <li>• Ability to score samples into high basket</li>
                  <li>• Ability to hang specimens on the rung</li>
                  <li>• Ability to hang in End Game</li>
                  <li>• Excellent Autonomous Programming</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>;
};
export default PastSeasons;