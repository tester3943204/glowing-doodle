import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ToolCard } from "@/components/ToolCard";
import LightRays from "@/components/LightRays";

const toolsData = [
  {
    title: "Ad-links Bypasser 🔓",
    badgeText: "BYPASS",
    badgeVariant: "bypass" as const,
    links: [
      { href: "https://bypass.link/", label: "bypass.link", featured: true },
      { href: "https://bypass.city/", label: "bypass.city" },
      { href: "https://bypass.vip/", label: "bypass.vip" },
    ],
  },
  {
    title: "Exploit Verification 🕵️‍♂️",
    badgeText: "SAFETY",
    badgeVariant: "safety" as const,
    links: [
      { href: "https://whatexpsare.online/", label: "Whatexpsareonline" },
      { href: "https://voxlis.net/", label: "voxlis.net 🛡️" },
    ],
  },
  {
    title: "Movies & Shows 🍿",
    badgeText: "FREE",
    badgeVariant: "free" as const,
    links: [
      { href: "https://345movies.com/movies", label: "345movies", featured: true },
      { href: "https://cinema.7xtream.com/", label: "7x Stream", featured: true },
      { href: "https://broflix.cc/", label: "Broflix", featured: true },
    ],
  },
  {
    title: "Free Streaming 📺",
    badgeText: "ANIME",
    badgeVariant: "anime" as const,
    links: [
      { href: "https://animepahe.ru/", label: "AnimePahe" },
      { href: "https://hianime.to/", label: "hianime", featured: true },
      { href: "https://www.miruro.tv/", label: "miruro", featured: true },
    ],
  },
  {
    title: "Free Cracked Softwares 🐞",
    badgeText: "CRACKS",
    badgeVariant: "cracks" as const,
    links: [
      { href: "https://cracksurl.com/", label: "CracksURL", featured: true },
    ],
  },
  {
    title: "Windows/Office Activation 🪟",
    badgeText: "ACTIVATOR",
    badgeVariant: "cracks" as const,
    links: [
      { href: "https://massgrave.dev/", label: "Microsoft Activation Scripts (MAS)", featured: true },
    ],
  },
  {
    title: "Roblox Script 🔎",
    badgeText: "SCRIPTS",
    badgeVariant: "scripts" as const,
    links: [
      { href: "https://scriptblox.com/", label: "Scriptblox", featured: true },
      { href: "https://rscripts.net/", label: "Rscripts", featured: true },
      { href: "https://robloxscripts.com/", label: "Roblox Scripts", featured: true },
      { href: "https://rbxscript.com/posts/roblox/scripts", label: "RbxScripts ✔️" },
    ],
  },
];

const Index = () => {
  const openDeveloperLink = () => {
    window.open('https://guns.lol/lerps', '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* WebGL Light Rays Background */}
      <div className="fixed inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>
      
      <AnimatedBackground />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        <header className="text-center mb-12 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]">
          <h1 className="text-5xl md:text-6xl font-semibold mb-4 gradient-text animate-float">
            PLUH Tools🛠️
          </h1>
          
          <p className="text-text-muted mb-4 opacity-0 animate-[fadeIn_0.8s_ease-out_0.3s_forwards]">
            ⭐ = highly reputable • Curated security & privacy resources
          </p>
          
          <div className="space-y-2 text-sm">
            <p className="text-text-muted opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
              Developed by <strong><em>remindme</em></strong>. aka{" "}
              <button
                onClick={openDeveloperLink}
                className="text-primary hover:text-primary/80 transition-colors animate-float hover:scale-105"
              >
                ❤️Lerps(PLUH)❤️ ᴄʟɪᴄᴋ ᴍᴇ →
              </button>
            </p>
            
            <p className="text-text-muted opacity-0 animate-[fadeIn_0.8s_ease-out_0.9s_forwards]">
              100% safe{" "}
              <a
                href="https://www.virustotal.com/gui/file/3120695db09c809516c2ec6bd94d2455bf7f7bd8eb71b2bd598d0c727aaaa41b/detection"
                target="_blank"
                rel="noopener noreferrer"
                className="text-badge-safety hover:text-badge-safety/80 transition-colors animate-glow"
              >
                VirusTotal verified 💚 Click here to check
              </a>
            </p>
            
            <p className="text-text-muted opacity-0 animate-[fadeIn_0.8s_ease-out_1.2s_forwards]">
              Protect yourself from malicious ads on certain websites by using an ad blocker.{" "}
              <a
                href="https://chromewebstore.google.com/detail/ddkjiahejlhfcafbddmgiahcphecmpfh?utm_source=item-share-cb"
                target="_blank"
                rel="noopener noreferrer"
                className="text-badge-safety hover:text-badge-safety/80 transition-colors animate-glow"
              >
                Click here to get one
              </a>
            </p>
          </div>
        </header>

        <div className="space-y-6">
          {toolsData.map((tool, index) => (
            <ToolCard
              key={tool.title}
              title={tool.title}
              badgeText={tool.badgeText}
              badgeVariant={tool.badgeVariant}
              links={tool.links}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;