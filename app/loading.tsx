export default function Loading() {
  return (
    <main className="min-h-screen pt-16 flex items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="text-white font-bold text-2xl">G</span>
        </div>
        <p className="text-zinc-600 dark:text-zinc-400 text-lg">Loading...</p>
      </div>
    </main>
  );
}
