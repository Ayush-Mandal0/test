import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Iconify from '../../components/common/Iconify';
import generalistImg from '../../assets/specialities-01.png';
const dermoImg = 'https://images.unsplash.com/photo-1576091160550-217359f481bd?auto=format&fit=crop&w=400&q=80';
const orlImg = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80';

// Local AI Symptom Checker - rule-based triage engine
const SYMPTOM_DATABASE = {
  fever: { specialist: 'Generalist', urgency: 'medium', advice: 'Rest, stay hydrated, and take paracetamol. Consult a doctor if fever exceeds 103°F or lasts more than 3 days.' },
  headache: { specialist: 'Generalist', urgency: 'low', advice: 'Rest in a dark room, stay hydrated, avoid screens. If frequent or severe, book an appointment.' },
  cough: { specialist: 'Generalist', urgency: 'medium', advice: 'Stay hydrated, try honey with warm water. If persistent beyond 2 weeks or producing blood, see a doctor immediately.' },
  'chest pain': { specialist: 'Generalist', urgency: 'high', advice: 'Seek immediate medical attention. Chest pain can indicate serious conditions requiring urgent care.' },
  'skin rash': { specialist: 'Dermatologist', urgency: 'low', advice: 'Avoid scratching, keep the area clean. A dermatologist can provide proper diagnosis and treatment.' },
  acne: { specialist: 'Dermatologist', urgency: 'low', advice: 'Keep skin clean, avoid touching your face. A dermatologist can prescribe targeted treatments.' },
  itching: { specialist: 'Dermatologist', urgency: 'low', advice: 'Moisturize regularly, avoid hot showers. If persistent, consult a dermatologist.' },
  'hair loss': { specialist: 'Dermatologist', urgency: 'low', advice: 'Can be caused by stress, nutrition, or hormonal changes. A dermatologist can identify the root cause.' },
  'ear pain': { specialist: 'Otolaryngologist', urgency: 'medium', advice: 'Avoid inserting objects in the ear. An ENT specialist can diagnose and treat ear infections.' },
  'sore throat': { specialist: 'Otolaryngologist', urgency: 'medium', advice: 'Gargle with warm salt water, stay hydrated. If it persists beyond a week, see an ENT specialist.' },
  'nasal congestion': { specialist: 'Otolaryngologist', urgency: 'low', advice: 'Use steam inhalation and saline sprays. If chronic, an ENT specialist can help.' },
  'difficulty breathing': { specialist: 'Generalist', urgency: 'high', advice: 'Seek immediate medical attention. Breathing difficulties require urgent professional evaluation.' },
  fatigue: { specialist: 'Generalist', urgency: 'low', advice: 'Ensure adequate sleep, balanced diet, and regular exercise. If persistent, blood tests may be needed.' },
  nausea: { specialist: 'Generalist', urgency: 'medium', advice: 'Eat light meals, stay hydrated with small sips. If accompanied by severe pain, seek medical help.' },
  dizziness: { specialist: 'Otolaryngologist', urgency: 'medium', advice: 'Sit or lie down immediately. Can be related to inner ear issues — an ENT specialist can help.' },
  'joint pain': { specialist: 'Generalist', urgency: 'low', advice: 'Rest the affected joint, apply ice. If persistent or swollen, consult a doctor for evaluation.' },
  insomnia: { specialist: 'Generalist', urgency: 'low', advice: 'Maintain consistent sleep schedule, limit caffeine, avoid screens before bed. Consult if persistent.' },
  anxiety: { specialist: 'Generalist', urgency: 'medium', advice: 'Practice deep breathing, limit caffeine, maintain routine. Consider speaking with a mental health professional.' },
  'stomach pain': { specialist: 'Generalist', urgency: 'medium', advice: 'Eat light meals, stay hydrated, avoid spicy food. If severe or persistent, consult a doctor.' },
};

function getSymptomAnalysis(input) {
  const msg = input.toLowerCase().trim();
  const matches = [];

  for (const [symptom, data] of Object.entries(SYMPTOM_DATABASE)) {
    if (msg.includes(symptom)) {
      matches.push({ symptom, ...data });
    }
  }

  if (matches.length === 0) {
    // Try partial matching
    const words = msg.split(/\s+/);
    for (const [symptom, data] of Object.entries(SYMPTOM_DATABASE)) {
      const symptomWords = symptom.split(/\s+/);
      if (symptomWords.some(sw => words.some(w => w.includes(sw) || sw.includes(w)))) {
        matches.push({ symptom, ...data });
      }
    }
  }

  return matches;
}

