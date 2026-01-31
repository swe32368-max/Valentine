import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Check, Mail, Send } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Lovable
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#problem" className="text-gray-700 hover:text-purple-600 transition-colors">Problem</a>
            <a href="#solution" className="text-gray-700 hover:text-purple-600 transition-colors">Solution</a>
            <a href="#results" className="text-gray-700 hover:text-purple-600 transition-colors">Results</a>
            <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</a>
          </div>

          <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
            Get Started
          </button>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <a href="#problem" className="block text-gray-700 hover:text-purple-600">Problem</a>
            <a href="#solution" className="block text-gray-700 hover:text-purple-600">Solution</a>
            <a href="#results" className="block text-gray-700 hover:text-purple-600">Results</a>
            <a href="#contact" className="block text-gray-700 hover:text-purple-600">Contact</a>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-2 bg-purple-100 rounded-full text-purple-600 text-sm font-semibold animate-pulse">
            ✨ Transform Your Business Today
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent leading-tight">
            Build Something Lovable
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            The platform that turns your vision into reality. Create stunning applications without the complexity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-lg font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition-all flex items-center justify-center">
              Start Free Trial <ArrowRight className="ml-2" />
            </button>
            <button className="px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-semibold border-2 border-purple-600 hover:bg-purple-50 transition-all">
              Watch Demo
            </button>
          </div>
        </div>

        <div className="mt-16 relative">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-1 shadow-2xl">
            <div className="bg-white rounded-xl p-8">
              <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                <div className="text-6xl">🚀</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  const problems = [
    { icon: "⏰", title: "Time-Consuming Development", desc: "Traditional development takes months, delaying your launch" },
    { icon: "💰", title: "High Costs", desc: "Hiring developers and maintaining code drains resources" },
    { icon: "🔧", title: "Technical Complexity", desc: "Complex tools require extensive training and expertise" },
    { icon: "📉", title: "Slow Iteration", desc: "Making changes takes too long, preventing rapid testing" }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            The Challenge
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building modern applications is harder than it needs to be. We understand your pain points.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((problem, idx) => (
            <div key={idx} className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl border-2 border-red-100 hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{problem.title}</h3>
              <p className="text-gray-600 text-lg">{problem.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SolutionSection = () => {
  const features = [
    { icon: "⚡", title: "Lightning Fast", desc: "Build in hours, not months" },
    { icon: "🎨", title: "Beautiful Design", desc: "Professional UI out of the box" },
    { icon: "🔄", title: "Easy Updates", desc: "Make changes instantly" },
    { icon: "💡", title: "Intuitive", desc: "No coding required" },
    { icon: "🌐", title: "Deploy Anywhere", desc: "One-click deployment" },
    { icon: "🔒", title: "Secure", desc: "Enterprise-grade security" }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            The Solution
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A platform that empowers you to create without limitations. Fast, beautiful, and powerful.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ResultsSection = () => {
  const stats = [
    { number: "10x", label: "Faster Development" },
    { number: "75%", label: "Cost Reduction" },
    { number: "50K+", label: "Happy Users" },
    { number: "99.9%", label: "Uptime" }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-pink-600">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Proven Results
        </h2>
        <p className="text-xl text-purple-100 mb-16 max-w-3xl mx-auto">
          Join thousands of businesses who have transformed their operations with our platform.
        </p>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
              <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-purple-100 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20">
          <p className="text-2xl text-white italic mb-4">
            "This platform changed everything for us. We launched in weeks instead of months."
          </p>
          <p className="text-purple-100 font-semibold">— Sarah Johnson, CEO at TechStart</p>
        </div>
      </div>
    </section>
  );
};

const EmailSequenceSection = () => {
  const emails = [
    { day: "Day 1", subject: "Welcome! Let's get you started", preview: "Your journey begins here..." },
    { day: "Day 3", subject: "Quick wins: Your first project", preview: "See results in minutes..." },
    { day: "Day 7", subject: "Advanced features unlocked", preview: "Take it to the next level..." },
    { day: "Day 14", subject: "Success stories from users like you", preview: "Be inspired by others..." }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Mail className="w-16 h-16 mx-auto mb-4 text-purple-600" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Guided Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We'll guide you every step of the way with our proven onboarding sequence.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {emails.map((email, idx) => (
            <div key={idx} className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-l-4 border-purple-600 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {email.day}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{email.subject}</h3>
                  <p className="text-gray-600">{email.preview}</p>
                </div>
                <Check className="w-6 h-6 text-green-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email && email.includes('@')) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900 to-pink-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-purple-100 mb-12">
          Join thousands of innovators building the future. Start your free trial today.
        </p>

        <div className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full text-lg focus:outline-none focus:ring-4 focus:ring-purple-300"
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            />
            <button
              onClick={handleSubmit}
              className="px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-semibold hover:bg-purple-50 transition-all flex items-center justify-center"
            >
              <Send className="mr-2" /> Start Free
            </button>
          </div>
        </div>

        {submitted && (
          <div className="mt-6 bg-green-500 text-white px-6 py-3 rounded-full inline-block animate-bounce">
            ✓ Thanks! Check your email for next steps.
          </div>
        )}

        <p className="mt-6 text-purple-200 text-sm">
          No credit card required • 14-day free trial • Cancel anytime
        </p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Lovable
            </div>
            <p className="text-gray-400">Building the future, together.</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2026 Lovable. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <section id="problem">
          <ProblemSection />
        </section>
        <section id="solution">
          <SolutionSection />
        </section>
        <section id="results">
          <ResultsSection />
        </section>
        <EmailSequenceSection />
        <section id="contact">
          <CTASection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;