import React, { useState } from 'react';
import { 
  MessageSquare, 
  GitBranch, 
  Globe, 
  Users, 
  Play, 
  Search, 
  Settings, 
  Clock,
  ThumbsUp,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';

// --- Definição dos Temas (Claro e Escuro) ---

const THEMES = {
  dark: {
    name: 'dark',
    bg: "bg-slate-900", // Midnight Blue
    sidebar: "bg-slate-900/50 border-white/5",
    glass: "bg-white/10 backdrop-blur-md border border-white/10 shadow-xl",
    glassHover: "hover:bg-white/20 transition-all duration-300",
    text: "text-slate-100",
    textMuted: "text-slate-400",
    border: "border-white/10",
    inputBg: "bg-transparent",
    inputPlaceholder: "placeholder-slate-500",
    
    // Cores dos nós (Dark Mode)
    nodeStart: "bg-emerald-500/20 text-emerald-200 border-emerald-500/30",
    nodeAction: "bg-teal-500/20 text-teal-200 border-teal-500/30",
    nodeDecision: "bg-rose-500/20 text-rose-200 border-rose-500/30",
    nodeEnd: "bg-indigo-500/20 text-indigo-200 border-indigo-500/30",
    
    chatUser: "bg-indigo-600/80 text-white",
    chatElo: "bg-white/10 text-slate-100 border-white/5",
    
    gridColor: "#6366f1", // Cor do grid de fundo
    gridOpacity: 0.1,
  },
  light: {
    name: 'light',
    bg: "bg-[#F8F9FA]", // Fundo muito claro, quase branco (Off-White)
    sidebar: "bg-white border-slate-200 shadow-sm",
    glass: "bg-white backdrop-blur-md border border-slate-100 shadow-xl shadow-slate-200/50",
    glassHover: "hover:bg-slate-50 transition-all duration-300",
    text: "text-slate-800",
    textMuted: "text-slate-500",
    border: "border-slate-200",
    inputBg: "bg-slate-100",
    inputPlaceholder: "placeholder-slate-400",
    
    // Cores dos nós (Light Mode - Estilo da Imagem)
    // Sólidos e vibrantes com texto branco ou muito escuro para contraste
    nodeStart: "bg-emerald-500 text-white border-emerald-600 shadow-md shadow-emerald-200",
    nodeAction: "bg-white text-slate-700 border-l-4 border-l-orange-400 shadow-md", // Estilo cartão branco com detalhe laranja
    nodeDecision: "bg-indigo-600 text-white border-indigo-700 shadow-md shadow-indigo-200", // Roxo sólido
    nodeEnd: "bg-slate-800 text-white border-slate-900 shadow-md",

    chatUser: "bg-indigo-600 text-white shadow-md shadow-indigo-200",
    chatElo: "bg-white text-slate-700 border-slate-100 shadow-sm",
    
    gridColor: "#cbd5e1", // Slate-300
    gridOpacity: 0.4,
  }
};

const COMMON_STYLES = {
  button: "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 text-white transition-all rounded-xl",
};

// Componente do Chat com o Elo
const EloChat = ({ onAddNode, step, theme }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'elo', text: 'Olá! Sou o Elo. Qual processo vamos mapear hoje na sua unidade de RH?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = (text, sender) => {
    const newMsg = { id: Date.now(), sender, text };
    setMessages(prev => [...prev, newMsg]);
  };

  const handleOption = (optionText, nextStepNodes) => {
    addMessage(optionText, 'user');
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      
      // Lógica simples de roteiro para a demo
      if (step === 0) {
        addMessage('Perfeito. O que inicia esse processo? Um e-mail, um formulário ou uma data?', 'elo');
        onAddNode({ title: 'Início', type: 'start', desc: 'Gatilho de entrada' });
      } else if (step === 1) {
        addMessage('Entendido. Após o formulário chegar, quem é o primeiro a analisar?', 'elo');
        onAddNode({ title: 'Triagem Inicial', type: 'decision', desc: 'Verificação automática' });
      } else if (step === 2) {
        addMessage('Certo. E se a documentação estiver incompleta, o que acontece?', 'elo');
        onAddNode({ title: 'Análise Técnica', type: 'action', desc: 'Avaliação humana' });
      } else {
        addMessage('Processo desenhado! Quer publicar na Ágora ou salvar como rascunho?', 'elo');
        onAddNode({ title: 'Contratação', type: 'end', desc: 'Processo finalizado' });
      }
    }, 1200);
  };

  const options = [
    { step: 0, label: "Admissão de novos funcionários" },
    { step: 1, label: "Chega por formulário digital" },
    { step: 2, label: "O analista de RH verifica" },
    { step: 3, label: "Notificar candidato para reenvio" },
  ];

  const currentOption = options.find(o => o.step === step);

  return (
    <div className={`flex flex-col h-full ${theme.text}`}>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed border border-transparent shadow-sm ${
              msg.sender === 'user' 
                ? `${theme.chatUser} rounded-br-none` 
                : `${theme.chatElo} rounded-bl-none`
            }`}>
              {msg.sender === 'elo' && <div className="text-xs font-bold text-teal-500 mb-1 flex items-center gap-1"><MessageSquare size={10}/> Elo AI</div>}
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className={`${theme.chatElo} p-4 rounded-2xl rounded-bl-none flex space-x-1 items-center border border-transparent shadow-sm`}>
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
        )}
      </div>
      
      <div className={`p-4 border-t ${theme.border} ${theme.name === 'dark' ? 'bg-white/5' : 'bg-white'}`}>
        {currentOption ? (
          <button 
            onClick={() => handleOption(currentOption.label)}
            className={`w-full py-3 px-4 flex items-center justify-between group ${COMMON_STYLES.button}`}
          >
            <span>{currentOption.label}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <div className={`text-center text-sm ${theme.textMuted} italic`}>O fluxo básico foi concluído.</div>
        )}
      </div>
    </div>
  );
};

// Componente Visual do Fluxograma
const FlowCanvas = ({ nodes, version, theme }) => {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center p-10">
      {/* Background Grid */}
      <div className="absolute inset-0 transition-opacity duration-500" 
           style={{ 
             opacity: theme.gridOpacity,
             backgroundImage: `radial-gradient(circle, ${theme.gridColor} 1px, transparent 1px)`, 
             backgroundSize: '24px 24px' 
           }}>
      </div>

      {/* Nodes Container */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md transition-all duration-500">
        {nodes.map((node, index) => {
          // Determina o estilo do nó baseado no tipo e no tema
          let nodeStyle = theme.nodeAction;
          if (node.type === 'start') nodeStyle = theme.nodeStart;
          if (node.type === 'decision') nodeStyle = theme.nodeDecision;
          if (node.type === 'end') nodeStyle = theme.nodeEnd;

          return (
            <React.Fragment key={index}>
              {/* Linha de conexão desenhada */}
              {index > 0 && (
                <div className={`h-10 w-0.5 ${theme.name === 'dark' ? 'bg-indigo-500/50' : 'bg-slate-300'}`}></div>
              )}
              
              {/* O Nó (Card) */}
              <div 
                className={`relative group min-w-[200px] p-4 rounded-2xl border cursor-pointer transition-all duration-300 hover:scale-105 ${nodeStyle}`}
              >
                <div className="flex flex-col items-center text-center">
                  <h4 className="font-bold text-sm">{node.title}</h4>
                  <p className={`text-xs mt-1 ${theme.name === 'light' && node.type === 'action' ? 'text-slate-500' : 'opacity-80'}`}>{node.desc}</p>
                </div>
                
                {version === 2 && index === 1 && (
                  <span className="absolute -top-2 -right-2 text-[10px] bg-rose-500 text-white px-2 py-0.5 rounded-full shadow-sm border border-white">Editado</span>
                )}

                {/* Post-it simulado (Feedback) */}
                <div className="absolute -right-16 top-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <div className="bg-[#FFF8C5] text-slate-800 p-2 rounded-br-2xl rounded-tl-2xl shadow-lg text-[10px] w-28 -rotate-2 border border-yellow-200">
                    <strong>@Ana:</strong> Podemos automatizar esta etapa?
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
        
        {nodes.length === 0 && (
          <div className={`${theme.textMuted} text-center mt-20 flex flex-col items-center`}>
            <div className={`w-16 h-16 rounded-full ${theme.name === 'dark' ? 'bg-white/5' : 'bg-slate-100'} flex items-center justify-center mb-4`}>
              <Play className="w-6 h-6 opacity-50" />
            </div>
            <p>Converse com o Elo para começar...</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Componente da Ágora (Comunidade)
const AgoraView = ({ theme }) => {
  const [comparing, setComparing] = useState(null);

  const cards = [
    { id: 1, org: "CRH", process: "Reembolso de Despesas", tags: ["Servidores", "Eventos"], upvotes: 1240, color: "bg-purple-600" },
    { id: 2, org: "DIMO", process: "Compra de Insumos", tags: ["Contratação", "Saúde"], upvotes: 850, color: "bg-blue-600" },
    { id: 3, org: "COINFO", process: "Empréstimo de Equipamento", tags: ["Suporte", "Logística"], upvotes: 2100, color: "bg-blue-400" },
  ];

  return (
    <div className="p-8 w-full h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className={`text-3xl font-bold ${theme.text} mb-2`}>Ágora</h2>
          <p className={theme.textMuted}>Explore e compare processos de organizações públicas e privadas.</p>
        </div>
        <div className={`flex items-center px-4 py-2 rounded-lg ${theme.glass}`}>
          <Search className={`w-5 h-5 ${theme.textMuted} mr-2`} />
          <input type="text" placeholder="Buscar processos..." className={`bg-transparent border-none focus:outline-none ${theme.text} ${theme.inputPlaceholder}`} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map(card => (
          <div key={card.id} className={`group relative p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${theme.glass} ${theme.glassHover} ${theme.border}`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-full ${card.color} flex items-center justify-center text-white font-bold text-xs shadow-md`}>
                {card.org.substring(0, 2).toUpperCase()}
              </div>
              <div className={`flex items-center space-x-1 text-xs ${theme.textMuted}`}>
                <ThumbsUp className="w-3 h-3" />
                <span>{card.upvotes}</span>
              </div>
            </div>
            
            <h3 className={`text-lg font-bold ${theme.text} mb-1`}>{card.process}</h3>
            <p className="text-sm text-indigo-500 mb-4 font-medium">{card.org}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {card.tags.map(tag => (
                <span key={tag} className={`px-2 py-1 rounded-md ${theme.name === 'dark' ? 'bg-white/5' : 'bg-slate-100'} text-xs ${theme.textMuted} border ${theme.border}`}>
                  {tag}
                </span>
              ))}
            </div>

            <button 
              onClick={() => setComparing(comparing === card.id ? null : card.id)}
              className="w-full py-2 rounded-lg border border-indigo-500/30 text-indigo-500 text-sm hover:bg-indigo-500/5 transition-colors flex items-center justify-center gap-2 font-medium"
            >
              {comparing === card.id ? "Fechando..." : "Comparar Processo"}
              <GitBranch className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente Principal
