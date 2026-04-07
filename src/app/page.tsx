export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Header */}
      <header className="px-6 py-6 max-w-6xl mx-auto">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">FlashGenius</div>
          <div className="flex gap-4">
            <a href="/dashboard" className="px-4 py-2 text-gray-600 hover:text-gray-900">Dashboard</a>
            <a href="/login" className="px-4 py-2 text-gray-600 hover:text-gray-900">Login</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-24 max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Turn Any Content Into
          <span className="text-indigo-600"> Smart Flashcards</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Upload your PDF, paste text, or enter a URL. Our AI instantly generates 
          Anki-ready flashcards so you can focus on learning, not creating.
        </p>
        <div className="flex gap-4 justify-center">
          <a 
            href="/create" 
            className="px-8 py-4 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Start Creating Free
          </a>
          <a 
            href="#features" 
            className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">1. Upload Content</h3>
              <p className="text-gray-600">Drop a PDF, paste text, or enter any URL. We handle the rest.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">2. AI Magic</h3>
              <p className="text-gray-600">Our AI identifies key concepts and generates Q&A flashcards instantly.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">3. Export to Anki</h3>
              <p className="text-gray-600">Download your .apkg file and import directly into Anki.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Learn Smarter?</h2>
        <p className="text-indigo-100 mb-10 max-w-xl mx-auto">
          Join thousands of students who use FlashGenius to ace their exams.
        </p>
        <a 
          href="/create" 
          className="inline-block px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition"
        >
          Get Started Free
        </a>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-gray-500">
        <p>© 2026 FlashGenius. All rights reserved.</p>
      </footer>
    </main>
  )
}
