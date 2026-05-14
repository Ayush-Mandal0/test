import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useEffect, useRef, useState } from 'react';





function Team() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen font-sans antialiased" ref={ref}>
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-48 pb-24 overflow-hidden mesh-gradient flex items-center min-h-[60vh]">
        <div className="absolute top-10 left-[10%] w-96 h-96 rounded-full bg-sky-500/10 blur-[120px] animate-float-slow" />
        <div className="absolute bottom-0 right-[5%] w-80 h-80 rounded-full bg-indigo-500/10 blur-[100px] animate-float-slow-reverse" />
        
        <div className="relative section-shell z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8">
                <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-400 text-[10px] font-black uppercase tracking-[0.3em]">
                    The Development Team
                </span>
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Active: v2.0
                </span>
            </div>
            <h1 className="text-white text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-10">
              Meet the Visionaries <br/><span className="text-gradient font-display">Behind the App.</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-2xl font-medium leading-relaxed max-w-2xl">
              Passionate developers building the next wave of healthcare technology. 
              We are creating the future, one commit at a time.
            </p>
          </div>

          <div className="relative group/award">
            <div className="absolute inset-0 bg-sky-500/30 blur-[100px] rounded-full animate-pulse-ring" />
            <div className="relative glass-light border border-white/20 p-10 md:p-14 rounded-[4rem] shadow-2xl max-w-sm backdrop-blur-3xl overflow-hidden text-center group">
                <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-4xl shadow-2xl shadow-sky-500/40 mx-auto mb-8 animate-bounce-slow">🏥</div>
                <p className="text-sky-400 text-[10px] font-black uppercase tracking-[0.3em] mb-3">About This Project</p>
                <h3 className="text-white text-3xl font-black leading-tight mb-6">NearestDoctor <br/>Platform</h3>
                <p className="text-slate-300 text-sm font-medium leading-relaxed mb-8">
                    An AI-powered healthcare platform combining Machine Learning diagnostics, Blockchain security, and seamless patient-doctor connectivity.
                </p>
                <div className="inline-flex items-center gap-3 py-3 px-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white text-xs font-black uppercase tracking-widest">Full Stack Project</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-32 bg-slate-50 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-sky-100/50 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-indigo-100/50 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="section-shell relative z-10">
          
          {/* Product Vision Section */}
          <div className="max-w-7xl mx-auto mb-40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className={`space-y-12 transition-all duration-1000 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
                    <div>
                        <span className="text-sky-500 text-[10px] font-black uppercase tracking-[0.4em]">Product Narrative</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mt-6">
                            Building NearestDoctor: A Journey of <span className="text-sky-500">Innovation.</span>
                        </h2>
                    </div>
                    <div className="space-y-6">
                        <p className="text-slate-600 text-lg font-semibold leading-relaxed">
                            NearestDoctor didn't start as just a project; it started as a mission to make 
                            healthcare accessible, secure, and intelligent.
                        </p>
                        <p className="text-slate-500 text-md font-medium leading-relaxed">
                            Throughout our development journey, we tackled complex challenges in 
                            Artificial Intelligence, Blockchain technology, and User Experience. Every member 
                            of the team brought a unique expertise to ensure that a patient's 
                            first symptom to their final secured record is handled with world-class technology.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-slate-900 font-black text-3xl mb-2">100%</h4>
                            <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Student Created</p>
                        </div>
                        <div>
                            <h4 className="text-slate-900 font-black text-3xl mb-2">TYCS</h4>
                            <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Origin</p>
                        </div>
                    </div>
                </div>
                <div className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                     <div className="space-y-6 pt-12">
                        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100 group hover:bg-slate-900 transition-all duration-500">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🤖</div>
                            <h4 className="text-slate-900 font-black group-hover:text-white transition-colors">AI Core</h4>
                            <p className="text-slate-500 text-xs mt-2 font-semibold group-hover:text-slate-400 transition-colors">Symptom detection & OCR.</p>
                        </div>
                        <div className="bg-sky-500 p-8 rounded-[3rem] shadow-xl shadow-sky-500/20 text-white transform hover:scale-105 transition-all">
                            <div className="text-4xl mb-4">🔐</div>
                            <h4 className="text-white font-black">Security</h4>
                            <p className="text-sky-100 text-xs mt-2 font-semibold">Face ID & Blockchain privacy.</p>
                        </div>
                     </div>
                     <div className="space-y-6">
                        <div className="bg-slate-900 p-8 rounded-[3rem] shadow-xl text-white transform hover:scale-105 transition-all">
                            <div className="text-4xl mb-4">⛓️</div>
                            <h4 className="text-white font-black">Blockchain</h4>
                            <p className="text-slate-400 text-xs mt-2 font-semibold">Immutable medical records.</p>
                        </div>
                        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100 group hover:bg-sky-500 transition-all duration-500">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🏥</div>
                            <h4 className="text-slate-900 font-black group-hover:text-white transition-colors">Access</h4>
                            <p className="text-slate-500 text-xs mt-2 font-semibold group-hover:text-sky-100 transition-colors">Connecting patients to doctors.</p>
                        </div>
                     </div>
                </div>
            </div>
          </div>



          {/* v3 Roadmap / Vision Section */}
          <div className="mt-48 max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-[4rem] bg-slate-900 p-8 md:p-20 shadow-2xl">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-500/10 blur-[120px] rounded-full translate-x-1/2" />
                
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-10">
                        <div>
                            <span className="flex items-center gap-2 text-sky-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                                Future Proofing
                            </span>
                            <h2 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                                The Next Generation: <span className="text-sky-400">NearestDoctor v3.</span>
                            </h2>
                        </div>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed">
                            Under the leadership of our core maintainers, we are actively developing the next major evolution 
                             of the platform. Version 3 isn't just an update it's a complete technological leap.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {[
                                { title: 'FastAPI Backend', desc: 'Migrating to a monolithic, hyper-fast Python backend for better performance.' },
                                { title: 'LLM Integration', desc: 'Deploying advanced language models for smarter, more human-like symptom analysis.' },
                                { title: 'Modern UI/UX', desc: 'A total design overhaul using the latest premium components and fluid animations.' },
                                { title: 'Cloud Scalability', desc: 'Transitioning to a highly scalable, cloud-native architecture ready for global impact.' }
                            ].map((item, i) => (
                                <div key={i} className="space-y-2">
                                    <h4 className="text-white font-black text-sm uppercase tracking-wider flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                                        {item.title}
                                    </h4>
                                    <p className="text-slate-500 text-xs font-semibold">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative flex justify-center">
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            {/* Rotating geometric elements for v3 feel */}
                            <div className="absolute inset-0 border-4 border-dashed border-sky-500/20 rounded-full animate-spin-slow" />
                            <div className="absolute inset-8 border-4 border-sky-500/40 rounded-full animate-spin-slow-reverse" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-white text-9xl font-black opacity-10 font-display">v3</span>
                                <div className="absolute bg-sky-500 text-white px-8 py-4 rounded-2xl font-black text-2xl shadow-2xl shadow-sky-500/50 -rotate-12 hover:rotate-0 transition-transform cursor-default">
                                    IN PROGRESS
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Team;
