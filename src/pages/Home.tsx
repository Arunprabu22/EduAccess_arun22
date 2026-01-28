import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { GraduationCap, Users, Shield, BookOpen, Rocket, Brain, Globe, Sparkles } from 'lucide-react';
import FloatingCard from '../components/FloatingCard';

const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [stats, setStats] = useState({ students: 0, courses: 0, mentors: 0 });

  useEffect(() => {
    // Simulate counting animation
    const interval = setInterval(() => {
      setStats(prev => ({
        students: prev.students < 1500 ? prev.students + 50 : 1500,
        courses: prev.courses < 45 ? prev.courses + 2 : 45,
        mentors: prev.mentors < 120 ? prev.mentors + 5 : 120
      }));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] -z-10 animate-float" style={{ animationDelay: '2s' }} />

      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-indigo-900/40 border border-indigo-500/30 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-indigo-200">Welcome to the Future of Education</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Unlock Your <span className="text-gradient">Potential</span> in the <span className="relative inline-block">
              EduVerse
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-indigo-500" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7655 4.90805 78.4358 -3.0039 198.001 3.49997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience a new dimension of learning with AI-driven mentorship, immersive course content, and global collaboration.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            {isAuthenticated ? (
              <Link
                to={user?.role === 'admin' ? '/admin' : '/dashboard'}
                className="btn-primary flex items-center group w-full sm:w-auto justify-center"
              >
                Enter Dashboard
                <Rocket className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn-primary w-full sm:w-auto justify-center">
                  Get Started
                </Link>
                <Link to="/login" className="btn-secondary w-full sm:w-auto justify-center">
                  Sign In
                </Link>
              </>
            )}
            <Link to="/eduverse" className="glass px-6 py-3 rounded-xl font-semibold text-white hover:bg-white/20 transition-all flex items-center w-full sm:w-auto justify-center">
              <Globe className="w-5 h-5 mr-2 text-indigo-400" />
              Explore EduVerse
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="glass-card p-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-transparent to-purple-500/10" />
           
           <div className="relative z-10">
             <h3 className="text-4xl font-bold text-white mb-2">{stats.students}+</h3>
             <p className="text-slate-400">Active Learners</p>
           </div>
           <div className="relative z-10 border-t md:border-t-0 md:border-l border-slate-700 pt-8 md:pt-0">
             <h3 className="text-4xl font-bold text-white mb-2">{stats.courses}+</h3>
             <p className="text-slate-400">Premium Courses</p>
           </div>
           <div className="relative z-10 border-t md:border-t-0 md:border-l border-slate-700 pt-8 md:pt-0">
             <h3 className="text-4xl font-bold text-white mb-2">{stats.mentors}+</h3>
             <p className="text-slate-400">Expert Mentors</p>
           </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose <span className="text-indigo-500">EduAccess</span>?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We don't just teach. We immerse you in an ecosystem designed for rapid growth and mastery.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FloatingCard 
            icon={Brain} 
            title="AI Neural Mentor" 
            description="Get real-time answers and personalized study paths generated by our advanced AI engine."
            delay={0}
          />
          <FloatingCard 
            icon={Shield} 
            title="Blockchain Verified" 
            description="Your certificates are secured on the blockchain, ensuring they are tamper-proof and globally recognized."
            delay={100}
          />
          <FloatingCard 
            icon={Globe} 
            title="Global Classrooms" 
            description="Connect with peers from around the world in our high-fidelity virtual study environments."
            delay={200}
          />
           <FloatingCard 
            icon={BookOpen} 
            title="Adaptive Curriculum" 
            description="The coursework evolves with you. The better you perform, the more challenging and rewarding it becomes."
            delay={300}
          />
           <FloatingCard 
            icon={Users} 
            title="Community Hubs" 
            description="Join dedicated squads for specific technologies and build projects together."
            delay={400}
          />
           <FloatingCard 
            icon={GraduationCap} 
            title="Career Launchpad" 
            description="Direct integration with hiring partners to get you placed as soon as you graduate."
            delay={500}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;