import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import UploadImage from '../patient/upload-image/UploadImage';
import Iconify from '../../components/common/Iconify';

function XrayScanner() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-16 overflow-hidden mesh-gradient">
        <div className="absolute top-6 left-[25%] w-72 h-72 rounded-full bg-sky-500/10 blur-[80px] animate-float-slow" />
        <div className="section-shell relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            AI-Powered Diagnostics
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-black tracking-tight mb-4">
            Chest X-Ray <span className="text-gradient">Analysis</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
            Upload a chest X-ray scan and our deep learning model will analyze it for COVID-19, Pneumonia, Tuberculosis, or confirm it's Normal.
          </p>
        </div>
      </div>

      {/* Scanner Section */}
      <section className="py-20 bg-slate-50">
        <div className="section-shell">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            
            {/* Instructions */}
            <div className="xl:col-span-4 space-y-6">
              <div className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-sky-500/20 via-transparent to-transparent opacity-50" />
                <div className="relative z-10 space-y-8">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                      <Iconify icon="solar:lightbulb-bolt-bold-duotone" width={28} className="text-sky-400" />
                    </div>
                    <h3 className="text-xl font-black">How It Works</h3>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                      Our AI uses a Convolutional Neural Network trained on thousands of chest X-rays.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {[
                      { step: '01', title: 'Upload Scan', desc: 'Drop or select a chest X-ray image (JPEG/PNG).' },
                      { step: '02', title: 'AI Analysis', desc: 'The model validates it\'s an X-ray, then classifies it.' },
                      { step: '03', title: 'Get Results', desc: 'Receive instant prediction with recommended next steps.' },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-4">
                        <span className="text-sky-500 font-black text-xs mt-1">{item.step}</span>
                        <div>
                          <p className="text-white font-bold text-sm">{item.title}</p>
                          <p className="text-slate-400 text-xs font-medium">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100 flex items-start gap-4">
                <Iconify icon="eva:alert-triangle-fill" className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-800 font-bold text-sm">Disclaimer</p>
                  <p className="text-amber-700 text-xs font-medium mt-1 leading-relaxed">
                    This tool is for educational purposes only. Always consult a qualified medical professional for diagnosis.
                  </p>
                </div>
              </div>
            </div>

            {/* Upload Area */}
            <div className="xl:col-span-8">
              <UploadImage />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default XrayScanner;
