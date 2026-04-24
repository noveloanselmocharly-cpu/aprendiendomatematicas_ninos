import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  Trash2, 
  Plus, 
  Minus, 
  X, 
  Divide, 
  ShoppingBag, 
  Settings, 
  Camera, 
  CheckCircle2, 
  RotateCcw,
  Trophy,
  User,
  LogOut,
  Gift,
  ArrowRight,
  Edit2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { UserProfile, Prize, Operation } from './types';

// Components
const CharacterSVG = ({ gender, customization, photo }: { gender: 'boy' | 'girl', customization: any, photo?: string }) => {
  const hairStyle = customization.hair || (gender === 'girl' ? 'long' : 'short');
  const hairColor = customization.hairColor;

  return (
    <div className="relative w-48 h-48 mx-auto group">
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
        {/* Body */}
        <circle cx="100" cy="160" r="35" fill={customization.clothesColor} />
        <rect x="75" y="160" width="50" height="40" rx="10" fill={customization.clothesColor} />
        
        {/* Head */}
        <circle cx="100" cy="100" r="45" fill="#FFDBAC" />
        
        {/* If Photo is available, overlay it */}
        {photo ? (
          <>
            <defs>
              <clipPath id="circleView">
                <circle cx="100" cy="100" r="40" />
              </clipPath>
            </defs>
            <image 
              href={photo} 
              x="60" y="60" width="80" height="80" 
              clipPath="url(#circleView)"
              preserveAspectRatio="xMidYMid slice"
            />
          </>
        ) : (
          <>
            {/* Eyes */}
            <circle cx="85" cy="95" r="5" fill="black" />
            <circle cx="115" cy="95" r="5" fill="black" />
            {/* Smile */}
            <path d="M 85 115 Q 100 130 115 115" stroke="black" strokeWidth="2" fill="none" />
          </>
        )}
        
        {/* Hair Styles */}
        {gender === 'girl' ? (
          <>
            {hairStyle === 'long' && <path d="M 55 100 Q 55 40 100 40 Q 145 40 145 100 L 145 140 L 55 140 Z" fill={hairColor} />}
            {hairStyle === 'bob' && <path d="M 50 100 Q 50 35 100 35 Q 150 35 150 100 L 150 115 L 50 115 Z" fill={hairColor} />}
            {hairStyle === 'pigtails' && (
              <>
                <path d="M 55 100 Q 55 40 100 40 Q 145 40 145 100" fill={hairColor} />
                <circle cx="50" cy="100" r="15" fill={hairColor} />
                <circle cx="150" cy="100" r="15" fill={hairColor} />
              </>
            )}
          </>
        ) : (
          <>
            {hairStyle === 'short' && <path d="M 60 70 Q 100 30 140 70" fill={hairColor} stroke={hairColor} strokeWidth="8" />}
            {hairStyle === 'spiky' && (
               <path d="M 60 80 L 70 40 L 85 70 L 100 30 L 115 70 L 130 40 L 140 80" fill={hairColor} />
            )}
            {hairStyle === 'bowl' && <path d="M 55 100 Q 55 45 100 45 Q 145 45 145 100" fill={hairColor} />}
          </>
        )}
      </svg>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<'welcome' | 'avatar' | 'name' | 'camera' | 'menu' | 'game' | 'shop' | 'parent' | 'avatar_edit'>('welcome');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selectedOperation, setSelectedOperation] = useState<Operation>('sum');
  const [prizes, setPrizes] = useState<Prize[]>([
    { id: '1', name: 'Helado Gigante 🍦', price: 50, delivered: false },
    { id: '2', name: '1 Hora de Videojuegos 🎮', price: 100, delivered: false },
    { id: '3', name: 'Ir al Parque 🎠', price: 30, delivered: false },
  ]);
  const [stars, setStars] = useState(0);
  const [currentPhoto, setCurrentPhoto] = useState<string | undefined>();
  
  // Levels
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  useEffect(() => {
    const saved = localStorage.getItem('mathstars_user');
    if (saved) {
      const u = JSON.parse(saved);
      setUser(u);
      setStars(u.stars || 0);
      setScreen('menu');
    }
  }, []);

  const saveUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem('mathstars_user', JSON.stringify(updatedUser));
  };

  useEffect(() => {
    if (user) {
      const updated = { ...user, stars };
      localStorage.setItem('mathstars_user', JSON.stringify(updated));
    }
  }, [stars]);

  const handleFinishProfile = () => {
    if (user && user.name) {
      saveUser(user);
      setScreen('menu');
    }
  };

  // --- Screens ---

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-sky-50">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }}
          className="text-center"
        >
          <div className="w-40 h-40 bg-gradient-to-br from-brand-pink to-brand-blue rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl transform -rotate-6 border-8 border-white">
            <Star className="w-20 h-20 text-white fill-current" />
          </div>
          <h1 className="text-7xl font-black text-brand-dark mb-4 tracking-tighter">
            MATH<span className="text-brand-pink">STARS</span>
          </h1>
          <p className="text-2xl text-brand-blue font-black uppercase tracking-widest mb-12">¡Aprendiz Galáctico!</p>
          <button 
            onClick={() => setScreen('avatar')}
            className="chunky-button bg-brand-pink text-white border-pink-700 text-3xl px-16 py-6"
          >
            ¡EMPEZAR!
          </button>
        </motion.div>
      </div>
    );
  }

  if (screen === 'avatar') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-sky-50 overflow-y-auto">
        <h2 className="text-3xl md:text-5xl font-black text-brand-dark mb-8 md:mb-16 tracking-tight text-center">¿ERES NIÑA O NIÑO?</h2>
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 w-full max-w-2xl px-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setUser({
                name: '',
                gender: 'girl',
                avatar: { hair: 'long', hairColor: '#4A2B1D', clothes: 'dress', clothesColor: '#ec4899' },
                stars: 0,
                inventory: [],
                stats: { totalQuestions: 0, correctAnswers: 0, levelReached: 1 },
                cycleProgress: []
              });
              setScreen('name');
            }}
            className="chunky-card flex-1 hover:border-brand-pink transition-colors cursor-pointer group py-6 md:py-10"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 bg-pink-100 rounded-full flex items-center justify-center border-4 border-pink-200 mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform">
               <span className="text-6xl md:text-8xl">👧</span>
            </div>
            <span className="text-2xl md:text-3xl font-black text-brand-pink">NIÑA</span>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setUser({
                name: '',
                gender: 'boy',
                avatar: { hair: 'short', hairColor: '#222', clothes: 'shirt', clothesColor: '#3b82f6' },
                stars: 0,
                inventory: [],
                stats: { totalQuestions: 0, correctAnswers: 0, levelReached: 1 },
                cycleProgress: []
              } as any);
              setScreen('name');
            }}
            className="chunky-card flex-1 hover:border-brand-blue transition-colors cursor-pointer group py-6 md:py-10"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 bg-blue-100 rounded-full flex items-center justify-center border-4 border-blue-200 mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform">
               <span className="text-6xl md:text-8xl">👦</span>
            </div>
            <span className="text-2xl md:text-3xl font-black text-brand-blue">NIÑO</span>
          </motion.button>
        </div>
      </div>
    );
  }

  if (screen === 'name') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-sky-50">
        <div className="chunky-card w-full max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-8 md:mb-10">¿CÓMO TE LLAMAS?</h2>
          <input 
            type="text" 
            value={user?.name || ''} 
            onChange={(e) => setUser(prev => ({ ...prev!, name: e.target.value }))}
            className="w-full bg-sky-50 border-4 md:border-8 border-white rounded-[1.5rem] md:rounded-[2rem] px-4 md:px-8 py-4 md:py-6 text-2xl md:text-4xl font-black focus:outline-none ring-4 md:ring-8 ring-brand-blue/10 text-center mb-8 md:mb-10 shadow-inner"
            placeholder="Escribe aquí..."
          />
          <div className="flex flex-col gap-4">
            <button 
              onClick={handleFinishProfile}
              disabled={!user?.name}
              className="chunky-button bg-brand-green text-white border-green-700 text-xl md:text-2xl py-4 md:py-6 disabled:opacity-30 disabled:grayscale"
            >
              ¡LISTO! A JUGAR 🚀
            </button>
            <button 
              onClick={() => setScreen('camera')}
              className="bg-white text-brand-blue font-bold py-3 md:py-4 rounded-2xl md:rounded-3xl flex items-center justify-center gap-2 hover:bg-brand-blue/5 transition-colors"
            >
              <Camera size={20} /> O USAR MI FOTO REAL
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'camera') {
     return (
       <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-6">
         <h2 className="text-3xl font-bold">¡Pon tu cara!</h2>
         <div className="bg-slate-800 w-80 h-96 rounded-3xl overflow-hidden relative border-4 border-white shadow-2xl">
            {/* Simple Camera Placeholder */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 p-4 text-center">
              <Camera size={64} className="mb-4" />
              <p>Aquí se activará la cámara del dispositivo</p>
            </div>
            <input 
              type="file" 
              accept="image/*" 
              capture="user"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const url = URL.createObjectURL(file);
                  setCurrentPhoto(url);
                }
              }}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            {currentPhoto && (
              <img src={currentPhoto} className="w-full h-full object-cover" />
            )}
         </div>
         <div className="flex gap-4">
            <button 
              onClick={() => setScreen('name')}
              className="btn-bounce bg-brand-pink text-white px-8 py-3 rounded-xl font-bold"
            >
              Confirmar
            </button>
            <button 
              onClick={() => { setCurrentPhoto(undefined); setScreen('name'); }}
              className="btn-bounce bg-slate-200 px-8 py-3 rounded-xl font-bold"
            >
              Saltar
            </button>
         </div>
       </div>
     );
  }

  if (screen === 'avatar_edit' && user) {
    return (
      <AvatarCustomizer 
        user={user} 
        onSave={(u) => {
          saveUser(u);
          setScreen('menu');
        }} 
        onBack={() => setScreen('menu')} 
      />
    );
  }

  if (screen === 'menu') {
    return (
      <div className="min-h-screen bg-sky-50 flex flex-col p-4 md:p-8 max-w-[1240px] mx-auto overflow-x-hidden">
        <header className="flex justify-between items-center mb-6 md:mb-10 shrink-0">
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="w-10 h-10 md:w-16 md:h-16 bg-gradient-to-br from-brand-pink to-brand-blue rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6 border-2 md:border-4 border-white">
              <Star className="text-white fill-current w-6 h-6 md:w-9 md:h-9" />
            </div>
            <h1 className="text-2xl md:text-5xl font-black tracking-tight text-brand-dark">
              MATH<span className="text-brand-pink">STARS</span>
            </h1>
          </div>
          
          <div className="flex items-center space-x-3 md:space-x-6">
            <div className="stat-pill border-brand-yellow/30 bg-white/50 backdrop-blur-sm px-3 md:px-5 py-1 md:py-2">
              <span className="text-xl md:text-3xl">⭐</span>
              <span className="text-2xl md:text-4xl font-black text-brand-dark">{stars}</span>
            </div>
            <button 
              onClick={() => setScreen('parent')}
              className="bg-white rounded-full p-2 md:p-3 border-2 md:border-4 border-brand-blue shadow-md text-brand-blue hover:bg-brand-blue hover:text-white transition-all transform hover:rotate-90 active:scale-90"
            >
              <Settings className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row flex-1 gap-6 md:gap-8 overflow-hidden min-h-0">
          {/* Left Sidebar: Profile */}
          <div className="w-full lg:w-1/3 flex flex-col min-h-0 lg:max-h-full">
            <div className="chunky-card flex-1 flex flex-col items-center text-center overflow-y-auto py-8">
              <div className="relative mb-6 md:mb-10 mt-2 md:mt-6 shrink-0">
                <div className="absolute inset-0 bg-brand-blue/5 rounded-full border-4 md:border-8 border-brand-blue/10 -m-3 md:-m-6"></div>
                <div className="relative z-10 scale-100 md:scale-125">
                   {user && <CharacterSVG gender={user.gender || 'boy'} customization={user.avatar} photo={currentPhoto} />}
                </div>
                <div className="absolute -bottom-3 -right-3 md:-bottom-6 md:-right-6 w-12 h-12 md:w-20 md:h-20 bg-brand-green rounded-full border-4 md:border-8 border-white flex items-center justify-center shadow-2xl">
                  <span className="text-white text-base md:text-2xl font-black">Lv.{user?.stats.levelReached || 1}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-3xl md:text-5xl font-black text-brand-dark">¡Hola, {user?.name}!</h2>
                <button 
                  onClick={() => setScreen('avatar_edit')}
                  className="bg-white/50 p-2 rounded-xl text-brand-blue hover:bg-white hover:shadow-md transition-all active:scale-90"
                  title="Editar Avatar"
                >
                  <Edit2 size={18} />
                </button>
              </div>
              <p className="text-brand-blue font-bold uppercase tracking-widest text-xs md:text-sm mb-4 md:mb-6 opacity-60">EXPLORADOR ESTELAR</p>
              
              <div className="w-full px-6 mb-8">
                <div className="flex justify-between mb-1">
                  <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest">Progreso del Ciclo</span>
                  <span className="text-[10px] font-black text-brand-blue">{(user?.cycleProgress?.length || 0)} / 4</span>
                </div>
                <div className="w-full h-3 bg-white/50 rounded-full border-2 border-white overflow-hidden p-[2px]">
                   <div 
                      className="h-full bg-brand-green rounded-full transition-all duration-500" 
                      style={{ width: `${((user?.cycleProgress?.length || 0) / 4) * 100}%` }}
                   />
                </div>
              </div>
              
              <div className="w-full space-y-3 md:space-y-4 mb-4 px-2">
                {user?.cycleProgress && user.cycleProgress.length > 0 && (
                  <div className="bg-brand-green/20 border-2 border-brand-green/30 p-3 rounded-2xl flex items-center gap-3 animate-pulse">
                    <CheckCircle2 className="text-brand-green" size={20} />
                    <p className="text-[10px] md:text-xs font-bold text-brand-green uppercase tracking-tight">¡Genial! Sigue así para completar el ciclo.</p>
                  </div>
                )}
                <div className="bg-sky-50 rounded-2xl p-4 md:p-6 flex justify-between items-center shadow-inner">
                  <span className="font-bold text-brand-dark text-base md:text-lg">PROGRESO</span>
                  <span className="text-brand-blue font-black text-lg md:text-xl">{(user?.stats.correctAnswers || 0) * 10} pts</span>
                </div>
                
                <div className="w-full h-4 md:h-6 bg-sky-100 rounded-full overflow-hidden border-2 md:border-4 border-white shadow-sm">
                  <div 
                    className="h-full bg-brand-blue transition-all duration-1000 shadow-[0_0_20px_rgba(59,130,246,0.5)]" 
                    style={{ width: `${Math.min(100, ((user?.stats.correctAnswers || 0) % 50) * 2)}%` }}
                  ></div>
                </div>
              </div>
              <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest mt-auto hidden lg:block">CALCULA • JUEGA • GANA</p>
            </div>
          </div>

          {/* Right: Operations Grid */}
          <div className="w-full lg:w-2/3 grid grid-cols-2 lg:grid-rows-2 gap-4 md:gap-8">
             <MenuButton 
               icon={<Plus className="w-12 h-12 md:w-20 md:h-20" />} 
               label="Sumar" 
               color="bg-brand-blue" 
               borderColor="border-blue-700"
               onClick={() => { setSelectedOperation('sum'); setScreen('game'); }}
               disabled={user?.cycleProgress?.includes('sum')}
             />
             <MenuButton 
               icon={<Minus className="w-12 h-12 md:w-20 md:h-20" />} 
               label="Restar" 
               color="bg-brand-pink" 
               borderColor="border-pink-700"
               onClick={() => { setSelectedOperation('sub'); setScreen('game'); }}
               disabled={user?.cycleProgress?.includes('sub')}
             />
             <MenuButton 
               icon={<X className="w-12 h-12 md:w-20 md:h-20" />} 
               label="Multiplicar" 
               color="bg-brand-indigo" 
               borderColor="border-indigo-700"
               onClick={() => { setSelectedOperation('mul'); setScreen('game'); }}
               disabled={user?.cycleProgress?.includes('mul')}
             />
             <MenuButton 
               icon={<Divide className="w-12 h-12 md:w-20 md:h-20" />} 
               label="Dividir" 
               color="bg-brand-green" 
               borderColor="border-green-700"
               onClick={() => { setSelectedOperation('div'); setScreen('game'); }}
               disabled={user?.cycleProgress?.includes('div')}
             />
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col lg:flex-row justify-between items-center mt-6 md:mt-10 gap-4 shrink-0 overflow-y-auto">
          <div className="flex gap-2 md:gap-4 w-full lg:w-auto">
             <button onClick={() => setScreen('parent')} className="flex-1 lg:flex-none bg-white rounded-full px-4 md:px-10 py-3 md:py-5 font-black text-brand-dark shadow-lg border-b-4 border-slate-200 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base">
               <span className="text-xl md:text-2xl">👨‍👩‍👧</span> PADRES
             </button>
             <button className="flex-1 lg:flex-none bg-white rounded-full px-4 md:px-10 py-3 md:py-5 font-black text-brand-dark shadow-lg border-b-4 border-slate-200 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base">
               <span className="text-xl md:text-2xl">📊</span> RÉCORDS
             </button>
          </div>

          <button 
            onClick={() => setScreen('shop')}
            className="w-full lg:w-auto chunky-button bg-brand-yellow text-brand-dark border-yellow-600 lg:scale-110 flex items-center justify-center gap-3 md:gap-5 px-8 md:px-16 py-4 md:py-6 lg:animate-bounce"
          >
            <span className="text-3xl md:text-4xl leading-none">🎁</span>
            <span className="text-xl md:text-3xl">TIENDA DE PREMIOS</span>
          </button>

          <div className="hidden lg:block w-48"></div> {/* Spacer for balance */}
        </div>
      </div>
    );
  }

  if (screen === 'game') {
    return (
      <MathGame 
        operation={selectedOperation} 
        onFinish={(earned) => {
          setStars(prev => prev + earned);
          if (user) {
            const currentProgress = user.cycleProgress || [];
            let nextProgress = [...currentProgress];
            if (!nextProgress.includes(selectedOperation)) {
              nextProgress.push(selectedOperation);
            }
            // If all 4 operations are completed, reset the cycle
            if (nextProgress.length >= 4) {
              nextProgress = [];
            }
            saveUser({ ...user, cycleProgress: nextProgress, stars: (user.stars || 0) + earned });
          }
          setScreen('menu');
        }}
        user={user}
      />
    );
  }

  if (screen === 'shop') {
    return (
      <Shop 
        stars={stars} 
        prizes={prizes} 
        onClose={() => setScreen('menu')}
        onBuy={(price) => setStars(prev => prev - price)}
      />
    );
  }

  if (screen === 'parent') {
    return (
      <ParentPanel 
        user={user}
        prizes={prizes}
        setPrizes={setPrizes}
        onClose={() => setScreen('menu')}
        onSignOut={() => {
           localStorage.removeItem('mathstars_user');
           setUser(null);
           setScreen('welcome');
        }}
      />
    );
  }

  return null;
}

