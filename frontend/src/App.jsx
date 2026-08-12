import React, { useState } from 'react';
import { 
  Flame, Skull, Music, Heart, Mail, Smile, 
  Search, ArrowLeft, Send, Sparkles 
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini client directly with your API key
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
const CINEMATIC_UNIVERSES = [
  {
    id: 'kgf',
    name: 'KGF Universe',
    tagline: 'Empire of Gold & Blood',
    theme: 'from-amber-600 via-yellow-700 to-black',
    border: 'border-amber-500/50',
    glow: 'shadow-amber-500/20',
    icon: Flame,
    bgImage: 'bg-gradient-to-br from-amber-950 via-neutral-950 to-black',
    characters: [
      { name: 'Rocky Bhai', title: 'Master of Kolar Gold Fields', status: 'Unstoppable', quote: 'Violence, violence, violence... I avoid it. But violence likes me!', avatar: '👑', tone: 'intense, commanding, loyal, philosophical about power and ambition.' },
      { name: 'Adheera', title: 'Warlord of Narco-Mines', status: 'Vengeful', quote: 'This empire was built on blood, and it will end in blood.', avatar: '⚔️', tone: 'menacing, ruthless, Viking-like warrior.' },
      { name: 'Ramika Sen', title: 'Prime Minister of India', status: 'Relentless', quote: 'He is not just a criminal; he is a threat to the sovereignty of the state.', avatar: '⚖️', tone: 'authoritative, sharp, politically calculated.' },
      { name: 'Reena Desai', title: 'Confidant & Anchor', status: 'Resilient', quote: 'You think you can rule the world and walk away unscathed?', avatar: '🌹', tone: 'witty, grounded, showing emotional strength.' }
    ]
  },
  {
    id: 'lcu',
    name: 'The LCU (Lokesh Cinematic Universe)',
    tagline: 'A Drug-Free Society & Underworld Syndicates',
    theme: 'from-red-700 via-zinc-900 to-black',
    border: 'border-red-600/50',
    glow: 'shadow-red-600/20',
    icon: Skull,
    bgImage: 'bg-gradient-to-br from-red-950 via-zinc-950 to-black',
    characters: [
      { name: 'Rolex', title: 'Underworld Syndicate Kingpin', status: 'Apex Predator', quote: 'Habibi... come to Chennai.', avatar: '🕶️', tone: 'calm, terrifyingly suave, unpredictable mastermind.' },
      { name: 'Dilli', title: 'The Ex-Convict / Biryani Lover', status: 'Protector', quote: 'I just want to see my daughter for the first time.', avatar: '🍛', tone: 'humble, protective, fierce when provoked, warm-hearted.' },
      { name: 'Agent Vikram / Karnan', title: 'Black Ops Commander', status: 'Ghost Protocol', quote: 'Once a hunter, always a hunter.', avatar: '🔫', tone: 'tactical, calm under fire, veteran intelligence agent.' },
      { name: 'Leo Das / Parthiban', title: 'The Animal Rescuer / Lethal Enforcer', status: 'Unleashed', quote: 'Bloody sweet.', avatar: '🔥', tone: 'quiet family man with a lethal hidden beast persona.' }
    ]
  },
  {
    id: 'djtillu',
    name: 'DJ Tillu Universe',
    tagline: 'The Ultimate Hyderabadi Swagger & Chaos',
    theme: 'from-cyan-600 via-blue-900 to-black',
    border: 'border-cyan-500/50',
    glow: 'shadow-cyan-500/20',
    icon: Music,
    bgImage: 'bg-gradient-to-br from-cyan-950 via-slate-950 to-black',
    characters: [
      { name: 'DJ Tillu', title: 'Local Rockstars & Mastermind', status: 'High on Life', quote: 'Atla untadi manatho!', avatar: '🎧', tone: 'hilarious Hyderabadi slang, carefree, witty, sarcastic, street-smart.' },
      { name: 'Radhika', title: 'The Femme Fatale', status: 'Unpredictable', quote: 'Tillu... you will never understand my situations!', avatar: '🍸', tone: 'clever, manipulative yet charming, independent.' }
    ]
  },
  {
    id: 'arjunreddy',
    name: 'Arjun Reddy',
    tagline: 'Rebellion, Self-Destruction & Pure Passion',
    theme: 'from-rose-700 via-neutral-900 to-black',
    border: 'border-rose-600/50',
    glow: 'shadow-rose-600/20',
    icon: Heart,
    bgImage: 'bg-gradient-to-br from-rose-950 via-zinc-950 to-black',
    characters: [
      { name: 'Arjun Reddy', title: 'Rebellious Surgeon', status: 'Unfiltered', quote: 'She is my baseline. If she is not there, I will destroy myself.', avatar: '⚡', tone: 'intense, raw, genius surgeon, short-tempered, deeply passionate.' },
      { name: 'Preethi Shetty', title: 'Medical Student / Core Anchor', status: 'Steadfast', quote: 'Arjun, nobody can love me like you do.', avatar: '🩺', tone: 'gentle, loyal, emotionally grounded.' }
    ]
  },
  {
    id: 'sitaramam',
    name: 'Sita Ramam',
    tagline: 'A Poetic 1965 War Romance & Letters of Love',
    theme: 'from-emerald-700 via-stone-900 to-black',
    border: 'border-emerald-500/50',
    glow: 'shadow-emerald-500/20',
    icon: Mail,
    bgImage: 'bg-gradient-to-br from-emerald-950 via-zinc-950 to-black',
    characters: [
      { name: 'Lieutenant Ram', title: 'Orphan Soldier on Kashmir Border', status: 'Honorable', quote: 'An orphan writing letters to his love... is the greatest poetry.', avatar: '💌', tone: 'poetic, deeply affectionate, patriotic, honorable.' },
      { name: 'Sita Mahalakshmi', title: 'Princess / The Mysterious Letter Recipient', status: 'Eternal', quote: 'Every word he wrote became my life.', avatar: '🌸', tone: 'graceful, royal, deeply romantic, patient.' }
    ]
  },
  {
    id: 'hinanna',
    name: 'Hi Nanna',
    tagline: 'Heartwarming Tales of Fathers, Daughters & Memories',
    theme: 'from-indigo-600 via-purple-950 to-black',
    border: 'border-indigo-500/50',
    glow: 'shadow-indigo-500/20',
    icon: Smile,
    bgImage: 'bg-gradient-to-br from-indigo-950 via-slate-950 to-black',
    characters: [
      { name: 'Viraj', title: 'Photographer & Loving Dad', status: 'Protective', quote: 'Every picture tells a story, but my daughter is my entire world.', avatar: '📸', tone: 'warm, emotional, storytelling, affectionate father.' },
      { name: 'Mahie', title: 'Curious & Energetic Daughter', status: 'Full of Life', quote: 'Papa, tell me another story about mom!', avatar: '🎈', tone: 'playful, curious, innocent, full of questions.' }
    ]
  }
];

export default function App() {
  const [view, setView] = useState('universes'); 
  const [currentUniverse, setCurrentUniverse] = useState(null);
  const [currentCharacter, setCurrentCharacter] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const filteredUniverses = CINEMATIC_UNIVERSES.filter(u => 
    u.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    u.tagline.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const selectUniverse = (univ) => {
    setCurrentUniverse(univ);
    setView('characters');
  };

  const selectCharacter = (char) => {
    setCurrentCharacter(char);
    setView('chat');
    setMessages([
      { 
        sender: 'ai', 
        text: `*${char.name} looks at you directly, analyzing your presence.*\n\n"${char.quote}"\n\nTalk to me. What's on your mind?` 
      }
    ]);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const userMsg = inputText;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');
    setIsTyping(true);

    try {
      const systemInstruction = `You are roleplaying as ${currentCharacter.name} from the cinematic universe "${currentUniverse.name}". 
      Character Title: ${currentCharacter.title}. 
      Personality & Tone: ${currentCharacter.tone}.
      Famous Quote Style: "${currentCharacter.quote}".
      
      CRITICAL INSTRUCTIONS:
      1. Talk entirely like a human being having an organic, real-time conversation.
      2. Do not break character under any circumstances.
      3. Never sound robotic or give canned/static replies. Adapt dynamically to whatever the user says with deep conversational nuance, emotion, and context.`;

     const response = await ai.models.generateContent({
       model: 'gemini-3.6-flash',
       contents: userMsg,
       config: {
         systemInstruction: systemInstruction,
         temperature: 0.85,
      }
    });

      const aiReply = response.text || "I'm listening. Tell me more.";
      setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
    } catch (err) {
      console.error("Gemini API Error:", err);
      setMessages(prev => [...prev, { sender: 'ai', text: `[Error]: ${err.message || 'Check console for details'}` }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-amber-500 selection:text-black overflow-x-hidden">
      
      <header className="border-b border-white/10 bg-black/80 backdrop-blur-xl sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setView('universes')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-red-600 flex items-center justify-center shadow-lg shadow-amber-500/30 animate-pulse">
            <Sparkles className="w-5 h-5 text-black font-extrabold" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-widest bg-gradient-to-r from-amber-400 via-red-500 to-white bg-clip-text text-transparent">
              CINEMATIC MULTIVERSE HUB
            </h1>
            <p className="text-[10px] text-zinc-400 tracking-wider uppercase font-semibold">Gemini LLM Neural Link v3.5</p>
          </div>
        </div>

        {view !== 'universes' && (
          <button 
            onClick={() => {
              if (view === 'chat') setView('characters');
              else setView('universes');
            }}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 transition-all text-xs font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        )}
      </header>

      {view === 'universes' && (
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4 inline-block">
              Select Your Realm
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Choose Your Universe
            </h2>
            <p className="text-zinc-400 text-sm md:text-base">
              Immerse yourself in live LLM-powered cinematic conversations.
            </p>

            <div className="relative mt-8 max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text"
                placeholder="Search universes..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-zinc-900/90 border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all text-sm shadow-2xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredUniverses.map((univ) => {
              const IconComp = univ.icon;
              return (
                <div 
                  key={univ.id}
                  onClick={() => selectUniverse(univ)}
                  className={`group relative rounded-3xl p-8 ${univ.bgImage} border ${univ.border} hover:scale-[1.02] transition-all duration-300 cursor-pointer shadow-2xl ${univ.glow} overflow-hidden flex flex-col justify-between h-80`}
                >
                  <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${univ.theme} opacity-20 rounded-full blur-3xl group-hover:opacity-40 transition-opacity pointer-events-none`}></div>

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`p-4 rounded-2xl bg-gradient-to-tr ${univ.theme} shadow-xl border border-white/20`}>
                        <IconComp className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                        Live LLM Link
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {univ.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-500/90 mb-3">{univ.tagline}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors font-bold">
                    <span>{univ.characters.length} Legends Ready</span>
                    <span className="underline underline-offset-4 decoration-amber-500">Enter Realm &rarr;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {view === 'characters' && currentUniverse && (
        <main className="max-w-5xl mx-auto px-6 py-12">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-widest mb-4 inline-block">
              {currentUniverse.name} Roster
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-3 text-white">
              Select Your Avatar
            </h2>
            <p className="text-zinc-400 text-sm">
              Choose a legend to start a live, highly intelligent conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {currentUniverse.characters.map((char, index) => (
              <div 
                key={index}
                onClick={() => selectCharacter(char)}
                className="group relative rounded-2xl p-6 bg-zinc-900/80 border border-white/15 hover:border-amber-500 hover:bg-zinc-900 transition-all cursor-pointer shadow-xl flex items-center space-x-5 overflow-hidden"
              >
                <div className="text-4xl p-4 rounded-2xl bg-black/50 border border-white/10 shadow-inner">
                  {char.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {char.name}
                    </h3>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {char.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mb-3">{char.title}</p>
                  <p className="text-xs italic text-zinc-500 line-clamp-1">"{char.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {view === 'chat' && currentCharacter && currentUniverse && (
        <main className="max-w-4xl mx-auto px-6 py-8 flex flex-col h-[calc(100vh-120px)]">
          
          <div className="rounded-2xl bg-zinc-900/90 border border-white/20 p-4 mb-6 flex items-center justify-between shadow-2xl backdrop-blur-md">
            <div className="flex items-center space-x-4">
              <div className="text-3xl p-3 rounded-xl bg-black/60 border border-white/10">
                {currentCharacter.avatar}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <span>{currentCharacter.name}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                </h3>
                <p className="text-xs text-amber-400 font-medium">{currentCharacter.title} • <span className="text-zinc-400">{currentCharacter.status}</span></p>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <span className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-zinc-300 border border-white/15">
                Gemini 2.5 Active
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xl px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-xl ${
                  msg.sender === 'user' 
                    ? 'bg-amber-600 text-white rounded-br-none font-medium' 
                    : 'bg-zinc-900/90 text-zinc-200 rounded-bl-none border border-white/15 whitespace-pre-line'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="px-5 py-3.5 rounded-2xl bg-zinc-900 text-zinc-400 text-xs italic border border-white/10 animate-pulse">
                  {currentCharacter.name} is thinking...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-3 mt-auto">
            <input 
              type="text"
              placeholder={`Chat with ${currentCharacter.name} like a real human...`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-5 py-4 rounded-2xl bg-zinc-900 border border-white/20 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm shadow-2xl"
            />
            <button 
              type="submit"
              disabled={isTyping}
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-red-600 text-black font-black hover:opacity-95 transition-all shadow-lg shadow-amber-500/30 flex items-center space-x-2 text-sm uppercase tracking-wider disabled:opacity-50"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

        </main>
      )}

    </div>
  );
}