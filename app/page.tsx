export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      
      <nav className="w-full border-b border-gray-800 p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          CrossFit Project
        </h1>

        <div className="flex gap-6 text-gray-300">
          <button>Leaderboard</button>
          <button>Workouts</button>
          <button>Login</button>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center h-[80vh]">
        <h2 className="text-4xl md:text-6xl font-bold mb-4 text-center px-4">
          Competitive Fitness Leaderboard
        </h2>

        <p className="text-gray-400 text-xl">
          Track workouts. Submit scores. Compete.
        </p>
      </section>

    </main>
  );
}