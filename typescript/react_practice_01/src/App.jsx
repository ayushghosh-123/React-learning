
import Card from './components/card'

const App = () => {
  const arr = [
    {
      id: 1,
      name: "Ayush Ghosh",
      role: "Creative Developer",
      bio: "Passionate about AI, EdTech, and smart systems. Loves building things that matter.",
      image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
    },
    {
      id: 2,
      name: "Riya Sharma",
      role: "UI/UX Designer",
      bio: "Designs intuitive experiences with a focus on accessibility and user delight.",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    },
    {
      id: 3,
      name: "Arjun Mehta",
      role: "Full Stack Engineer",
      bio: "Enjoys building scalable web apps using React, Node.js, and cloud technologies.",
      image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
    },
    {
      id: 4,
      name: "Sneha Patel",
      role: "AI Researcher",
      bio: "Exploring machine learning to make education more adaptive and personalized.",
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    },
    {
      id: 5,
      name: "Rohan Das",
      role: "Backend Engineer",
      bio: "Focused on building reliable and efficient APIs and database systems.",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6",
    },
  ];

  return (
    <div className="bg-black min-h-screen overflow-y-auto">
      {/* Optional Navbar */}
      {/* <Navbar /> */}

      <div className="flex flex-wrap justify-center items-center gap-6 p-6">
        {arr.map((user) => (
          <Card
            key={user.id}
            value={user.id}
            user={user.name}
            role={user.role}
            bio={user.bio}
            image={user.image}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
