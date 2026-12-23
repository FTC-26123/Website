import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InfoCard from "@/components/InfoCard";
import teamShiv from "@/assets/team-shiv-updated.png.asset.json";
import teamAshish from "@/assets/team-ashish-updated.png.asset.json";
import teamSrihan from "@/assets/team-srihan-updated.png.asset.json";
import teamDeepam from "@/assets/team-deepam-updated.png.asset.json";
import teamSatvik from "@/assets/team-satvik-updated.png.asset.json";
import teamAayan from "@/assets/team-aayan.jpg.asset.json";
import teamJohn from "@/assets/team-john.jpg.asset.json";

const teamMembers = [
  {
    name: "Shiv",
    description: "Hello, my name is Shiv! I go to Round Rock High School. I joined FTC to get familiar with Java and Python. I also joined because I adore robots, and they are very fascinating on how they work! In my free time, I play lots of sports and spend time with family and friends.",
    image: teamShiv.url
  },
  {
    name: "Ashish",
    description: "Hello, my name is Ashish! I go to Round Rock High School. I joined FTC to grasp an understanding of how robots work and the aspects behind them. In my free time, I play lots of sports, including basketball.",
    image: teamAshish.url
  },
  {
    name: "Srihan",
    description: "My name is Srihan, and I go to Round Rock High School. I joined FTC to learn about engineering and coding languages. In my free time, I like to play video games, play soccer with my friends, and sleep.",
    image: teamSrihan.url
  },
  {
    name: "Deepam",
    description: "My name is Deepam, and I go to McNeil High School. I joined FTC to gain engineering experience and learn how to program fluently in Java. In my free time, I like to code and play chess, Euphonium, and soccer.",
    image: teamDeepam.url
  },
  {
    name: "Satvik",
    description: "Hello, my name is Satvik, and I go to McNeil High School. I joined FTC to gain more knowledge about working as a team. I have 5 years of experience in FLL, and I wanted to take the next step. I enjoy playing cello, gaming, and playing with my friends.",
    image: teamSatvik.url
  },
  {
    name: "Aayan",
    description: "Hello, my name is Aayan! I go to Round Rock High School. I joined FTC to learn more about robotics, and I feel robots are very fascinating as to how they work! In my free time, I play sports, play chess, and spend time with family and friends.",
    image: teamAayan.url
  },
  {
    name: "John",
    description: "Hello, my name is John, and I go to Round Rock High School. I joined FTC to improve my coding skills, and to learn about building a bot, as well as doing CAD. In my free time, I code and spend time with family and friends.",
    image: teamJohn.url
  }
].sort((a, b) => a.name.localeCompare(b.name, "en"));

const MeetTheTeam = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Meet the <span className="text-primary">Team</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get to know the passionate individuals who make up our robotics team.
            </p>
          </div>
          
          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <InfoCard
                key={index}
                title={member.name}
                description={member.description}
                imagePlaceholder={member.image ? (
                  <img 
                    src={`https://beyond-pi-website.lovable.app${member.image}`} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top rounded-xl"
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

export default MeetTheTeam;