function SymptomChecker() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hello! I'm your AI Symptom Checker. Describe your symptoms and I'll recommend the right specialist for you.\n\nYou can mention symptoms like: fever, headache, cough, skin rash, ear pain, sore throat, chest pain, fatigue, etc." }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      const analysis = getSymptomAnalysis(userMsg);

      if (analysis.length > 0) {
        const highUrgency = analysis.find(a => a.urgency === 'high');
        let response = '';

        if (highUrgency) {
          response += `⚠️ **URGENT**: ${highUrgency.advice}\n\n`;
        }

        response += `Based on your symptoms, here's my analysis:\n\n`;
        analysis.forEach(match => {
          const urgencyIcon = match.urgency === 'high' ? '🔴' : match.urgency === 'medium' ? '🟡' : '🟢';
          response += `${urgencyIcon} **${match.symptom.charAt(0).toUpperCase() + match.symptom.slice(1)}**\n`;
          response += `• Recommended: ${match.specialist}\n`;
          response += `• ${match.advice}\n\n`;
        });

        const specialists = [...new Set(analysis.map(a => a.specialist))];
        response += `\n💡 I recommend consulting a **${specialists.join(' or ')}**. Would you like me to help you find one?`;

        setMessages(prev => [...prev, { from: 'bot', text: response }]);
      } else if (userMsg.toLowerCase().includes('yes') || userMsg.toLowerCase().includes('find') || userMsg.toLowerCase().includes('doctor')) {
        setMessages(prev => [...prev, { from: 'bot', text: "Taking you to our doctors directory where you can book an appointment..." }]);
        setTimeout(() => navigate('/patient/doctors'), 1000);
      } else {
        setMessages(prev => [...prev, { from: 'bot', text: "I couldn't identify specific symptoms from your description. Could you try describing them differently?\n\nExamples:\n• \"I have a fever and cough\"\n• \"My skin has a rash\"\n• \"I'm experiencing ear pain and dizziness\"\n• \"I have difficulty breathing\"" }]);
      }
    }, 600);
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-slate-900 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center">
            <Iconify icon="solar:stethoscope-bold-duotone" className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-white font-bold">AI Symptom Checker</p>
            <p className="text-slate-400 text-[10px] font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Powered by NearestDoctor AI Engine
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-[400px] overflow-y-auto p-6 space-y-4 bg-slate-50/50">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
              msg.from === 'user'
                ? 'bg-sky-500 text-white rounded-br-md font-medium'
                : 'bg-white text-slate-700 border border-slate-100 shadow-sm rounded-bl-md'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-slate-100 bg-white">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your symptoms..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all font-medium"
          />
          <button
            type="submit"
            className="w-11 h-11 rounded-xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center transition-colors flex-shrink-0 shadow-lg shadow-sky-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}


function Symptoms() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Standardized Header */}
      <div className="flex flex-row items-center justify-between gap-6 pb-2">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Symptom <span className="text-sky-500">Detection</span>
          </h1>
          <p className="text-slate-500 font-medium mt-1">Get instant guidance and specialist recommendations.</p>
        </div>
        <div className="hidden sm:flex items-center gap-3 px-6 py-3 rounded-[2rem] bg-white border border-slate-100 shadow-sm whitespace-nowrap">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">AI Active</span>
        </div>
      </div>

      {/* Content Card */}
      <div className="bg-white rounded-[2.5rem] border border-slate-50 shadow-xl shadow-slate-100/50 p-10 overflow-hidden relative">
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 text-sky-500 font-black text-[10px] uppercase tracking-widest border border-sky-100">
            <Iconify icon="eva:activity-fill" className="w-4 h-4" />
            Professional Guidance
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Discover Our Most <br />
            <span className="text-sky-500">Visited Specialists</span>
          </h2>
          <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-2xl mx-auto">
            To help find a suitable doctor for you, please consult our smart assistant below and provide us with your current symptoms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
          {[
            { title: 'Generalist', img: generalistImg, desc: 'An internist, family physician, or pediatrician who performs general medicine; one who treats most diseases that do not require surgery.' },
            { title: 'Dermatologist', img: dermoImg, desc: 'A specialist who focuses on conditions involving the skin, hair, and nails, providing expert diagnosis for various cutaneous issues.' },
            { title: 'Otolaryngologist', img: orlImg, desc: 'A specialist treating conditions that affect the ears, nose, and throat (ENT), ensuring comprehensive care for upper respiratory health.' },
          ].map((spec) => (
            <div key={spec.title} className="group flex flex-col bg-slate-50/50 rounded-[2rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-sky-100/50 transition-all duration-500">
              <div className="h-48 overflow-hidden">
                <img 
                  src={spec.img} 
                  alt={spec.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-black text-slate-900">{spec.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{spec.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* AI Symptom Checker replaces broken Dialogflow widget */}
        <SymptomChecker />
      </div>
    </div>
  );
}

export default Symptoms;
