import { useParams, Link } from "react-router-dom";
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';

const covid = [
  {
    heading: "Self Isolate",
    icon: "🏠",
    subHeading: "As soon as you have tested positive for the Coronavirus, you must self-isolate for at least 14 days. Isolate yourself in a well-ventilated room, keep doors closed, and wear a triple-layer mask changed every 8 hours. A single caretaker should check on you wearing appropriate PPE and an N95 mask.",
  },
  {
    heading: "Regular Monitoring",
    icon: "📊",
    subHeading: "Monitor your recovery throughout isolation. Use an oximeter to check oxygen levels and a thermometer for temperature. Maintain a record of all results — irregularities can help identify whether further assistance is required. Eat nutritious meals and stay hydrated.",
  },
  {
    heading: "Medications",
    icon: "💊",
    subHeading: "Use supportive medicines such as cough syrups and paracetamol for mild symptoms. Never take antibiotics or other medications unless specifically prescribed by your doctor, as this could aggravate the infection or cause side effects.",
  },
  {
    heading: "Seek Medical Attention",
    icon: "🏥",
    subHeading: "Stay in touch with a doctor through phone or video calls. If you have difficulty breathing, persistent pain, a fever above 101°F, or difficulty staying awake, contact a professional immediately.",
  },
  {
    heading: "Stay Calm",
    icon: "🧘",
    subHeading: "Maintaining a stable and calm state of mind is vital during isolation and recovery. Worrying means you suffer twice — most scenarios you overthink about may not even occur. Focus on rest and recovery.",
  },
];

const tuberculosis = [
  {
    heading: "Seek Medical Attention",
    icon: "🏥",
    subHeading: "Medical attention is necessary regardless of severity. Stay in touch with a doctor for diagnosis and recovery progress. If the infection is moderate to severe, contact a doctor immediately.",
  },
  {
    heading: "Manage Fever & Cough",
    icon: "🫁",
    subHeading: "Drink plenty of fluids to loosen secretions. Use warm beverages, steamy baths, and a humidifier to open airways. Get lots of rest and don't overdo daily activities until fully recovered.",
  },
  {
    heading: "High Risk Groups",
    icon: "⚠️",
    subHeading: "People with weakened immune systems, alcoholism, older adults, those living in institutions or overcrowded conditions, and people with diabetes are at higher risk.",
  },
  {
    heading: "Avoid Smoke",
    icon: "🚭",
    subHeading: "Stay away from all smoke to let your lungs heal — this includes smoking, secondhand smoke, and wood smoke.",
  },
  {
    heading: "Stop the Spread",
    icon: "🛡️",
    subHeading: "Cover your mouth with a tissue when coughing or sneezing. Wash hands frequently. Stay home from work, school, and public places. Don't use public transportation during treatment.",
  },
  {
    heading: "Stay Calm",
    icon: "🧘",
    subHeading: "Maintaining a stable and calm state of mind is vital during recovery. Use a fan or open windows to circulate fresh air. Focus on rest and following your treatment plan.",
  },
];

const pneumonia = [
  {
    heading: "Seek Medical Attention",
    icon: "🏥",
    subHeading: "If breathing worsens, seek medical attention immediately. Stay in touch with a doctor for diagnosis and recovery progress reports. Moderate to severe cases require immediate professional care.",
  },
  {
    heading: "Home Management",
    icon: "🏠",
    subHeading: "Drink plenty of water, eat a balanced and nutritious diet, and get plenty of rest. Slowly work back into your usual routine and watch for any signs the infection may be returning.",
  },
  {
    heading: "High Risk Groups",
    icon: "⚠️",
    subHeading: "Infants (0-2 years), adults over 65, people with weakened immune systems, and those with chronic conditions like asthma, diabetes, COPD, heart failure, or kidney disease.",
  },
  {
    heading: "Possible Complications",
    icon: "🔬",
    subHeading: "Worsened chronic conditions, bacteremia (bacteria spreading to bloodstream), impaired breathing requiring ventilation, acute respiratory distress syndrome, and potential organ damage from insufficient oxygen.",
  },
  {
    heading: "Stay Calm",
    icon: "🧘",
    subHeading: "Maintaining a stable and calm state of mind is vital during recovery. Use a fan or open windows to move fresh air around. Focus on following your treatment plan and resting.",
  },
];

const conditionColors = {
  covid: { bg: 'from-red-500 to-rose-600', light: 'bg-red-50', text: 'text-red-600', border: 'border-red-100' },
  tuberculosis: { bg: 'from-amber-500 to-orange-600', light: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
  pneumonia: { bg: 'from-violet-500 to-purple-600', light: 'bg-violet-50', text: 'text-violet-600', border: 'border-violet-100' },
};

const KnowMore = () => {
  const { result } = useParams();
  const data = result === "covid" ? covid : result === "tuberculosis" ? tuberculosis : pneumonia;
  const colors = conditionColors[result] || conditionColors.covid;

  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-20 overflow-hidden mesh-gradient">
        <div className="absolute top-10 left-[20%] w-80 h-80 rounded-full bg-sky-500/10 blur-[100px] animate-float-slow" />
        <div className="section-shell relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-white/70 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
            AI Diagnosis Result
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-black tracking-tight mb-4">
            Condition: <span className="text-gradient capitalize">{result}</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium mb-8">
            Based on WHO guidelines, here are the recommended measures and precautions you should take.
          </p>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <span className="text-white/80 text-sm font-bold">Always consult a medical professional for definitive diagnosis</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-20 bg-slate-50">
        <div className="section-shell">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-sky-500 text-[10px] font-black uppercase tracking-[0.4em]">WHO Recommendations</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4">Measures to Take</h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {data.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-lg shadow-slate-100/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${colors.light} ${colors.border} border flex items-center justify-center text-2xl`}>
                    {item.icon}
                  </div>
                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${colors.text}`}>Step {String(index + 1).padStart(2, '0')}</span>
                    <h3 className="text-slate-900 font-black text-lg">{item.heading}</h3>
                  </div>
                </div>
                <p className="text-slate-500 text-sm font-medium leading-relaxed flex-1">
                  {item.subHeading}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center space-y-6">
            <div className="inline-flex flex-wrap justify-center gap-4">
              <Link
                to="/xray-scanner"
                className="px-8 py-4 rounded-2xl bg-slate-900 text-white font-black text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl inline-flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Scan Another X-Ray
              </Link>
              <Link
                to="/patient/doctors"
                className="px-8 py-4 rounded-2xl bg-white text-slate-900 border border-slate-200 font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm inline-flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Find a Doctor
              </Link>
            </div>
            <p className="text-slate-400 text-xs font-bold">
              This information is for educational purposes only and does not replace professional medical advice.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default KnowMore;
