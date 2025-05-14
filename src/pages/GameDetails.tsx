
import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import gsap from "gsap";
import { Download, Play } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Game data - this would normally come from an API
const gamesData = [
  {
    id: "fortnite",
    title: "Fortnite",
    developer: "Epic Games",
    genre: "Battle Royale",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "A free-to-play battle royale game with numerous game modes for every type of game player.",
    longDescription: "Fortnite Battle Royale is a free-to-play battle royale game developed and published by Epic Games. It's a companion game to Fortnite: Save the World. The game features up to 100 players, alone, in duos, or in squads of up to four players, attempting to be the last player or group alive by killing other players or evading them, while staying within a constantly shrinking safe zone to prevent taking lethal damage from being outside it.",
    releaseDate: "July 25, 2017",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile"],
    price: "Free to Play",
    size: "30 GB",
    systemRequirements: "Windows 7/8/10 64-bit, Core i3-3225 3.3 GHz, 4GB RAM, Intel HD 4000"
  },
  {
    id: "genshin-impact",
    title: "Genshin Impact",
    developer: "miHoYo",
    genre: "Action RPG",
    image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "An open-world action RPG with magical elemental combat and gacha mechanics.",
    longDescription: "Genshin Impact is an open-world action role-playing game developed and published by miHoYo. The game features a fantasy open-world environment and action-based battle system using elemental magic and character-switching, and uses gacha game monetization for players to obtain new characters, weapons, and other resources.",
    releaseDate: "September 28, 2020",
    platforms: ["PC", "PlayStation", "Mobile"],
    price: "Free to Play",
    size: "15 GB",
    systemRequirements: "Windows 7/8/10 64-bit, Core i5, 8GB RAM, NVIDIA GeForce GT 1030"
  },
  {
    id: "god-of-war",
    title: "God of War",
    developer: "Santa Monica Studio",
    genre: "Action-Adventure",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "An action-adventure game focusing on Norse mythology featuring Kratos and his son Atreus.",
    longDescription: "God of War is an action-adventure game developed by Santa Monica Studio and published by Sony Interactive Entertainment. It is the eighth installment in the God of War series, and serves as both a sequel to 2010's God of War III and a reimagining of the franchise. Unlike previous games, which were loosely based on Greek mythology, this installment is loosely inspired by Norse mythology, with the majority of it set in ancient Scandinavia in the realm of Midgard.",
    releaseDate: "April 20, 2018",
    platforms: ["PlayStation", "PC"],
    price: "$49.99",
    size: "70 GB",
    systemRequirements: "Windows 10 64-bit, Intel i5-2500k, 8GB RAM, NVIDIA GTX 960"
  },
  {
    id: "grand-theft-auto-v",
    title: "Grand Theft Auto V",
    developer: "Rockstar Games",
    genre: "Action-Adventure",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "An action-adventure game set in the fictional state of San Andreas.",
    longDescription: "Grand Theft Auto V is an action-adventure game developed by Rockstar North and published by Rockstar Games. It is the first main entry in the Grand Theft Auto series since 2008's Grand Theft Auto IV. Set within the fictional state of San Andreas, based on Southern California, the single-player story follows three protagonists—retired bank robber Michael De Santa, street gangster Franklin Clinton, and drug dealer and arms smuggler Trevor Philips—and their attempts to commit heists while under pressure from a corrupt government agency and powerful criminals.",
    releaseDate: "September 17, 2013",
    platforms: ["PC", "PlayStation", "Xbox"],
    price: "$29.99",
    size: "85 GB",
    systemRequirements: "Windows 10 64-bit, Intel Core i5-3470, 8GB RAM, NVIDIA GTX 660"
  },
  {
    id: "the-last-of-us",
    title: "The Last of Us",
    developer: "Naughty Dog",
    genre: "Action-Adventure",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "A post-apocalyptic action-adventure game focusing on the relationship between Joel and Ellie.",
    longDescription: "The Last of Us is an action-adventure survival horror game developed by Naughty Dog and published by Sony Computer Entertainment. Players control Joel, a smuggler tasked with escorting a teenage girl, Ellie, across a post-apocalyptic United States. The Last of Us is played from a third-person perspective. Players use firearms and improvised weapons, and can use stealth to defend against hostile humans and cannibalistic creatures infected by a mutated fungus in the genus Cordyceps.",
    releaseDate: "June 14, 2013",
    platforms: ["PlayStation"],
    price: "$39.99",
    size: "50 GB",
    systemRequirements: "PlayStation 4/5 Console"
  },
  {
    id: "minecraft",
    title: "Minecraft",
    developer: "Mojang Studios",
    genre: "Sandbox",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "A sandbox game focused on creativity and building in a procedurally generated world.",
    longDescription: "Minecraft is a sandbox video game developed by Mojang Studios. The game was created by Markus 'Notch' Persson in the Java programming language. In Minecraft, players explore a blocky, procedurally-generated 3D world with infinite terrain, and may discover and extract raw materials, craft tools and items, and build structures or earthworks.",
    releaseDate: "November 18, 2011",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile"],
    price: "$26.95",
    size: "1 GB",
    systemRequirements: "Windows 7 or later, Intel Core i3-3210, 4GB RAM, Intel HD Graphics 4000"
  },
  {
    id: "overwatch",
    title: "Overwatch",
    developer: "Blizzard Entertainment",
    genre: "First-person shooter",
    image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "A team-based first-person shooter featuring various heroes with unique abilities.",
    longDescription: "Overwatch is a team-based multiplayer first-person shooter developed and published by Blizzard Entertainment. Described as a 'hero shooter', Overwatch assigns players into two teams of six, with each player selecting from a roster of over 30 characters, known as 'heroes', each with a unique style of play that is divided into three general roles that fit their purpose: Damage, Support, and Tank.",
    releaseDate: "May 24, 2016",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
    price: "Free to Play",
    size: "30 GB",
    systemRequirements: "Windows 7/8/10 64-bit, Intel Core i3, 4GB RAM, NVIDIA GeForce GTX 460"
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    developer: "Rockstar Games",
    genre: "Action-Adventure",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "An epic tale of life in America's unforgiving heartland set in the wild west era.",
    longDescription: "Red Dead Redemption 2 is an action-adventure game developed and published by Rockstar Games. The game is the third entry in the Red Dead series and is a prequel to the 2010 game Red Dead Redemption. The story is set in 1899 and follows the exploits of outlaw Arthur Morgan, a member of the Van der Linde gang, in a fictionalized representation of the Western, Midwestern, and Southern United States.",
    releaseDate: "October 26, 2018",
    platforms: ["PC", "PlayStation", "Xbox"],
    price: "$59.99",
    size: "150 GB",
    systemRequirements: "Windows 10 64-bit, Intel Core i7-4770K, 12GB RAM, NVIDIA GeForce GTX 1060"
  },
  {
    id: "rocket-league",
    title: "Rocket League",
    developer: "Psyonix",
    genre: "Sports",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "A vehicular soccer video game featuring rocket-powered cars.",
    longDescription: "Rocket League is a vehicular soccer video game developed and published by Psyonix. The game features a competitive game mode based on teamwork and outmaneuvering opponents. Players work with their team to advance the ball down the field, and score goals in their opponents' net.",
    releaseDate: "July 7, 2015",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
    price: "Free to Play",
    size: "20 GB",
    systemRequirements: "Windows 7/8/10 64-bit, 2.5 GHz Dual-core, 4GB RAM, NVIDIA GeForce 760"
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    developer: "ConcernedApe",
    genre: "Simulation, RPG",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "An open-ended country-life RPG where you inherit your grandfather's old farm plot.",
    longDescription: "Stardew Valley is an open-ended country-life RPG developed by Eric 'ConcernedApe' Barone. You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home?",
    releaseDate: "February 26, 2016",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile"],
    price: "$14.99",
    size: "500 MB",
    systemRequirements: "Windows Vista or greater, 2 GHz, 2GB RAM, 256MB video memory"
  },
  {
    id: "valorant",
    title: "Valorant",
    developer: "Riot Games",
    genre: "First-person shooter",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities.",
    longDescription: "Valorant is a free-to-play multiplayer tactical first-person shooter developed and published by Riot Games. The game operates on an economy-round, objective-based, first-to-13 competitive format where you select a unique agent to play for the entirety of the match. Each agent comes with a distinct set of abilities that you must purchase with an in-game economic system.",
    releaseDate: "June 2, 2020",
    platforms: ["PC"],
    price: "Free to Play",
    size: "15 GB",
    systemRequirements: "Windows 7/8/10 64-bit, Intel Core 2 Duo E8400, 4GB RAM, Intel HD 4000"
  }
];

