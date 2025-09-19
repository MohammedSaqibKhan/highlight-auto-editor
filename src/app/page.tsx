export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold mb-4 text-center">
        🎮 AI Highlight Auto-Editor
      </h1>
      <p className="text-gray-600 text-center max-w-lg">
        Upload your BGMI/PUBG gameplay and get an AI-generated highlight reel in minutes.
      </p>
      <a
        href="/upload"
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        Get Started →
      </a>
    </main>
  );
}
