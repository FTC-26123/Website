import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import annRichardsPhoto from "@/assets/ann-richards-mentoring.webp.asset.json";

const outreachEvents = [
  {
    title: "FLL Mentoring",
    bulletPoints: [
      "STEM demonstrations for elementary students",
      "Hands-on robotics activities",
      "Career talks with mentors",
      "Interactive coding sessions"
    ]
  },
  {
    title: "FTC Mentoring",
    bulletPoints: [
      "Local library demonstrations",
      "Science fair participation",
      "Community center workshops",
      "Public robot showcases"
    ]
  },
  {
    title: "Mentoring at Ann Richards School For Young Women Leaders",
    image: annRichardsPhoto.url,
    bulletPoints: [
      "Introduce students to FTC and hands-on robotics",
      "Guide students through robot design and building",
      "Support coding skills and problem-solving",
      "Encourage teamwork and confidence in STEM"
    ]
  },
  {
    title: "FTC Youtube Channel",
    bulletPoints: [
      "Share robot demonstrations and season updates",
      "Explain FTC coding and building concepts",
      "Offer tips for teams getting started in robotics",
      "Highlight teamwork and lessons learned along the way"
    ]
  }
];

const Outreach = () => {
  return (
    <div className="public-page min-h-screen bg-background text-foreground font-body">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Outreach</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sharing what we learn, from mentoring other teams to explaining our robot.
            </p>
          </div>
          
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {outreachEvents.map((event, index) => (
              <InfoCard
                key={index}
                title={event.title}
                bulletPoints={event.bulletPoints}
                imagePlaceholder={event.image ? (
                  <img
                    src={`https://beyond-pi-website.lovable.app${event.image}`}
                    alt="Beyond Pi mentoring at Ann Richards School For Young Women Leaders"
                    className="w-full h-full object-cover"
                  />
                ) : undefined}
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Outreach;
