import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const gamesContainerRef = useRef<HTMLDivElement>(null);

  // Game data
  const games = [
    {
      id: "fortnite",
      title: "Fortnite",
      developer: "Epic Games",
      genre: "Battle Royale",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "A free-to-play battle royale game with numerous game modes for every type of game player."
    },
    {
      id: "genshin-impact",
      title: "Genshin Impact",
      developer: "miHoYo",
      genre: "Action RPG",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "An open-world action RPG with magical elemental combat and gacha mechanics."
    },
    {
      id: "god-of-war",
      title: "God of War",
      developer: "Santa Monica Studio",
      genre: "Action-Adventure",
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "An action-adventure game focusing on Norse mythology featuring Kratos and his son Atreus."
    },
    {
      id: "grand-theft-auto-v",
      title: "Grand Theft Auto V",
      developer: "Rockstar Games",
      genre: "Action-Adventure",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "An action-adventure game set in the fictional state of San Andreas."
    },
    {
      id: "the-last-of-us",
      title: "The Last of Us",
      developer: "Naughty Dog",
      genre: "Action-Adventure",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "A post-apocalyptic action-adventure game focusing on the relationship between Joel and Ellie."
    },
    {
      id: "minecraft",
      title: "Minecraft",
      developer: "Mojang Studios",
      genre: "Sandbox",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "A sandbox game focused on creativity and building in a procedurally generated world."
    },
    {
      id: "overwatch",
      title: "Overwatch",
      developer: "Blizzard Entertainment",
      genre: "First-person shooter",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "A team-based first-person shooter featuring various heroes with unique abilities."
    },
    {
      id: "red-dead-redemption-2",
      title: "Red Dead Redemption 2",
      developer: "Rockstar Games",
      genre: "Action-Adventure",
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "An epic tale of life in America's unforgiving heartland set in the wild west era."
    },
    {
      id: "rocket-league",
      title: "Rocket League",
      developer: "Psyonix",
      genre: "Sports",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "A vehicular soccer video game featuring rocket-powered cars."
    },
    {
      id: "stardew-valley",
      title: "Stardew Valley",
      developer: "ConcernedApe",
      genre: "Simulation, RPG",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "An open-ended country-life RPG where you inherit your grandfather's old farm plot."
    },
    {
      id: "valorant",
      title: "Valorant",
      developer: "Riot Games",
      genre: "First-person shooter",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities."
    }
  ];

  useEffect(() => {
    // GSAP animation for the header
    gsap.from(".hero-content", {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });

    // GSAP animation for game cards
    if (gamesContainerRef.current) {
      const gameCards = gamesContainerRef.current.querySelectorAll(".game-card");
      
      gameCards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { 
            y: 100, 
            opacity: 0 
          },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.6, 
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top bottom-=100",
              toggleActions: "play none none none",
            }
          }
        );
      });

      // Hover animation setup
      gameCards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { 
            scale: 1.05, 
            boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
            duration: 0.3 
          });
        });
        
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { 
            scale: 1, 
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            duration: 0.3 
          });
        });
      });
    }
  }, []);

  return (
    <div className="bg-[#1A1F2C] min-h-screen text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#1A1F2C]/90 backdrop-blur-sm border-b border-[#9b87f5]/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-[#9b87f5]">GameVault</span>
          </div>
          <div className="hidden md:flex space-x-10">
            <a href="#home" className="hover:text-[#9b87f5] font-medium transition-colors">Home</a>
            <a href="#games" className="hover:text-[#9b87f5] font-medium transition-colors">Games</a>
            <a href="#about" className="hover:text-[#9b87f5] font-medium transition-colors">About</a>
            <a href="#contact" className="hover:text-[#9b87f5] font-medium transition-colors">Contact</a>
          </div>
          <button className="bg-[#9b87f5] hover:bg-[#8a74f8] text-white px-5 py-2 rounded-md font-medium transition-colors hidden md:block">
            Sign In
          </button>
          <button className="md:hidden text-2xl">☰</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(26, 31, 44, 0.7), rgba(26, 31, 44, 1)), url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')" }}>
        <div className="container mx-auto px-4 hero-content">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover <span className="text-[#9b87f5]">Amazing</span> Games
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl">
            Explore the world's most popular games all in one place.
            Find your next adventure today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#games">
              <button className="bg-[#9b87f5] hover:bg-[#8a74f8] text-white px-8 py-3 rounded-md font-medium transition-colors text-lg">
                Explore Games
              </button>
            </a>
            <button className="bg-transparent border border-[#9b87f5] hover:bg-[#9b87f5]/10 text-white px-8 py-3 rounded-md font-medium transition-colors text-lg">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="py-20 bg-[#1A1F2C]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Popular <span className="text-[#9b87f5]">Games</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Discover the most popular games across all platforms, from action-packed shooters to relaxing simulations.
            </p>
          </div>
          
          <div ref={gamesContainerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {games.map((game) => (
              <div key={game.id} className="game-card bg-[#252a3a] rounded-xl overflow-hidden shadow-lg hover:cursor-pointer">
                <Link to={`/game/${game.id}`}>
                  <div className="h-52 overflow-hidden">
                    <img 
                      src={game.image} 
                      alt={game.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold">{game.title}</h3>
                      <span className="bg-[#9b87f5]/20 text-[#9b87f5] text-xs px-3 py-1 rounded-full">
                        {game.genre}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">{game.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">{game.developer}</span>
                      <button className="bg-[#9b87f5] hover:bg-[#8a74f8] text-white text-sm px-4 py-2 rounded-md transition-colors">
                        Learn More
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#252a3a]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-[#9b87f5]">GameVault</span>
            </h2>
            <p className="text-gray-300 mb-10 text-lg">
              GameVault is your ultimate destination for discovering the best games across all platforms. 
              We curate lists of the most popular titles, provide detailed information, and help you 
              find your next gaming adventure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="bg-[#9b87f5]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#9b87f5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Discover</h3>
                <p className="text-gray-400">Find new games based on your preferences and play style.</p>
              </div>
              <div className="p-6">
                <div className="bg-[#9b87f5]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#9b87f5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Explore</h3>
                <p className="text-gray-400">Deep dive into game details, screenshots, and reviews.</p>
              </div>
              <div className="p-6">
                <div className="bg-[#9b87f5]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#9b87f5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Connect</h3>
                <p className="text-gray-400">Join our community and share your gaming experiences.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1F2C] py-10 border-t border-[#9b87f5]/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-10 md:mb-0">
              <h3 className="text-2xl font-bold text-[#9b87f5] mb-4">GameVault</h3>
              <p className="text-gray-400 max-w-xs">Your ultimate destination for gaming information and communities.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
              <div>
                <h4 className="font-semibold mb-4 text-white">Navigation</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Home</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Games</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-white">Resources</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">News</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Reviews</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Forums</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-white">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Terms</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Cookies</a></li>
                  <li><a href="#" className="hover:text-[#9b87f5] transition-colors">Licenses</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-5 border-t border-[#9b87f5]/10">
            <p className="text-center text-gray-500">© 2025 GameVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
