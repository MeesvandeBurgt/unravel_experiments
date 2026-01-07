import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  LayoutDashboard,
  FileText,
  Settings,
  HelpCircle,
  ChevronDown,
  Plus,
  ExternalLink,
  Copy,
  Phone,
  ArrowRight,
  Mic,
  MicOff,
  Pause,
  Play,
  Circle,
  Clock,
  Check,
  Loader2,
  Edit2,
  Lock,
  AlertCircle,
  ArrowLeft,
  Share2,
  Link2,
  QrCode,
  MessageSquare,
  X,
  MoreHorizontal
} from 'lucide-react';

// --- Design System Constants ---
const COLORS = {
  primaryText: '#1F2933',
  secondaryText: '#6B7280',
  accentOrange: '#F24A1D',
  accentOrangeHover: '#E03E15',
  bgStart: '#F6F7F8',
  bgEnd: '#FFFFFF',
  border: '#E5E7EB',
  borderHover: '#D1D5DB',
  statusGreenBg: '#F0FDF4',
  statusGreenText: '#15803D',
  statusBlueBg: '#EFF6FF',
  statusBlueText: '#1D4ED8',
  statusGrayBg: '#F3F4F6',
  statusGrayText: '#4B5563',
  redEndCall: '#EF4444',
  redEndCallHover: '#DC2626',
};