const GameDetails = () => {
  const { gameId } = useParams();
  const contentRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  
  // Find the game data based on the gameId parameter
  const game = gamesData.find(g => g.id === gameId);
  
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    if (headerRef.current && contentRef.current) {
      // GSAP animations
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );
      
      gsap.fromTo(
        contentRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 0.3, ease: "power2.out" }
      );
    }
  }, [gameId]);
  
  // Handle download button click
  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: `${game?.title} is now downloading. This is a demo, no actual download will occur.`,
    });
  };
  
  // Handle play button click
  const handlePlay = () => {
    toast({
      title: "Game Launching",
      description: `${game?.title} is launching. This is a demo, no actual game will launch.`,
    });
  };
  
  if (!game) {
    return (
      <div className="min-h-screen bg-[#1A1F2C] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
          <p className="mb-6">We couldn't find the game you're looking for.</p>
          <Link to="/">
            <Button className="bg-[#9b87f5] hover:bg-[#8a74f8]">
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[#1A1F2C] text-white pb-20">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#1A1F2C]/90 backdrop-blur-sm border-b border-[#9b87f5]/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-[#9b87f5]">GameVault</Link>
          </div>
          <div className="hidden md:flex space-x-10">
            <Link to="/#home" className="hover:text-[#9b87f5] font-medium transition-colors">Home</Link>
            <Link to="/#games" className="hover:text-[#9b87f5] font-medium transition-colors">Games</Link>
            <Link to="/#about" className="hover:text-[#9b87f5] font-medium transition-colors">About</Link>
            <Link to="/#contact" className="hover:text-[#9b87f5] font-medium transition-colors">Contact</Link>
          </div>
          <Button className="bg-[#9b87f5] hover:bg-[#8a74f8] text-white px-5 py-2 rounded-md font-medium transition-colors hidden md:block">
            Sign In
          </Button>
          <button className="md:hidden text-2xl">☰</button>
        </div>
      </nav>

      {/* Hero Header */}
      <div 
        className="w-full h-[50vh] bg-cover bg-center relative pt-20"
        style={{ 
          backgroundImage: `linear-gradient(rgba(26, 31, 44, 0.3), rgba(26, 31, 44, 1)), url('${game.image}')` 
        }}
      >
        <div ref={headerRef} className="container mx-auto px-4 h-full flex flex-col justify-end pb-10">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="bg-[#9b87f5]/20 text-[#9b87f5] px-3 py-1 rounded-full text-sm">
              {game.genre}
            </span>
            <span className="bg-[#252a3a] px-3 py-1 rounded-full text-sm">
              {game.developer}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold">{game.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-[#252a3a] rounded-xl p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-300 leading-relaxed mb-6">{game.longDescription}</p>
              
              <div className="flex flex-wrap gap-4">
                <Button onClick={handlePlay} className="bg-[#9b87f5] hover:bg-[#8a74f8] text-white rounded-md transition-colors">
                  <Play className="mr-2 h-4 w-4" /> Play Now
                </Button>
                <Button onClick={handleDownload} variant="outline" className="border-[#9b87f5] text-[#9b87f5] hover:bg-[#9b87f5]/10">
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
              </div>
            </div>
            
            <div className="bg-[#252a3a] rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4">Screenshots</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#1A1F2C] h-48 rounded-lg overflow-hidden">
                  <img 
                    src={game.image} 
                    alt={`${game.title} screenshot 1`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#1A1F2C] h-48 rounded-lg overflow-hidden">
                  <img 
                    src={game.image} 
                    alt={`${game.title} screenshot 2`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="bg-[#252a3a] border-none">
              <CardHeader>
                <CardTitle>Game Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Release Date</h3>
                  <p>{game.releaseDate}</p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Platforms</h3>
                  <div className="flex flex-wrap gap-2">
                    {game.platforms.map((platform, index) => (
                      <span 
                        key={index}
                        className="bg-[#1A1F2C] px-3 py-1 text-sm rounded-full"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Size</h3>
                  <p>{game.size}</p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 mb-1">Price</h3>
                  <p>{game.price}</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-[#252a3a] border-none">
              <CardHeader>
                <CardTitle>System Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  {game.systemRequirements}
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="bg-[#252a3a] border-none">
              <CardHeader>
                <CardTitle>More Games Like This</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {gamesData.filter(g => g.genre === game.genre && g.id !== game.id)
                  .slice(0, 3)
                  .map(relatedGame => (
                    <Link 
                      key={relatedGame.id} 
                      to={`/game/${relatedGame.id}`}
                      className="flex items-center gap-3 hover:bg-[#1A1F2C] p-2 rounded-lg transition-colors"
                    >
                      <div className="w-16 h-16 rounded-md overflow-hidden">
                        <img 
                          src={relatedGame.image} 
                          alt={relatedGame.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">{relatedGame.title}</h4>
                        <p className="text-sm text-gray-400">{relatedGame.genre}</p>
                      </div>
                    </Link>
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