function MenuButton({ icon, label, color, borderColor, onClick, disabled }: { icon: any, label: string, color: string, borderColor: string, onClick: () => void, disabled?: boolean }) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`op-card ${color} ${borderColor} text-white p-4 md:p-8 relative ${disabled ? 'opacity-40 grayscale cursor-not-allowed scale-95 shadow-none' : ''}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="opacity-40">{icon}</span>
        <span className={`bg-white/20 text-white px-3 md:px-5 py-1 md:py-2 rounded-full text-[10px] md:text-sm font-black uppercase tracking-widest ${disabled ? 'bg-slate-500/20' : ''}`}>
          {disabled ? 'Completado' : 'Jugar'}
        </span>
      </div>
      <h3 className="text-2xl md:text-5xl font-black text-left">{label}</h3>
      {disabled && (
        <div className="absolute top-2 right-2 bg-brand-green p-1 rounded-full border-2 border-white">
           <CheckCircle2 size={16} />
        </div>
      )}
    </button>
  );
}

// Subcomponents

function MathGame({ operation, onFinish, user }: { operation: Operation, onFinish: (s: number) => void, user: UserProfile | null }) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [solved, setSolved] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const maxTime = operation === 'div' ? 600 : 30; // 10 minutes for division, 30s for others
  const [timeLeft, setTimeLeft] = useState(maxTime);
  const [totalStarsEarned, setTotalStarsEarned] = useState(0);

  useEffect(() => {
    let timer: any;
    if (feedback === 'none' && attempts < 5) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0) return 0;
          return Math.max(0, prev - 0.1);
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [feedback, attempts]);

  const generateProblem = () => {
    if (attempts >= 5) {
      setTimeout(() => onFinish(totalStarsEarned), 100);
      return;
    }

    const level = user?.stats.levelReached || 1;
    const baseRange = 10 + (level * 2);

    let n1 = 0, n2 = 0;
    if (operation === 'sum') {
       n1 = Math.floor(Math.random() * baseRange) + 1;
       n2 = Math.floor(Math.random() * baseRange) + 1;
    } else if (operation === 'sub') {
       n1 = Math.floor(Math.random() * baseRange) + 5;
       n2 = Math.floor(Math.random() * n1) + 1;
    } else if (operation === 'mul') {
       const mulRange = 5 + Math.floor(level / 2);
       n1 = Math.floor(Math.random() * mulRange) + 1;
       n2 = Math.floor(Math.random() * mulRange) + 1;
    } else {
       const divRange = 5 + Math.floor(level / 2);
       n2 = Math.floor(Math.random() * divRange) + 1;
       const res = Math.floor(Math.random() * divRange) + 1;
       n1 = n2 * res;
    }
    setNum1(n1);
    setNum2(n2);
    setAnswer('');
    setFeedback('none');
    setTimeLeft(maxTime);
  };

  useEffect(() => {
    generateProblem();
  }, [operation]);

  const checkAnswer = () => {
    let correct = 0;
    const userAns = parseInt(answer);
    if (operation === 'sum') correct = num1 + num2;
    if (operation === 'sub') correct = num1 - num2;
    if (operation === 'mul') correct = num1 * num2;
    if (operation === 'div') correct = num1 / num2;

    if (userAns === correct) {
      // Calculate star rewards based on percentage of time left
      const timePercent = timeLeft / maxTime;
      let starsToAdd = 1;
      if (timePercent > 0.8) starsToAdd = 10;
      else if (timePercent > 0.5) starsToAdd = 5;
      else if (timePercent > 0.2) starsToAdd = 2;
      
      setTotalStarsEarned(prev => prev + starsToAdd);
      setFeedback('correct');
      setSolved(prev => prev + 1);
      setAttempts(prev => prev + 1);
      // Update global user stats
      const saved = localStorage.getItem('mathstars_user');
      if (saved) {
        const u = JSON.parse(saved);
        u.stats.correctAnswers = (u.stats.correctAnswers || 0) + 1;
        u.stats.totalQuestions = (u.stats.totalQuestions || 0) + 1;
        // Level up every 10 correct answers
        u.stats.levelReached = Math.floor(u.stats.correctAnswers / 10) + 1;
        localStorage.setItem('mathstars_user', JSON.stringify(u));
      }
      setTimeout(() => generateProblem(), 1500);
    } else {
      setFeedback('wrong');
      setAttempts(prev => prev + 1);
      const saved = localStorage.getItem('mathstars_user');
      if (saved) {
        const u = JSON.parse(saved);
        u.stats.totalQuestions = (u.stats.totalQuestions || 0) + 1;
        
        // Record failure
        const failure = {
          id: Math.random().toString(36).substr(2, 9),
          operation,
          num1,
          num2,
          userAnswer: userAns.toString(),
          correctAnswer: correct,
          timestamp: Date.now()
        };
        u.stats.failures = [failure, ...(u.stats.failures || [])].slice(0, 50); // Keep last 50
        
        localStorage.setItem('mathstars_user', JSON.stringify(u));
      }
      setTimeout(() => generateProblem(), 1500);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const opSymbol = { sum: '+', sub: '-', mul: '×', div: '÷' }[operation];

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col p-4 md:p-8 overflow-x-hidden">
      <header className="flex justify-between items-center mb-6 md:mb-10 shrink-0">
        <div className="bg-white rounded-full px-4 md:px-8 py-2 md:py-3 shadow-lg border-b-2 md:border-b-4 border-slate-200">
           <h3 className="text-base md:text-2xl font-black uppercase tracking-widest text-brand-blue">{operation}</h3>
        </div>
        <div className="flex items-center gap-4">
           <div className="hidden sm:flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full font-black text-brand-blue">
              <Clock size={20} />
              <span>{formatTime(timeLeft)}</span>
           </div>
           <div className="flex gap-1 md:gap-3 bg-white rounded-full px-3 md:px-6 py-2 md:py-3 shadow-lg border-b-2 md:border-b-4 border-slate-200">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-6 h-6 md:w-8 md:h-8 ${i < attempts ? (i < (feedback === 'correct' && i === attempts - 1 ? i + 1 : solved) ? 'text-brand-yellow fill-current' : 'text-red-400') : 'text-slate-100'}`} />
              ))}
           </div>
        </div>
        <button 
          onClick={() => onFinish(totalStarsEarned)}
          className="bg-white rounded-full p-2 md:p-4 shadow-lg border-b-2 md:border-b-4 border-slate-200 text-slate-400 hover:text-brand-pink transition-colors"
        >
          <LogOut className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </header>

      {/* Timer Bar */}
      <div className="w-full flex justify-center px-4">
        <div className="w-full max-w-lg h-3 bg-white/30 rounded-full mb-8 shrink-0 overflow-hidden border-2 border-white/50">
           <motion.div 
              className={`h-full ${timeLeft / maxTime > 0.6 ? 'bg-brand-green' : timeLeft / maxTime > 0.3 ? 'bg-brand-yellow' : 'bg-brand-pink'}`}
              initial={{ width: "100%" }}
              animate={{ width: `${(timeLeft / maxTime) * 100}%` }}
              transition={{ type: "tween", ease: "linear" }}
           />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center chunky-card relative overflow-hidden py-8 px-4">
         <AnimatePresence mode="wait">
            <motion.div 
              key={`${num1}-${num2}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="text-5xl md:text-8xl lg:text-[10rem] font-black text-brand-dark flex flex-wrap justify-center items-center gap-4 md:gap-10 tracking-tighter"
            >
              <span>{num1}</span>
              <span className="text-brand-pink">{opSymbol}</span>
              <span>{num2}</span>
              <span className="text-brand-blue/30">=</span>
              <div className="min-w-[100px] md:min-w-[160px] h-16 md:h-32 border-b-4 md:border-b-[12px] border-brand-blue flex items-center justify-center text-brand-indigo bg-sky-50/50 rounded-t-xl md:rounded-t-3xl px-4 md:px-6">
                {answer}
              </div>
            </motion.div>
         </AnimatePresence>

         <div className="mt-8 md:mt-16 grid grid-cols-3 gap-3 md:gap-6 w-full max-w-lg">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => (
              <button 
                key={n} 
                onClick={() => setAnswer(prev => prev + n)}
                className="chunky-button bg-white text-brand-dark border-slate-200 hover:bg-sky-50 text-2xl md:text-4xl h-16 md:h-24 py-0"
              >
                {n}
              </button>
            ))}
            <button key="clear" onClick={() => setAnswer('')} className="chunky-button bg-pink-50 text-brand-pink border-pink-200 text-2xl md:text-3xl flex items-center justify-center h-16 md:h-24 py-0">
              <RotateCcw className="w-6 h-6 md:w-8 md:h-8" />
            </button>
            <button key="ok" onClick={checkAnswer} className="chunky-button bg-brand-green text-white border-green-700 text-2xl md:text-4xl h-16 md:h-24 py-0">OK!</button>
         </div>

         {feedback === 'correct' && (
            <motion.div 
               initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
               className="absolute inset-0 flex items-center justify-center bg-brand-green/95 z-20"
            >
              <div className="text-center text-white p-6 md:p-12">
                <div className="w-20 h-20 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-4 md:mb-8 shadow-2xl">
                   <CheckCircle2 className="w-12 h-12 md:w-20 md:h-20 text-brand-green" />
                </div>
                <h2 className="text-4xl md:text-7xl font-black mb-2 md:mb-4">¡INCREÍBLE!</h2>
                <p className="text-xl md:text-3xl font-black uppercase tracking-widest">+10 ESTRELLAS ⭐</p>
              </div>
            </motion.div>
         )}

         {feedback === 'wrong' && (
            <motion.div 
               animate={{ x: [-5, 5, -5, 5, 0] }}
               className="absolute inset-0 flex items-center justify-center bg-red-400/90 z-20"
            >
               <div className="text-center text-white p-4">
                <h2 className="text-3xl md:text-4xl font-black">¡UPS!</h2>
                <p className="text-lg md:text-xl">Intenta de nuevo 😅</p>
              </div>
            </motion.div>
         )}
      </div>
    </div>
  );
}

function Shop({ stars, prizes, onClose, onBuy }: { stars: number, prizes: Prize[], onClose: () => void, onBuy: (p: number) => void }) {
  return (
    <div className="min-h-screen bg-sky-50 flex flex-col p-4 md:p-8 max-w-[1240px] mx-auto overflow-x-hidden">
       <header className="flex justify-between items-center mb-6 md:mb-10 shrink-0">
          <div className="flex items-center gap-2 md:gap-4">
             <div className="w-10 h-10 md:w-16 md:h-16 bg-brand-yellow rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg border-2 md:border-4 border-white transform rotate-6">
               <ShoppingBag className="text-brand-dark w-6 h-6 md:w-8 md:h-8" />
             </div>
             <h2 className="text-2xl md:text-5xl font-black text-brand-dark tracking-tight uppercase">Tienda</h2>
          </div>
          <div className="stat-pill border-brand-blue/30 px-3 md:px-5 py-1 md:py-2">
            <span className="text-xl md:text-3xl">⭐</span>
            <span className="text-2xl md:text-4xl font-black text-brand-dark">{stars}</span>
          </div>
          <button onClick={onClose} className="bg-white rounded-full p-2 md:p-4 shadow-lg border-b-2 md:border-b-4 border-slate-200 text-slate-400">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
       </header>

       <div className="flex-1 overflow-y-auto space-y-4 md:space-y-6 pr-1 md:pr-2">
          {prizes.map(prize => (
             <div key={prize.id} className="chunky-card flex flex-col sm:flex-row items-center justify-between group hover:border-brand-yellow transition-colors py-4 md:py-6 px-4 md:px-8 gap-4">
                <div className="flex items-center gap-4 md:gap-8 w-full sm:w-auto">
                   <div className="w-16 h-16 md:w-24 md:h-24 bg-sky-50 rounded-2xl md:rounded-3xl flex items-center justify-center text-3xl md:text-5xl shadow-inner group-hover:scale-110 transition-transform flex-shrink-0">
                     🎁
                   </div>
                   <div>
                     <h4 className="text-xl md:text-3xl font-black text-brand-dark mb-1">{prize.name}</h4>
                     <div className="flex items-center gap-2 text-brand-yellow">
                       <Star className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" />
                       <span className="text-xl md:text-3xl font-black">{prize.price}</span>
                     </div>
                   </div>
                </div>
                <button 
                  onClick={() => onBuy(prize.price)}
                  disabled={stars < prize.price}
                  className={`w-full sm:w-auto chunky-button text-lg md:text-2xl px-8 md:px-12 py-3 md:py-5 ${
                    stars >= prize.price 
                    ? 'bg-brand-pink text-white border-pink-700' 
                    : 'bg-slate-100 text-slate-300 border-slate-200 grayscale opacity-50'
                  }`}
                >
                  {stars >= prize.price ? 'CANJEAR' : 'TE FALTAN ⭐'}
                </button>
             </div>
          ))}
       </div>
    </div>
  );
}

const HAIR_COLORS = [
  { value: '#4B2C20' },
  { value: '#1a1a1a' },
  { value: '#f9d19a' },
  { value: '#8D2222' },
  { value: '#FF4500' },
  { value: '#FFD700' },
];

const CLOTHES_COLORS = [
  { value: '#3B82F6' },
  { value: '#EC4899' },
  { value: '#6366F1' },
  { value: '#10B981' },
  { value: '#F59E0B' },
  { value: '#EF4444' },
  { value: '#8B5CF6' },
];

const GIRL_HAIR_STYLES = [
  { id: 'long', label: 'Largo' },
  { id: 'bob', label: 'Corto' },
  { id: 'pigtails', label: 'Coletas' },
];

const BOY_HAIR_STYLES = [
  { id: 'short', label: 'Clásico' },
  { id: 'spiky', label: 'Picos' },
  { id: 'bowl', label: 'Hongo' },
];

function AvatarCustomizer({ user, onSave, onBack }: { user: UserProfile, onSave: (u: UserProfile) => void, onBack: () => void }) {
  const [gender, setGender] = useState<'boy' | 'girl'>(user.gender || 'boy');
  const [customization, setCustomization] = useState(user.avatar || {
    hair: gender === 'girl' ? 'long' : 'short',
    hairColor: '#4B2C20',
    clothes: 'shirt',
    clothesColor: '#3B82F6'
  });

  const handleSave = () => {
    onSave({
      ...user,
      gender,
      avatar: customization
    });
  };

  const currentStyles = gender === 'girl' ? GIRL_HAIR_STYLES : BOY_HAIR_STYLES;

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col p-4 md:p-8 max-w-[1240px] mx-auto overflow-hidden">
       <header className="flex justify-between items-center mb-6 md:mb-10 shrink-0">
          <div className="flex items-center gap-2 md:gap-4">
             <div className="w-10 h-10 md:w-16 md:h-16 bg-brand-pink rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg border-2 md:border-4 border-white">
               <User className="text-white w-6 h-6 md:w-8 md:h-8" />
             </div>
             <h2 className="text-2xl md:text-5xl font-black text-brand-dark tracking-tight uppercase">Editar Avatar</h2>
          </div>
          <button onClick={onBack} className="bg-white rounded-full p-2 md:p-4 shadow-lg border-b-2 md:border-b-4 border-slate-200 text-slate-400">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
       </header>
 
       <div className="flex-1 flex flex-col lg:flex-row gap-8 overflow-hidden min-h-0">
          {/* Preview */}
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-center chunky-card bg-white py-12">
             <div className="relative scale-[1.5] md:scale-[2]">
                <CharacterSVG gender={gender} customization={customization} />
             </div>
             <div className="mt-16 md:mt-24 flex gap-4">
                <button 
                  onClick={() => {
                    setGender('girl');
                    setCustomization(p => ({ ...p, hair: 'long' }));
                  }}
                  className={`chunky-button px-8 py-3 text-lg ${gender === 'girl' ? 'bg-brand-pink text-white border-pink-700' : 'bg-white text-slate-400 border-slate-200'}`}
                >
                  👩 NIÑA
                </button>
                <button 
                  onClick={() => {
                    setGender('boy');
                    setCustomization(p => ({ ...p, hair: 'short' }));
                  }}
                  className={`chunky-button px-8 py-3 text-lg ${gender === 'boy' ? 'bg-brand-blue text-white border-blue-700' : 'bg-white text-slate-400 border-slate-200'}`}
                >
                  👦 NIÑO
                </button>
             </div>
          </div>
 
          {/* Controls */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 overflow-y-auto pr-2 pb-6">
             <div className="chunky-card bg-white p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-black text-brand-dark mb-6 uppercase tracking-tight">Estilo de Pelo</h3>
                <div className="grid grid-cols-3 gap-3">
                   {currentStyles.map((s) => (
                     <button
                        key={s.id}
                        onClick={() => setCustomization(prev => ({ ...prev, hair: s.id }))}
                        className={`chunky-button text-xs py-3 px-1 ${customization.hair === s.id ? 'bg-brand-blue text-white border-blue-700' : 'bg-white text-slate-400 border-slate-200'}`}
                     >
                        {s.label}
                     </button>
                   ))}
                </div>
             </div>

             <div className="chunky-card bg-white p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-black text-brand-dark mb-6 uppercase tracking-tight">Color de Pelo</h3>
                <div className="grid grid-cols-6 gap-3">
                   {HAIR_COLORS.map((c) => (
                     <button
                        key={c.value}
                        onClick={() => setCustomization(prev => ({ ...prev, hairColor: c.value }))}
                        className={`w-full aspect-square rounded-2xl border-4 transition-all transform active:scale-90 ${customization.hairColor === c.value ? 'border-brand-blue scale-110 shadow-lg' : 'border-slate-100 hover:border-slate-200'}`}
                        style={{ backgroundColor: c.value }}
                     />
                   ))}
                </div>
             </div>
 
             <div className="chunky-card bg-white p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-black text-brand-dark mb-6 uppercase tracking-tight">Color de Ropa</h3>
                <div className="grid grid-cols-7 gap-3">
                   {CLOTHES_COLORS.map((c) => (
                     <button
                        key={c.value}
                        onClick={() => setCustomization(prev => ({ ...prev, clothesColor: c.value }))}
                        className={`w-full aspect-square rounded-2xl border-4 transition-all transform active:scale-90 ${customization.clothesColor === c.value ? 'border-brand-blue scale-110 shadow-lg' : 'border-slate-100 hover:border-slate-200'}`}
                        style={{ backgroundColor: c.value }}
                     />
                   ))}
                </div>
             </div>
 
             <button 
               onClick={handleSave}
               className="chunky-button bg-brand-green text-white border-green-700 text-2xl py-6 mt-auto"
             >
               ¡GUARDAR CAMBIOS! 🌟
             </button>
          </div>
       </div>
    </div>
  );
}

function ParentPanel({ user, prizes, setPrizes, onClose, onSignOut }: { user: UserProfile | null, prizes: Prize[], setPrizes: any, onClose: () => void, onSignOut: () => void }) {
  const [pass, setPass] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const [newPrize, setNewPrize] = useState({ name: '', price: 0 });

  const handleLogin = () => {
    if (pass === '1234') setIsLogged(true);
    else alert('Contraseña incorrecta (Pista: 1234)');
  };

  const addPrize = () => {
    if (newPrize.name && newPrize.price > 0) {
      setPrizes([...prizes, { id: Date.now().toString(), ...newPrize, delivered: false }]);
      setNewPrize({ name: '', price: 0 });
    }
  };

  if (!isLogged) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-4 md:p-8 text-white text-center">
         <div className="bg-white/10 p-6 md:p-8 rounded-2xl md:rounded-3xl mb-8 md:mb-10 border-2 md:border-4 border-white/10">
            <Settings className="w-12 h-12 md:w-20 md:h-20 text-brand-blue" />
         </div>
         <h2 className="text-3xl md:text-5xl font-black mb-2 md:mb-4 tracking-tight">MODO PADRES</h2>
         <p className="text-brand-blue font-bold text-lg md:text-xl mb-8 md:mb-12 opacity-80 uppercase tracking-widest text-xs md:text-sm">Para adultos solamente</p>
         
         <div className="bg-white/5 p-6 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border-4 md:border-8 border-white/10 w-full max-w-sm md:max-w-md">
           <input 
              type="password" 
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full bg-white text-brand-dark rounded-2xl md:rounded-3xl px-4 md:px-8 py-4 md:py-6 text-3xl md:text-4xl font-black text-center mb-6 md:mb-8 focus:outline-none ring-4 md:ring-8 ring-brand-blue/30"
              placeholder="****"
           />
           <div className="flex flex-col gap-3 md:gap-4">
              <button onClick={handleLogin} className="chunky-button bg-brand-blue text-white border-blue-700 text-xl md:text-2xl py-4 md:py-6 mx-0">ENTRAR</button>
              <button onClick={onClose} className="font-bold text-white/50 py-2 md:py-4 text-sm md:text-base">VOLVER AL JUEGO</button>
           </div>
         </div>
      </div>
    );
  }

  const stats = user?.stats || { correctAnswers: 0, totalQuestions: 0, levelReached: 1, failures: [] };
  const wrongs = stats.totalQuestions - stats.correctAnswers;

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col p-4 md:p-8 max-w-[1240px] mx-auto overflow-x-hidden">
       <header className="flex justify-between items-center mb-6 md:mb-10 shrink-0">
          <div className="flex items-center gap-2 md:gap-4">
             <div className="w-10 h-10 md:w-16 md:h-16 bg-brand-dark rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg border-2 md:border-4 border-white">
               <Settings className="text-white w-5 h-5 md:w-8 md:h-8" />
             </div>
             <h2 className="text-2xl md:text-5xl font-black text-brand-dark tracking-tight uppercase">Control</h2>
          </div>
          <button onClick={onClose} className="bg-white rounded-full p-2 md:p-4 shadow-lg border-b-2 md:border-b-4 border-slate-200 text-slate-400">
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
       </header>

       <div className="flex-1 overflow-y-auto space-y-6 md:space-y-8 pr-1 md:pr-2 pb-10">
          {/* Stats section */}
          <section className="bg-white p-4 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-2 md:border-4 border-white shadow-xl">
             <h3 className="text-xl md:text-3xl font-black mb-6 md:mb-8 flex items-center gap-2 md:gap-4 text-brand-dark uppercase tracking-tight">
               <Trophy className="text-brand-yellow w-8 h-8 md:w-10 md:h-10" /> Estadísticas
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-sky-50 rounded-2xl md:rounded-3xl p-6 md:p-8 border-2 md:border-4 border-white shadow-inner">
                   <p className="text-[10px] md:text-sm font-black text-brand-blue uppercase tracking-widest mb-1 md:mb-2">ACIERTOS</p>
                   <p className="text-4xl md:text-6xl font-black text-brand-green">{stats.correctAnswers}</p>
                </div>
                <div className="bg-sky-50 rounded-2xl md:rounded-3xl p-6 md:p-8 border-2 md:border-4 border-white shadow-inner">
                   <p className="text-[10px] md:text-sm font-black text-brand-pink uppercase tracking-widest mb-1 md:mb-2">ERRORES</p>
                   <p className="text-4xl md:text-6xl font-black text-red-500">{wrongs < 0 ? 0 : wrongs}</p>
                </div>
             </div>
          </section>

          {/* Analysis section */}
          <section className="bg-white p-4 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-2 md:border-4 border-white shadow-xl">
             <h3 className="text-xl md:text-3xl font-black mb-6 md:mb-8 flex items-center gap-2 md:gap-4 text-brand-dark uppercase tracking-tight">
               <AlertCircle className="text-brand-pink w-8 h-8 md:w-10 md:h-10" /> Puntos a Reforzar
             </h3>
             
             {stats.failures && stats.failures.length > 0 ? (
               <div className="space-y-6">
                 <div className="bg-red-50 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border-2 border-red-100 italic text-red-700 text-sm md:text-base">
                    <p className="font-bold mb-2">Consejos para ayudar a tu explorador:</p>
                    <ul className="list-disc list-inside space-y-1">
                       {Array.from(new Set(stats.failures.map(f => f.operation))).map(op => (
                          <li key={op}>Reforzar conceptos de <b>{{sum: 'suma', sub: 'resta', mul: 'multiplicación', div: 'división'}[op as Operation]}</b>.</li>
                       ))}
                       {stats.failures.some(f => f.num1 > 10 || f.num2 > 10) && <li>Practicar operaciones con números mayores a 10.</li>}
                       {stats.failures.length > 10 && <li>Realizar sesiones cortas pero frecuentes de 15 minutos diarios.</li>}
                    </ul>
                 </div>
                 
                 <div className="space-y-3">
                    <h4 className="font-black text-brand-dark uppercase tracking-widest text-[10px]">Errores Recientes:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                       {stats.failures.slice(0, 10).map((f) => (
                          <div key={f.id} className="bg-white border-2 border-slate-100 p-4 rounded-2xl flex justify-between items-center shadow-sm">
                             <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs ${f.operation === 'sum' ? 'bg-brand-blue' : f.operation === 'sub' ? 'bg-brand-pink' : f.operation === 'mul' ? 'bg-brand-indigo' : 'bg-brand-green'}`}>
                                   {f.operation === 'sum' ? '+' : f.operation === 'sub' ? '-' : f.operation === 'mul' ? '×' : '÷'}
                                </div>
                                <div className="font-bold text-slate-700 text-sm">
                                   {f.num1} {f.operation === 'sum' ? '+' : f.operation === 'sub' ? '-' : f.operation === 'mul' ? '×' : '÷'} {f.num2} = ?
                                </div>
                             </div>
                             <div className="text-right">
                                <p className="text-[9px] text-slate-400 font-bold uppercase leading-none mb-1">Dio: {f.userAnswer}</p>
                                <p className="text-[10px] text-brand-green font-black leading-none">Era: {f.correctAnswer}</p>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
               </div>
             ) : (
               <div className="text-center py-10">
                  <div className="bg-sky-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-inner">
                     <Trophy className="text-brand-yellow/30" size={40} />
                  </div>
                  <p className="font-bold text-slate-400">¡Aún no hay errores registrados! Tu explorador va por buen camino.</p>
               </div>
             )}
          </section>

          {/* New Prize section */}
          <section className="bg-white p-4 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-2 md:border-4 border-white shadow-xl">
             <h3 className="text-xl md:text-3xl font-black mb-6 md:mb-8 flex items-center gap-2 md:gap-4 text-brand-dark uppercase tracking-tight">
               <Plus className="text-brand-green w-8 h-8 md:w-10 md:h-10" /> Nuevo Premio
             </h3>
             <div className="flex flex-col gap-4 md:gap-6">
                <input 
                  type="text" 
                  placeholder="Nombre del premio..." 
                  className="w-full bg-sky-50 border-2 md:border-4 border-white rounded-2xl md:rounded-3xl p-4 md:p-6 text-xl md:text-2xl font-bold focus:outline-none ring-2 md:ring-4 ring-brand-blue/10"
                  value={newPrize.name}
                  onChange={e => setNewPrize(p => ({ ...p, name: e.target.value }))}
                />
                <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <input 
                    type="number" 
                    placeholder="Estrellas" 
                    className="flex-1 bg-sky-50 border-2 md:border-4 border-white rounded-2xl md:rounded-3xl p-4 md:p-6 text-xl md:text-2xl font-bold focus:outline-none ring-2 md:ring-4 ring-brand-blue/10"
                    value={newPrize.price || ''}
                    onChange={e => setNewPrize(p => ({ ...p, price: parseInt(e.target.value) || 0 }))}
                  />
                  <button onClick={addPrize} className="chunky-button bg-brand-green text-white border-green-700 text-lg md:text-xl px-10 py-4 sm:py-0">
                    AGREGAR
                  </button>
                </div>
             </div>
          </section>

          {/* Prizes list section */}
          <section className="bg-white p-4 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-2 md:border-4 border-white shadow-xl">
             <h3 className="text-xl md:text-3xl font-black mb-6 md:mb-8 text-brand-dark uppercase tracking-tight">Recompensas</h3>
             <div className="space-y-4">
                {prizes.map((p) => (
                  <div key={p.id} className="bg-sky-50 p-4 md:p-6 rounded-2xl md:rounded-3xl flex flex-col sm:flex-row justify-between items-center border-2 md:border-4 border-white shadow-sm transition-all hover:scale-[1.01] gap-4">
                    <div className="w-full sm:w-auto">
                      <p className="text-xl md:text-2xl font-black text-brand-dark uppercase">{p.name}</p>
                      <p className="text-brand-blue font-bold text-base md:text-lg">{p.price} ESTRELLAS ⭐</p>
                    </div>
                    <div className="flex gap-2 md:gap-4 items-center w-full sm:w-auto">
                      <button 
                        onClick={() => {
                          const updated = prizes.map(pr => pr.id === p.id ? { ...pr, delivered: !pr.delivered } : pr);
                          setPrizes(updated);
                        }}
                        className={`flex-1 sm:flex-none chunky-button text-[10px] md:text-xs py-2 md:py-3 px-4 md:px-6 ${p.delivered ? 'bg-brand-green text-white border-green-700' : 'bg-white text-slate-400 border-slate-200 grayscale'}`}
                      >
                        {p.delivered ? 'ENTREGADO' : 'PENDIENTE'}
                      </button>
                      <button 
                        onClick={() => setPrizes(prizes.filter(pr => pr.id !== p.id))}
                        className="bg-red-100 text-red-500 p-3 md:p-4 rounded-full hover:bg-red-500 hover:text-white transition-all shadow-md flex-shrink-0"
                      >
                        <Trash2 className="w-5 h-5 md:w-6 md:h-6" />
                      </button>
                    </div>
                  </div>
                ))}
             </div>
          </section>

          <button 
            onClick={onSignOut}
            className="w-full bg-red-500 text-white chunky-button border-red-700 py-4 md:py-6 text-lg md:text-2xl flex items-center justify-center gap-3 md:gap-4 group"
          >
            <LogOut className="w-5 h-5 md:w-7 md:h-7 group-hover:-translate-x-2 transition-transform" /> SALIR Y BORRAR DATOS
          </button>
       </div>
    </div>
  );
}