// --- Reusable Components ---
const Button = ({
  children,
  variant = 'primary',
  size = 'normal',
  icon: Icon,
  className = '',
  onClick,
  disabled = false
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-[10px] transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#F24A1D]/50 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: `bg-[#F24A1D] text-white hover:bg-[#E03E15] border-transparent`,
    secondary: `bg-transparent text-[#1F2933] border border-[#D1D5DB] hover:bg-[#F9FAFB]`,
    ghost: `bg-transparent text-[#6B7280] hover:text-[#1F2933] hover:bg-[#F3F4F6] border-transparent`,
    icon: `p-2 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1F2933] border-transparent`,
    danger: `bg-[#EF4444] text-white hover:bg-[#DC2626] border-transparent`
  };

  const sizes = {
    normal: "py-3 px-6 text-[16px]",
    small: "py-2.5 px-5 text-[14px]",
    icon: "p-2"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${variant !== 'icon' ? sizes[size] : ''} ${className} gap-2`}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && <Icon size={variant === 'icon' ? 20 : 20} />}
      {children}
    </button>
  );
};

const Badge = ({ status }) => {
  const styles = {
    Ready: { bg: '#F0FDF4', text: '#15803D' },
    Shared: { bg: '#EFF6FF', text: '#1D4ED8' },
    Draft: { bg: '#F3F4F6', text: '#4B5563' },
  };
  const current = styles[status] || styles.Draft;
  return (
    <span
      className="inline-flex px-3 py-1 rounded-full text-sm font-normal"
      style={{ backgroundColor: current.bg, color: current.text }}
    >
      {status}
    </span>
  );
};

const Card = ({ children, className = '', hover = false, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-[#E5E7EB] rounded-xl p-6 transition-all duration-150 ${hover ? 'hover:border-[#D1D5DB] cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

const Input = ({ label, type = "text", placeholder, value, onChange, readOnly, className = "" }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    {label && <label className="text-[16px] text-[#1F2933] font-normal">{label}</label>}
    <input
      type={type}
      className="w-full px-4 py-3 border border-[#D1D5DB] rounded-[10px] text-[16px] text-[#1F2933] placeholder-[#9CA3AF] bg-white focus:outline-none focus:ring-2 focus:ring-[#F24A1D] focus:border-transparent transition-all duration-150 read-only:bg-[#F9FAFB] read-only:text-[#6B7280]"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
    />
  </div>
);

const Select = ({ label, options, value, onChange }) => (
  <div className="flex flex-col gap-2">
    {label && <label className="text-[16px] text-[#1F2933] font-normal">{label}</label>}
    <div className="relative">
      <select
        className="w-full px-4 py-3 border border-[#D1D5DB] rounded-[10px] text-[16px] text-[#1F2933] bg-white focus:outline-none focus:ring-2 focus:ring-[#F24A1D] focus:border-transparent transition-all duration-150 appearance-none cursor-pointer"
        value={value}
        onChange={onChange}
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#6B7280] pointer-events-none" size={20} />
    </div>
  </div>
);

// --- Modals ---
const ModalWrapper = ({ children, onClose, maxWidth = 'max-w-3xl' }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
    <div className={`bg-white rounded-2xl w-full ${maxWidth} relative shadow-xl max-h-[90vh] overflow-y-auto`}>
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 text-[#6B7280] hover:bg-[#F3F4F6] rounded-[10px] transition-colors"
      >
        <X size={20} />
      </button>
      {children}
    </div>
  </div>
);

// --- Main Application Component ---
const App = () => {
  // State
  const [view, setView] = useState('list'); // Defaulting to 'list' to show the requested UI
  const [agents, setAgents] = useState([]);
  const [activeModal, setActiveModal] = useState(null); // 'create', 'share', 'end-call'
  const [currentAgent, setCurrentAgent] = useState(null);
  const [studies, setStudies] = useState([]);
  const [currentStudy, setCurrentStudy] = useState(null);
  const [activeSection, setActiveSection] = useState('agents'); // 'agents' | 'studies'
  const [callStatus, setCallStatus] = useState('active'); // 'active', 'paused'
  const [timer, setTimer] = useState(0);
  const [generationStep, setGenerationStep] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Initial Data Population
  useEffect(() => {
    setAgents([
      {
        id: 1,
        name: 'Customer Discovery',
        status: 'Ready',
        desc: 'Product feedback interviews for the new dashboard feature.',
        date: 'Edited 2 hours ago',
        instructions: {
          studyType: 'Product Feedback',
          language: 'English',
          duration: '30 minutes',
          tone: 'Professional but warm'
        }
      },
      {
        id: 2,
        name: 'Employee Sentiment',
        status: 'Draft',
        desc: 'Internal culture survey for Q1 2024.',
        date: 'Edited 1 day ago',
        instructions: {
          studyType: 'Internal Survey',
          language: 'English',
          duration: '15 minutes',
          tone: 'Neutral'
        }
      },
      {
        id: 3,
        name: 'Beta Testing v2.0',
        status: 'Shared',
        desc: 'Usability testing for the mobile app redesign.',
        date: 'Edited 3 days ago',
        instructions: {
          studyType: 'Usability Test',
          language: 'Spanish',
          duration: '45 minutes',
          tone: 'Energetic'
        }
      }
    ]);

    setStudies([
      {
        id: 1,
        name: 'Synergy Week Student Research'
      }
    ]);
  }, []);

  // Timer logic for Call Studio
  useEffect(() => {
    let interval;
    if (view === 'call' && callStatus === 'active') {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [view, callStatus]);

  // Generation simulation
  useEffect(() => {
    if (view === 'generating') {
      const steps = [0, 1, 2];
      let current = 0;
      const interval = setInterval(() => {
        if (current < 2) {
          current++;
          setGenerationStep(current);
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setView('review');
          }, 1000);
        }
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [view]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleSaveAgent = () => {
    const newAgent = {
      id: Date.now(),
      name: 'New Research Agent',
      status: 'Ready',
      desc: 'Generated from setup call',
      date: 'Just now',
      instructions: {
        studyType: 'User Interview',
        language: 'English',
        duration: '30 minutes',
        tone: 'Professional but warm'
      }
    };
    setAgents([newAgent, ...agents]);
    setCurrentAgent(newAgent);
    setView('detail');
  };

  // --- Sub-Components for Views ---
  const Sidebar = () => (
    <div className="w-64 h-screen fixed left-0 top-0 bg-white/50 backdrop-blur-sm border-r border-[#E5E7EB] p-6 flex flex-col z-20 hidden md:flex">
      <div className="mb-12">
        <h1 className="text-[24px] font-bold text-[#1F2933] tracking-tight">Unravel</h1>
      </div>
      <nav className="flex flex-col space-y-2">
        <button
          onClick={() => {
            setActiveSection('agents');
            setView('list');
          }}
          className={`flex items-center gap-3 px-4 py-3 rounded-[10px] transition-all ${
            activeSection === 'agents'
              ? 'bg-[#1F2933] text-white'
              : 'text-[#6B7280] hover:bg-[#F3F4F6]'
          }`}
        >
          <Users size={20} />
          <span className="font-medium">Agents</span>
        </button>
        <button
          onClick={() => {
            setActiveSection('studies');
            setView('studies-list');
          }}
          className={`flex items-center gap-3 px-4 py-3 rounded-[10px] transition-all ${
            activeSection === 'studies'
              ? 'bg-[#1F2933] text-white'
              : 'text-[#6B7280] hover:bg-[#F3F4F6]'
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Studies</span>
        </button>
        <a href="#" className="flex items-center gap-3 px-4 py-3 text-[#6B7280] hover:bg-[#F3F4F6] rounded-[10px] transition-all">
          <FileText size={20} />
          <span className="font-medium">Transcripts</span>
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 text-[#6B7280] hover:bg-[#F3F4F6] rounded-[10px] transition-all">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </a>
      </nav>
    </div>
  );

  const TopBar = () => (
    <div className="h-16 w-full pl-64 fixed top-0 bg-white/50 backdrop-blur-sm border-b border-[#E5E7EB] flex items-center justify-between px-8 z-10 hidden md:flex">
      <div className="flex items-center gap-2 px-3 py-2 hover:bg-[#F3F4F6] rounded-[10px] cursor-pointer transition-colors">
        <span className="text-[#1F2933] text-[16px]">Acme Corp</span>
        <ChevronDown size={16} className="text-[#6B7280]" />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-[#6B7280] hover:bg-[#F3F4F6] rounded-[10px]">
          <HelpCircle size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#F24A1D] text-white flex items-center justify-center font-medium text-sm">
          JD
        </div>
      </div>
    </div>
  );

  const EmptyState = () => (
    <div className="max-w-2xl mx-auto pt-24 text-center">
      <span className="inline-block px-4 py-1.5 bg-[#FFF4F0] text-[#F24A1D] rounded-full text-sm tracking-wide mb-6">
        CURRENTLY RUNNING FULL SCALE PILOTS
      </span>
      <h1 className="text-[48px] text-[#1F2933] leading-tight mb-6">
        Create your first agent
      </h1>
      <p className="text-[18px] text-[#6B7280] leading-relaxed max-w-md mx-auto mb-8">
        Answer a few questions and we'll generate a research-grade interviewer.
      </p>
      <Button onClick={() => setActiveModal('create')}>
        <Plus size={20} />
        Create agent
      </Button>
    </div>
  );

  const AgentsList = () => (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-[36px] text-[#1F2933] mb-2 font-normal tracking-tight">Agents</h1>
          <p className="text-[16px] text-[#6B7280]">Create, review, and share interview agents for your studies.</p>
        </div>
        <Button onClick={() => setActiveModal('create')}>
          <Plus size={20} />
          Create agent
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {agents.map(agent => (
          <div key={agent.id} className="bg-white border border-[#E5E7EB] rounded-xl p-6 hover:border-[#D1D5DB] transition-all flex items-start justify-between group cursor-pointer" onClick={() => { setCurrentAgent(agent); setView('detail'); }}>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-[20px] text-[#1F2933] font-normal">{agent.name}</h3>
                <Badge status={agent.status} />
              </div>
              <p className="text-[16px] text-[#6B7280] mb-3 leading-relaxed">{agent.desc}</p>
              <p className="text-sm text-[#6B7280]">{agent.date}</p>
            </div>
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => { setCurrentAgent(agent); setView('detail'); }}
                className="px-4 py-2 text-[16px] font-medium text-[#1F2933] bg-transparent hover:bg-[#F3F4F6] rounded-[10px] transition-colors"
              >
                Open
              </button>
              <button
                onClick={() => { setCurrentAgent(agent); setActiveModal('share'); }}
                className="px-4 py-2 text-[16px] font-medium border border-[#D1D5DB] text-[#1F2933] rounded-[10px] flex items-center gap-2 hover:bg-[#F9FAFB] transition-colors"
              >
                <ExternalLink size={16} />
                Share
              </button>
              <button
                className="p-2 text-[#6B7280] hover:bg-[#F3F4F6] rounded-[10px] transition-colors"
                title="Duplicate"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const StudiesList = () => (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-[36px] text-[#1F2933] mb-2 font-normal tracking-tight">Studies</h1>
          <p className="text-[16px] text-[#6B7280]">View and explore your research study outcomes.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {studies.map(study => (
          <div key={study.id} className="bg-white border border-[#E5E7EB] rounded-xl p-6 hover:border-[#D1D5DB] transition-all flex items-start justify-between group cursor-pointer" onClick={() => { setCurrentStudy(study); setView('study-detail'); }}>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-[20px] text-[#1F2933] font-normal">{study.name}</h3>
              </div>
              {study.desc && (
                <p className="text-[16px] text-[#6B7280] mb-3 leading-relaxed">{study.desc}</p>
              )}
              {study.date && (
                <p className="text-sm text-[#6B7280]">{study.date}</p>
              )}
            </div>
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => { setCurrentStudy(study); setView('study-detail'); }}
                className="px-4 py-2 text-[16px] font-medium text-[#1F2933] bg-transparent hover:bg-[#F3F4F6] rounded-[10px] transition-colors"
              >
                Open
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const VoiceSetupIntro = () => (
    <div className="max-w-2xl mx-auto pt-16">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-10">
        <div className="mb-8">
          <h1 className="text-[36px] text-[#1F2933] mb-4 leading-tight font-normal tracking-tight">You're about to have a guided setup call</h1>
          <p className="text-[18px] text-[#6B7280] leading-relaxed">
            We'll ask you about your study goals, participants, and key themes. The conversation will help us create a research-grade interview agent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Clock, label: 'Typical duration', value: '30–45 minutes' },
            { icon: Pause, label: 'Flexibility', value: 'Pause anytime' },
            { icon: Check, label: 'Review', value: 'Before creating' }
          ].map((item, i) => (
            <div key={i} className="bg-[#F9FAFB] rounded-xl p-4">
              <item.icon size={20} className="text-[#6B7280] mb-2" />
              <div className="text-sm text-[#6B7280] mb-1">{item.label}</div>
              <div className="text-[#1F2933] font-normal">{item.value}</div>
            </div>
          ))}
        </div>
        <div className="border border-[#E5E7EB] rounded-xl p-6 mb-8">
          <h3 className="text-[16px] text-[#1F2933] mb-4">Quick checklist</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 border-2 border-[#D1D5DB] rounded mt-0.5" />
              <div>
                <div className="text-[16px] text-[#1F2933] mb-1">
                  Microphone check <span className="text-[#F24A1D] text-sm underline cursor-pointer ml-1">Test microphone</span>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 border-2 border-[#D1D5DB] rounded mt-0.5" />
              <div>
                <div className="text-[16px] text-[#1F2933] mb-1">Environment</div>
                <div className="text-sm text-[#6B7280]">Find a quiet place</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button className="flex-1" onClick={() => setView('call')}>
            <Mic size={20} />
            Start call
          </Button>
          <Button variant="secondary" onClick={() => setView(agents.length > 0 ? 'list' : 'empty')}>
            Not now
          </Button>
        </div>
      </div>
    </div>
  );

  const CallStudio = () => (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center min-h-[600px]">
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#F24A1D] to-[#FF6B45] flex items-center justify-center text-white text-3xl z-10 relative">
              U
            </div>
            {callStatus === 'active' && (
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                <div className="w-1 h-6 bg-[#F24A1D] rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
                <div className="w-1 h-6 bg-[#F24A1D] rounded-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                <div className="w-1 h-6 bg-[#F24A1D] rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
              </div>
            )}
          </div>

          <h2 className="text-[24px] text-[#1F2933] mb-2">Unravel Setup Call</h2>
          <p className="text-[16px] text-[#6B7280] mb-8">
            {callStatus === 'active' ? 'Listening…' : 'Call paused'}
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F9FAFB] rounded-full mb-8">
            <div className={`w-2 h-2 rounded-full ${callStatus === 'active' ? 'bg-[#EF4444]' : 'bg-gray-400'}`} />
            <span className="text-[#1F2933] tabular-nums text-[16px]">{formatTime(timer)}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-4 rounded-full transition-colors ${isMuted ? 'bg-[#FEE2E2] text-[#DC2626]' : 'bg-[#F3F4F6] text-[#1F2933] hover:bg-[#E5E7EB]'}`}
            >
              {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <button
              onClick={() => setCallStatus(s => s === 'active' ? 'paused' : 'active')}
              className="p-4 bg-[#F3F4F6] text-[#1F2933] hover:bg-[#E5E7EB] rounded-full transition-colors"
            >
              {callStatus === 'active' ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button
              onClick={() => setActiveModal('end-call')}
              className="p-4 bg-[#EF4444] text-white hover:bg-[#DC2626] rounded-full transition-colors"
            >
              <Phone size={20} />
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { title: 'Captured so far', color: 'bg-[#22C55E]', border: 'border-[#BBF7D0]' },
            { title: 'Open questions', color: 'bg-[#EAB308]', border: 'border-[#FEF08A]' },
            { title: 'Next topics', color: 'bg-[#3B82F6]', border: 'border-[#BFDBFE]' }
          ].map((card, i) => (
            <div key={i} className="bg-white border border-[#E5E7EB] rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-2 h-2 rounded-full ${card.color}`} />
                <span className="text-[16px] text-[#1F2933]">{card.title}</span>
              </div>
              <ul className="space-y-2">
                {[1, 2].map(item => (
                  <li key={item} className={`pl-3 border-l-2 ${card.border} text-sm text-[#6B7280]`}>
                    Placeholder item detail text goes here
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const GeneratingScreen = () => (
    <div className="max-w-2xl mx-auto pt-24">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFF4F0] rounded-full mb-6">
            <Loader2 size={32} className="text-[#F24A1D] animate-spin" />
          </div>
          <h1 className="text-[30px] text-[#1F2933] mb-3">Creating your agent…</h1>
          <p className="text-[16px] text-[#6B7280]">We're structuring your inputs into an interview-ready agent.</p>
        </div>
        <div className="space-y-4">
          {[
            'Structuring study details',
            'Drafting interview instructions',
            'Preparing share link'
          ].map((step, index) => {
            let status = 'pending'; // pending, active, complete
            if (index < generationStep) status = 'complete';
            else if (index === generationStep) status = 'active';
            return (
              <div key={index} className={`flex items-center gap-4 p-4 rounded-xl transition-all ${status === 'pending' ? 'bg-white' : 'bg-[#F9FAFB]'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${status === 'pending' ? 'bg-[#E5E7EB] text-white' : ''} ${status === 'active' ? 'bg-[#F24A1D]' : ''} ${status === 'complete' ? 'bg-[#22C55E]' : ''}`}>
                  {status === 'pending' && <span className="text-sm">{index + 1}</span>}
                  {status === 'active' && <Loader2 size={16} className="text-white animate-spin" />}
                  {status === 'complete' && <Check size={16} className="text-white" />}
                </div>
                <span className={`text-[16px] ${status === 'pending' ? 'text-[#6B7280]' : 'text-[#1F2933]'}`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const ReviewAgent = () => (
    <div className="max-w-5xl mx-auto pb-24">
      <div className="mb-8">
        <h1 className="text-[36px] text-[#1F2933] mb-3 font-normal tracking-tight">Review your agent</h1>
        <p className="text-[18px] text-[#6B7280]">Review what was discussed and edit the agent instructions before saving.</p>
      </div>
      <div className="space-y-6">
        {/* Section 1 */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-8">
          <h2 className="text-[24px] text-[#1F2933] mb-6">What you told us</h2>
          <div className="space-y-6">
            {['Study goal', 'Audience / participant criteria', 'Key topics and probes'].map(topic => (
              <div key={topic}>
                <h3 className="text-[16px] text-[#1F2933] mb-2">{topic}</h3>
                <p className="text-[16px] text-[#6B7280] leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Section 2 */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[24px] text-[#1F2933]">Agent instructions</h2>
            <div className="flex items-center gap-2 text-sm text-[#6B7280]">
              <Edit2 size={16} />
              Editable
            </div>
          </div>
          <div className="space-y-6">
            <Input label="Agent name" value="New Research Agent" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Study type" value="User Interview" />
              <Select label="Interview language" options={['English', 'Dutch', 'Spanish', 'French']} value="English" />
              <Select label="Expected interview length" options={['15 minutes', '30 minutes', '45 minutes', '60 minutes']} value="30 minutes" />
              <Select label="Tone" options={['Calm', 'Neutral', 'Professional but warm', 'Energetic']} value="Professional but warm" />
            </div>
          </div>
        </div>
        {/* Section 3 */}
        <div className="rounded-xl p-8 border-2 border-[#FCD34D]" style={{ background: 'linear-gradient(to bottom right, #FFFBEB, #FFF7ED)' }}>
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shrink-0">
              <Lock size={20} className="text-[#F24A1D]" />
            </div>
            <div className="flex-1">
              <h3 className="text-[20px] text-[#1F2933] mb-1">Note to Unravel team</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">This note is only visible to the Unravel team. Participants will never see it.</p>
            </div>
          </div>
          <textarea
            className="w-full p-4 border border-[#FCD34D] rounded-[10px] text-[16px] resize-none focus:outline-none focus:ring-2 focus:ring-[#F24A1D] focus:border-transparent"
            rows={4}
            placeholder="Optional: Share any questions, concerns, or requests for the team…"
          />
          <div className="flex flex-wrap gap-2 mt-4">
            {["Please review the guide", "I'm unsure about scope", "Need help refining"].map(tag => (
              <button key={tag} className="px-3 py-1.5 bg-white border border-[#FCD34D] text-[#1F2933] text-sm rounded-[10px] hover:bg-[#FFFBEB] transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-white/95 backdrop-blur-sm border-t border-[#E5E7EB] p-6 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button onClick={() => setView('empty')} className="px-6 py-3 text-[#6B7280] hover:text-[#1F2933] transition-colors">
            Back
          </button>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => handleSaveAgent()}>Save as draft</Button>
            <Button onClick={() => handleSaveAgent()}>Save agent</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const AgentDetail = () => {
    const [tab, setTab] = useState('overview');
    if (!currentAgent) return null;
    return (
      <div className="max-w-5xl mx-auto">
        <div className="mb-4">
          <button onClick={() => setView('list')} className="flex items-center gap-2 text-[#6B7280] hover:text-[#1F2933]">
            <ArrowLeft size={16} />
            Back to agents
          </button>
        </div>

        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-[36px] text-[#1F2933] font-normal tracking-tight">{currentAgent.name}</h1>
              <Badge status={currentAgent.status} />
            </div>
            <p className="text-[16px] text-[#6B7280]">{currentAgent.desc}</p>
          </div>
          <Button onClick={() => setActiveModal('share')}>
            <Share2 size={16} />
            Share agent
          </Button>
        </div>
        <div className="border-b border-[#E5E7EB] mb-8">
          <div className="flex gap-6">
            {['overview', 'instructions', 'sharing'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-4 px-1 border-b-2 capitalize font-medium text-[16px] transition-colors ${tab === t ? 'border-[#F24A1D] text-[#1F2933]' : 'border-transparent text-[#6B7280] hover:text-[#1F2933]'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        {tab === 'overview' && (
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-8">
            <h2 className="text-[24px] text-[#1F2933] mb-6">Study summary</h2>
            <div className="space-y-6">
              <p className="text-[#6B7280]">Study details would appear here...</p>
            </div>
          </div>
        )}

        {tab === 'instructions' && (
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] text-[#1F2933]">Agent configuration</h2>
              <Button variant="ghost" size="small" icon={Edit2}>Edit</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(currentAgent.instructions || {}).map(([key, value]) => (
                <div key={key}>
                  <div className="text-sm text-[#6B7280] mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                  <div className="text-[16px] text-[#1F2933]">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {tab === 'sharing' && (
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-8">
            <h2 className="text-[24px] text-[#1F2933] mb-6">Distribution</h2>
            <p className="text-[16px] text-[#6B7280] mb-6">Share this agent with participants or request founder review.</p>
            <Button onClick={() => setActiveModal('share')} icon={Share2}>Open sharing options</Button>
          </div>
        )}
      </div>
    );
  };

  const StudyDetail = () => {
    if (!currentStudy) return null;
    
    // Lazy load ReportLayout to avoid loading it when not needed
    const [ReportLayout, setReportLayout] = React.useState(null);
    
    React.useEffect(() => {
      import('./components/Report/ReportLayout').then(module => {
        setReportLayout(() => module.default);
      });
    }, []);
    
    return (
      <div className="w-full">
        {/* Keep header aligned with the rest of the app */}
        <div className="max-w-5xl mx-auto">
          <div className="mb-4">
            <button onClick={() => setView('studies-list')} className="flex items-center gap-2 text-[#6B7280] hover:text-[#1F2933]">
              <ArrowLeft size={16} />
              Back to studies
            </button>
          </div>

          <div className="mb-8">
            <h1 className="text-[36px] text-[#1F2933] font-normal tracking-tight">{currentStudy.name}</h1>
          </div>
        </div>

        {/* Report content should use the available width */}
        {ReportLayout ? (
          <div className="w-full">
            <ReportLayout />
          </div>
        ) : (
          <div className="text-center py-12 text-[#6B7280]">Loading report...</div>
        )}
      </div>
    );
  };

  // --- Popups / Modals ---
  const CreateModal = () => (
    <ModalWrapper onClose={() => setActiveModal(null)}>
      <div className="p-8">
        <h2 className="text-[30px] text-[#1F2933] mb-3">Create a new agent</h2>
        <p className="text-[16px] text-[#6B7280] mb-8">How would you like to set it up?</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            onClick={() => { setActiveModal(null); setView('setup-intro'); }}
            className="group relative bg-gradient-to-br from-white to-[#F9FAFB] border-2 border-[#E5E7EB] hover:border-[#F24A1D] rounded-xl p-8 cursor-pointer transition-all"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-[#F24A1D] flex items-center justify-center text-white">
                <ArrowRight size={16} />
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#FFF4F0] flex items-center justify-center text-[#F24A1D] mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-[20px] text-[#1F2933] mb-2">Conversational setup</h3>
            <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
              Have a guided conversation. We'll turn it into a ready-to-run interview agent.
            </p>
            <span className="inline-block px-3 py-1 bg-[#FFF4F0] text-[#F24A1D] text-xs font-medium rounded-full tracking-wide">
              RECOMMENDED
            </span>
          </div>
          <div
            onClick={() => { setActiveModal(null); /* Handle manual */ }}
            className="group relative bg-gradient-to-br from-white to-[#F9FAFB] border-2 border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl p-8 cursor-pointer transition-all"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-[#1F2933] flex items-center justify-center text-white">
                <ArrowRight size={16} />
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#F3F4F6] flex items-center justify-center text-[#1F2933] mb-4">
              <FileText size={24} />
            </div>
            <h3 className="text-[20px] text-[#1F2933] mb-2">Manual setup</h3>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Answer key questions directly. Best if you already know exactly what you want.
            </p>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );

  const EndCallModal = () => (
    <ModalWrapper onClose={() => setActiveModal(null)} maxWidth="max-w-md">
      <div className="p-8">
        <h2 className="text-[24px] text-[#1F2933] mb-3">End setup call?</h2>
        <p className="text-[16px] text-[#6B7280] mb-6 leading-relaxed">
          We'll generate your agent from what you shared. You can review and edit before saving.
        </p>
        <div className="flex gap-3">
          <Button className="flex-1" onClick={() => { setActiveModal(null); setView('generating'); }}>
            End & generate agent
          </Button>
          <Button variant="secondary" onClick={() => setActiveModal(null)}>
            Continue call
          </Button>
        </div>
      </div>
    </ModalWrapper>
  );

  const ShareModal = () => {
    const [mode, setMode] = useState('menu'); // menu, founders, url, qr
    const Menu = () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { id: 'founders', icon: MessageSquare, title: 'Ask founders', desc: 'Send a question or request feedback from the Unravel team.', color: 'text-[#F24A1D]', bg: 'bg-[#FFF4F0]' },
          { id: 'url', icon: Link2, title: 'Copy URL', desc: 'Anyone with this link can start the interview.', color: 'text-[#2563EB]', bg: 'bg-[#EFF6FF]' },
          { id: 'qr', icon: QrCode, title: 'Copy QR code', desc: 'Display or share a QR code for easy access.', color: 'text-[#9333EA]', bg: 'bg-[#F5F3FF]' }
        ].map(opt => (
          <div
            key={opt.id}
            onClick={() => setMode(opt.id)}
            className="group bg-gradient-to-br from-white to-[#F9FAFB] border-2 border-[#E5E7EB] hover:border-[#F24A1D] rounded-xl p-6 cursor-pointer transition-all text-left"
          >
            <div className={`w-12 h-12 rounded-xl ${opt.bg} flex items-center justify-center ${opt.color} mb-4`}>
              <opt.icon size={24} />
            </div>
            <h3 className="text-[16px] font-medium text-[#1F2933] mb-2">{opt.title}</h3>
            <p className="text-sm text-[#6B7280] leading-relaxed">{opt.desc}</p>
          </div>
        ))}
      </div>
    );

    const AskFounders = () => (
      <div>
        <button onClick={() => setMode('menu')} className="text-[#6B7280] hover:text-[#1F2933] mb-6 flex items-center gap-2">
          <ArrowLeft size={16} /> Back to options
        </button>
        <div className="space-y-6">
          <Input label="Subject (optional)" placeholder="e.g., Review request for employee study" />
          <div>
            <label className="text-[16px] text-[#1F2933] font-normal mb-2 block">Message</label>
            <textarea
              className="w-full p-4 border border-[#D1D5DB] rounded-[10px] text-[16px] resize-none focus:outline-none focus:ring-2 focus:ring-[#F24A1D] focus:border-transparent"
              rows={6}
              placeholder="Share your question or request…"
            />
          </div>
          <Button className="w-full">Send message</Button>
        </div>
      </div>
    );

    // Simplified URL/QR views
    const CopyURL = () => (
      <div>
        <button onClick={() => setMode('menu')} className="text-[#6B7280] hover:text-[#1F2933] mb-6 flex items-center gap-2">
          <ArrowLeft size={16} /> Back to options
        </button>
        <div className="space-y-6">
          <div>
            <label className="text-[16px] text-[#1F2933] font-normal mb-2 block">Share link</label>
            <div className="flex gap-2">
              <input readOnly value="https://unravel.com/a/382923" className="flex-1 px-4 py-3 bg-[#F9FAFB] border border-[#D1D5DB] rounded-[10px] text-[#6B7280]" />
              <Button onClick={() => {}} icon={Copy}>Copy</Button>
            </div>
            <p className="text-sm text-[#6B7280] mt-2">Anyone with this link can start the interview.</p>
          </div>
          <div className="border-t border-[#E5E7EB] pt-6">
            <h3 className="text-[16px] text-[#1F2933] mb-4">Optional safeguards</h3>
            <div className="space-y-3">
              {['Require participant name or code', 'Limit to 50 responses'].map(l => (
                <label key={l} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#F24A1D] focus:ring-[#F24A1D]" />
                  <span className="text-[16px] text-[#1F2933]">{l}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    );

    return (
      <ModalWrapper onClose={() => setActiveModal(null)}>
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-[30px] text-[#1F2933] mb-3">Share this agent</h2>
            <p className="text-[16px] text-[#6B7280]">Choose how you want to distribute it.</p>
          </div>
          {mode === 'menu' && <Menu />}
          {mode === 'founders' && <AskFounders />}
          {mode === 'url' && <CopyURL />}
          {/* QR view omitted for brevity but follows same pattern */}
          {mode === 'qr' && <CopyURL />}
        </div>
      </ModalWrapper>
    );
  };

  // --- Main Layout Render ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6F7F8] to-white font-sans selection:bg-[#F24A1D] selection:text-white">
      <Sidebar />
      <div className="flex-1 md:ml-64 min-h-screen flex flex-col">
        <TopBar />

        <main className="flex-1 p-8 md:mt-16">
          {view === 'empty' && <EmptyState />}
          {view === 'list' && <AgentsList />}
          {view === 'setup-intro' && <VoiceSetupIntro />}
          {view === 'call' && <CallStudio />}
          {view === 'generating' && <GeneratingScreen />}
          {view === 'review' && <ReviewAgent />}
          {view === 'detail' && <AgentDetail />}
          {view === 'studies-list' && <StudiesList />}
          {view === 'study-detail' && <StudyDetail />}
        </main>
      </div>
      {/* Modals */}
      {activeModal === 'create' && <CreateModal />}
      {activeModal === 'end-call' && <EndCallModal />}
      {activeModal === 'share' && <ShareModal />}
    </div>
  );
};

export default App;