export default function BPMGovApp() {
  const [activeTab, setActiveTab] = useState('editor');
  const [nodes, setNodes] = useState([]);
  const [step, setStep] = useState(0);
  const [version, setVersion] = useState(1);
  // IMPORTANTE: Default agora é FALSE (Modo Claro) para corresponder à sua imagem
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Seleciona o tema atual baseado no estado
  const theme = isDarkMode ? THEMES.dark : THEMES.light;

  const handleAddNode = (node) => {
    setNodes(prev => [...prev, node]);
    setStep(prev => prev + 1);
  };

  return (
    <div className={`flex h-screen w-full overflow-hidden ${theme.bg} transition-colors duration-500 font-sans selection:bg-indigo-500/30`}>
      
      {/* Sidebar de Navegação */}
      <nav className={`w-20 flex flex-col items-center py-8 border-r ${theme.sidebar} z-20 transition-colors duration-500`}>
        <div className="w-10 h-10 bg-indigo-600 rounded-xl mb-10 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
          <span className="font-bold text-white">K</span>
        </div>
        
        <div className="flex flex-col space-y-8 w-full flex-1">
          <NavIcon icon={GitBranch} active={activeTab === 'editor'} onClick={() => setActiveTab('editor')} label="Editor" theme={theme} />
          <NavIcon icon={Globe} active={activeTab === 'agora'} onClick={() => setActiveTab('agora')} label="Ágora" theme={theme} />
          <NavIcon icon={Users} active={false} label="Equipe" theme={theme} onClick={() => setActiveTab('editor')}/>
          <NavIcon icon={Settings} active={false} label="Ajustes" theme={theme} onClick={() => setActiveTab('editor')}/>
        </div>

        {/* Toggle Dark/Light Mode */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`p-3 rounded-xl transition-all duration-300 ${theme.textMuted} hover:${theme.text} hover:bg-black/5 dark:hover:bg-white/10 mb-4`}
          title={isDarkMode ? "Mudar para Claro" : "Mudar para Escuro"}
        >
          {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>
      </nav>

      {/* Conteúdo Principal */}
      <main className="flex-1 relative flex overflow-hidden">
        
        {activeTab === 'editor' ? (
          <>
            {/* Coluna da Esquerda: O Assistente Elo */}
            <div className={`w-[400px] flex flex-col border-r ${theme.border} relative z-10 transition-all duration-500 ${isDarkMode ? '' : 'bg-white'}`}>
              <div className={`p-6 border-b ${theme.border} flex justify-between items-center`}>
                <h2 className={`text-xl font-bold ${theme.text} flex items-center gap-2`}>
                  <MessageSquare className="w-5 h-5 text-indigo-500" />
                  BPMGov
                </h2>
                <span className="text-xs px-2 py-1 rounded bg-teal-50 text-teal-600 border border-teal-100 font-medium">Online</span>
              </div>
              <div className="flex-1 overflow-hidden relative">
                <EloChat onAddNode={handleAddNode} step={step} theme={theme} />
              </div>
            </div>

            {/* Coluna da Direita: O Canvas Infinito */}
            <div className="flex-1 relative flex flex-col">
              {/* Header do Canvas */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20 pointer-events-none">
                <div className="pointer-events-auto">
                  <h1 className={`text-2xl font-bold ${theme.text}`}>Admissão de Funcionários</h1>
                  <p className={`${theme.textMuted} text-sm flex items-center gap-2`}>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Versão Oficial 1.0
                  </p>
                </div>
                <div className="flex gap-2 pointer-events-auto">
                  <button className={`px-4 py-2 rounded-lg text-sm font-medium ${theme.glass} hover:bg-black/5 ${theme.text} flex items-center gap-2 transition-colors`} onClick={() => setActiveTab('agora')} >
                    <Users className="w-4 h-4" />
                    Colaborar
                  </button>
                  <button className={`px-4 py-2 rounded-lg text-sm font-medium ${COMMON_STYLES.button}`} onClick={() => setActiveTab('agora')} >
                    Publicar
                  </button>
                </div>
              </div>

              {/* Área do Fluxograma */}
              <div className={`flex-1 ${isDarkMode ? 'bg-slate-900/50' : 'bg-[#F3F4F6]'}`}>
                <FlowCanvas nodes={nodes} version={version} theme={theme} />
              </div>

              {/* Controle de Versão (Living Archive) */}
              <div className={`h-16 border-t ${theme.border} ${theme.glass} flex items-center px-6 gap-6 z-20`}>
                <div className={`text-xs font-bold ${theme.textMuted} uppercase tracking-wider flex items-center gap-2`}>
                  <Clock className="w-4 h-4" />
                  Linha do Tempo
                </div>
                <div className="flex-1 relative h-1 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center">
                  <div 
                    className={`absolute h-full bg-indigo-600 rounded-full transition-all duration-300`} 
                    style={{ width: version === 1 ? '50%' : '100%' }}
                  ></div>
                  
                  {/* Ponto Versão 1 */}
                  <button 
                    onClick={() => setVersion(1)}
                    className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all ${
                      version === 1 ? 'bg-indigo-600 border-white scale-125 shadow-sm' : 'bg-slate-200 dark:bg-slate-800 border-slate-400 dark:border-slate-600'
                    }`}
                  >
                  </button>
                   <div className={`absolute top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold ${theme.textMuted} whitespace-nowrap`}>V 1.0 (Nov)</div>

                  {/* Ponto Versão 2 */}
                  <button 
                    onClick={() => setVersion(2)}
                    className={`absolute right-0 w-4 h-4 rounded-full border-2 transition-all ${
                      version === 2 ? 'bg-indigo-600 border-white scale-125 shadow-sm' : 'bg-slate-200 dark:bg-slate-800 border-slate-400 dark:border-slate-600'
                    }`}
                  >
                  </button>
                   <div className={`absolute top-4 right-0 translate-x-1/2 text-[10px] ${theme.textMuted} whitespace-nowrap`}>V 2.0 (Draft)</div>
                </div>
                <div className={`w-32 text-right text-xs ${theme.textMuted}`}>
                  {version === 1 ? "Visualizando Atual" : "Editando Rascunho"}
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Visualização da Ágora */
          <AgoraView theme={theme} />
        )}
      </main>
    </div>
  );
}

// Sub-componente para Ícones da Navbar
const NavIcon = ({ icon: Icon, active, onClick, label, theme }) => (
  <button 
    onClick={onClick}
    className={`relative group p-3 rounded-xl transition-all duration-300 ${
      active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' : `${theme.textMuted} hover:bg-black/5 dark:hover:bg-white/5 hover:${theme.text}`
    }`}
  >
    <Icon className="w-6 h-6" />
    <span className={`absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10 z-50`}>
      {label}
    </span>
  </button>
);

