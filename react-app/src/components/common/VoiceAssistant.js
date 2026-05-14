import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ASSISTANT_RESPONSES = {
  greetings: [
    "Hello! I'm your NearestDoctor assistant. How can I help you today?",
    "Hi there! Need help navigating the app or have a health question?",
  ],
  help: "Here's what I can help you with:\n• Navigate pages (home, login, register, pricing, blog, shop)\n• Book appointments\n• Find doctors\n• Check symptoms\n• Manage medical records\n• Upload X-rays for AI analysis\n\nJust type what you need!",
  navigation: {
    home: { path: '/', response: "Taking you to the home page." },
    login: { path: '/login', response: "Opening the login page." },
    register: { path: '/role', response: "Let's get you registered!" },
    signup: { path: '/role', response: "Let's get you registered!" },
    pricing: { path: '/price', response: "Here are our pricing plans." },
    price: { path: '/price', response: "Here are our pricing plans." },
    blog: { path: '/blog', response: "Opening the health blog." },
    shop: { path: '/shop', response: "Opening the medical shop." },
    contact: { path: '/contact', response: "Opening the contact page." },
    team: { path: '/team', response: "Meet the team behind NearestDoctor." },
    about: { path: '/team', response: "Here's more about us." },
    appointments: { path: '/patient/appointments', response: "Opening your appointments." },
    doctors: { path: '/patient/doctors', response: "Let's find you a doctor." },
    symptoms: { path: '/patient/symptoms', response: "Opening the symptom checker." },
    records: { path: '/patient/records', response: "Opening your medical records." },
    profile: { path: '/patient/profile', response: "Opening your profile." },
    settings: { path: '/patient/settings', response: "Opening settings." },
    upload: { path: '/xray-scanner', response: "Opening the X-ray scanner." },
    xray: { path: '/xray-scanner', response: "Opening the X-ray scanner." },
    scanner: { path: '/xray-scanner', response: "Opening the X-ray scanner." },
    dashboard: { path: '/patient/app', response: "Opening your dashboard." },
  },
  health: {
    fever: "For fever: Rest, stay hydrated, and take paracetamol if needed. If it persists beyond 3 days or exceeds 103°F, consult a doctor immediately.",
    headache: "For headaches: Try resting in a dark room, stay hydrated, and avoid screens. If headaches are frequent or severe, please book an appointment with a doctor.",
    cold: "For common cold: Rest, drink warm fluids, and use steam inhalation. Most colds resolve in 7-10 days. See a doctor if symptoms worsen.",
    cough: "For cough: Stay hydrated, try honey with warm water, and avoid irritants. If cough persists beyond 2 weeks or produces blood, see a doctor.",
    stomach: "For stomach issues: Eat light meals, stay hydrated, and avoid spicy food. If pain is severe or persistent, consult a doctor.",
    anxiety: "For anxiety: Try deep breathing exercises, limit caffeine, and maintain a routine. If it's affecting daily life, consider speaking with a mental health professional.",
    sleep: "For sleep issues: Maintain a consistent schedule, avoid screens before bed, and limit caffeine. If insomnia persists, consult a doctor.",
    chest: "For chest pain: Please seek immediate medical attention. Chest pain can indicate serious conditions. Call emergency services if severe.",
    breathing: "For breathing difficulty: Sit upright, try to stay calm, and seek medical help immediately if it worsens.",
    skin: "For skin issues: Keep the area clean and moisturized. A dermatologist can provide proper diagnosis. Would you like me to help find one?",
  },
  fallback: "I'm not sure about that. You can ask me to:\n• Navigate to any page\n• Get basic health tips\n• Help with appointments\n• Analyze X-rays\n• Type 'help' for all commands",
};

function getResponse(input, navigate) {
  const msg = input.toLowerCase().trim();

  if (['hi', 'hello', 'hey', 'hola', 'good morning', 'good evening', 'help me'].some(g => msg.includes(g))) {
    return ASSISTANT_RESPONSES.greetings[Math.floor(Math.random() * ASSISTANT_RESPONSES.greetings.length)];
  }

  if (msg === 'help' || msg === '?' || msg.includes('what can you do')) {
    return ASSISTANT_RESPONSES.help;
  }

  for (const [key, val] of Object.entries(ASSISTANT_RESPONSES.navigation)) {
    if (msg.includes(key) && (msg.includes('go') || msg.includes('open') || msg.includes('show') || msg.includes('take') || msg.includes('navigate') || msg === key)) {
      setTimeout(() => navigate(val.path), 800);
      return val.response;
    }
  }

  for (const [key, val] of Object.entries(ASSISTANT_RESPONSES.health)) {
    if (msg.includes(key)) {
      return val;
    }
  }

  if (msg.includes('appointment') || msg.includes('book')) {
    setTimeout(() => navigate('/patient/appointments'), 800);
    return "Opening your appointments page. You can book a new appointment from there.";
  }

  if (msg.includes('doctor') || msg.includes('find doctor')) {
    setTimeout(() => navigate('/patient/doctors'), 800);
    return "Let me help you find a doctor. Opening the doctors list.";
  }

  if (msg.includes('thank') || msg.includes('thanks')) {
    return "You're welcome! Let me know if there's anything else I can help with.";
  }

  if (msg.includes('bye') || msg.includes('goodbye')) {
    return "Goodbye! Take care of your health. I'm here whenever you need me.";
  }

  return ASSISTANT_RESPONSES.fallback;
}

const VoiceAssistant = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi! I'm your NearestDoctor AI assistant. Ask me anything about health, navigation, or type 'help' to see what I can do." }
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
      const response = getResponse(userMsg, navigate);
      setMessages(prev => [...prev, { from: 'bot', text: response }]);
    }, 400);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999]">
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[360px] h-[500px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in">
          <div className="bg-slate-900 px-6 py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm">NearestDoctor AI</p>
                <p className="text-slate-400 text-[10px] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                  msg.from === 'user'
                    ? 'bg-sky-500 text-white rounded-br-md'
                    : 'bg-white text-slate-700 border border-slate-100 shadow-sm rounded-bl-md'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 border-t border-slate-100 bg-white flex-shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-all"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center transition-colors flex-shrink-0"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isOpen ? 'bg-slate-900 rotate-0' : 'bg-sky-500 hover:bg-sky-600'
        }`}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default VoiceAssistant;
