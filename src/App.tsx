/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Play, 
  Check, 
  ArrowDown, 
  Star, 
  Gift, 
  Users, 
  BookOpen, 
  Zap, 
  LockOpen, 
  ShieldCheck, 
  ChevronDown,
  X,
  HardHat,
  FileText,
  Download,
  Headphones,
  Mail,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left font-bold text-gray-800 hover:bg-gray-50 transition text-sm sm:text-base cursor-pointer"
      >
        {question}
        <ChevronDown className={`text-gray-400 w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="p-4 pt-0 text-gray-600 text-sm">
          {answer}
        </div>
      )}
    </div>
  );
};

const VortexVSL: React.FC = () => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [showOverlay, setShowOverlay] = React.useState(true);
  const [progress, setProgress] = React.useState(0);
  const [showPauseIcon, setShowPauseIcon] = React.useState(false);

  const curvatura = 0.5;

  const handleFirstClick = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setShowOverlay(false);
    }
  };

  const togglePlay = () => {
    if (videoRef.current && !showOverlay) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setShowPauseIcon(false);
      } else {
        videoRef.current.pause();
        setShowPauseIcon(true);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      let progressoLogico = Math.pow((videoRef.current.currentTime / videoRef.current.duration), curvatura) * 100;
      if (progressoLogico > 100) progressoLogico = 100;
      setProgress(progressoLogico);
    }
  };

  const handleEnded = () => {
    setShowPauseIcon(false);
    setProgress(100);
  };

  return (
    <div id="vsl-container-9187" style={{ position: 'relative', width: '100%', maxWidth: '400px', margin: '20px auto', aspectRatio: '9/16', background: '#000', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.5)', fontFamily: 'sans-serif' }}>
      <video 
        ref={videoRef}
        id="vsl-video" 
        autoPlay 
        muted 
        playsInline 
        preload="auto"
        onClick={togglePlay} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
      >
        <source src="https://imgur.com/u20c05W.mp4" type="video/mp4" />
      </video>

      {showOverlay && (
        <div id="vsl-overlay" onClick={handleFirstClick} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 30 }}>
          <div style={{ background: '#10B981', color: 'white', padding: '15px 25px', borderRadius: '50px', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 4px 15px #10B98180' }}>
            🔊 CLIQUE PARA OUVIR
          </div>
        </div>
      )}

      {showPauseIcon && (
        <div id="pause-icon" onClick={togglePlay} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 20 }}>
          <div className="vortex-pulse-button" style={{ width: '80px', height: '80px', background: '#10B98166', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 0, height: 0, borderTop: '15px solid transparent', borderBottom: '15px solid transparent', borderLeft: '25px solid white', marginLeft: '5px' }}></div>
          </div>
        </div>
      )}

      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '12px', background: 'rgba(255,255,255,0.2)', zIndex: 25 }}>
        <div id="progress-bar" style={{ width: `${progress}%`, height: '100%', background: '#10B981', transition: 'width 0.1s linear' }}></div>
      </div>

      <style>{`
        @keyframes vortex-pulse-green {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 0.4; }
          100% { transform: scale(1); opacity: 0.8; }
        }
        .vortex-pulse-button { animation: vortex-pulse-green 2s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default function App() {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden">
      {/* Urgency Bar */}
      <div className="bg-black text-white py-2.5 px-4 text-center text-xs sm:text-sm font-bold w-full shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <span className="uppercase tracking-wide">ATENÇÃO: NÃO FECHE ESSA PÁGINA OU PERDERÁ O DESCONTO</span>
        </div>
      </div>

      {/* Wait Section (Discount Message) */}
      <section className="pt-10 pb-6 md:pt-16 md:pb-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 bg-red-50 text-red-500 font-bold text-sm mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path>
              <path d="M12 9v4"></path>
              <path d="M12 17h.01"></path>
            </svg>
            OFERTA EXCLUSIVA
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 md:mb-6 text-slate-900 tracking-tight">Espera! Não vá embora ainda</h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-tight">Antes de sair, liberamos uma oferta única do nosso pacote completo com desconto exclusivo. Mas é só agora!</p>
        </div>
      </section>

      {/* Premium Plan Card (7,90) */}
      <section id="pricing" className="bg-white pt-6 pb-12 px-4">
        <div className="max-w-md mx-auto">
          <div className="bg-[#F0FDF4] rounded-3xl shadow-2xl border-2 border-[#10B981] overflow-hidden relative flex flex-col items-center">
            <div className="bg-[#10B981] w-full text-center py-2 text-white font-black uppercase text-xs flex items-center justify-center gap-1.5">
              <Star className="w-3 h-3 fill-white" /> ÚLTIMA CHANCE - DESCONTO LIBERADO
            </div>
            <div className="p-8 flex flex-col items-center w-full">
              <h3 className="text-2xl font-black text-[#10B981] mb-1 uppercase text-center leading-tight">Plano Completo</h3>
              <p className="text-gray-500 text-sm mb-6 text-center">Acesso total a todas as dinâmicas + bônus</p>
              
              <div className="flex flex-col items-center mb-6">
                <span className="text-gray-400 line-through text-lg font-bold">R$ 27,00</span>
                <div className="flex items-start text-[#10B981] font-black leading-none">
                  <span className="text-2xl mt-2 mr-1">R$</span>
                  <span className="text-7xl tracking-tighter">7</span>
                  <span className="text-3xl mt-2">,90</span>
                </div>
              </div>

              <div className="w-full bg-[#EAB308] text-white font-black py-3 rounded-lg uppercase tracking-wide flex items-center justify-center gap-2 mb-6 text-lg">
                <Star className="w-4 h-4 fill-white" /> Acesso Vitalício
              </div>

              <div className="w-full mb-4 text-left">
                <div className="flex items-center gap-2 mb-3">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <Check className="w-4 h-4 text-white" strokeWidth={4} />
                  </div>
                  <h4 className="text-[#10B981] font-black text-sm sm:text-base leading-tight">+250 Dinâmicas de Segurança do Trabalho:</h4>
                </div>
                <ul className="space-y-1 text-gray-700 font-bold text-sm ml-8 list-disc">
                  <li>Prevenção de Acidentes</li>
                  <li>Uso de EPIs</li>
                  <li>Comportamento Seguro</li>
                  <li>Normas e Procedimentos (NRs)</li>
                  <li>Situações de Risco e Emergência</li>
                </ul>
              </div>

              <div className="w-full bg-white rounded-xl p-3 border border-[#DCFCE7] mb-4 text-left">
                <div className="flex items-center gap-2 mb-2 text-pink-500 font-bold text-xs uppercase">
                  <Gift className="w-3 h-3" />
                  Mais de R$ 97 reais em bônus GRÁTIS:
                </div>
                <ul className="space-y-1.5 text-gray-600 text-[11px] font-medium">
                  <li className="flex items-center gap-2">• Certificado de Conclusão</li>
                  <li className="flex items-center gap-2">• Quiz Interativo</li>
                  <li className="flex items-center gap-2">• Cartazes Prontos de SST</li>
                </ul>
              </div>

              <div className="w-full space-y-3 mb-6 text-left">
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <Users className="w-3 h-3 text-white" />
                  </div>
                  Para DDS, SIPAT e Treinamentos
                </div>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <BookOpen className="w-3 h-3 text-white" />
                  </div>
                  Alinhado às Normas de Segurança (NRs)
                </div>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <Zap className="w-3 h-3 text-white" />
                  </div>
                  Aplicação Imediata
                </div>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <Calendar className="w-3 h-3 text-white" />
                  </div>
                  Atualizações Mensais
                </div>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <LockOpen className="w-3 h-3 text-white" />
                  </div>
                  Materiais 100% Baixáveis
                </div>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <Users className="w-3 h-3 text-white" />
                  </div>
                  Suporte Rápido
                </div>
                <div className="flex items-center gap-2 text-[#10B981] font-bold text-xs sm:text-sm">
                  <div className="bg-[#10B981] rounded-full p-1 flex-shrink-0">
                    <ShieldCheck className="w-3 h-3 text-white" />
                  </div>
                  Garantia de 7 dias
                </div>
              </div>

              <button 
                onClick={() => (window as any).redirectWithParams('https://checkout.pagseguropay.shop/VCCL1O8SD02U')}
                className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-black py-4 rounded-xl uppercase tracking-wide transition shadow-lg animate-scale-pulse text-xl block text-center cursor-pointer mb-4"
              >
                QUERO COM DESCONTO
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="bg-white py-6 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.05)] p-6 text-center border border-gray-100">
          <div className="w-20 h-20 bg-[#F0FDF4] rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-10 h-10 text-[#10B981]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">Risco zero por 7 dias</h2>
          <p className="text-gray-600 text-sm sm:text-base mb-4">Você pode acessar o material e testar por 7 dias. Se não gostar, é só pedir o reembolso e recebe 100% do seu dinheiro de volta.</p>
          <p className="text-gray-400 font-bold text-xs sm:text-sm">Sem perguntas. Sem burocracia.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 text-center mb-8">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {[
              { q: "Como recebo o material?", a: "Você recebe acesso imediato no seu e-mail logo após a confirmação do pagamento." },
              { q: "Serve para qualquer tipo de empresa?", a: "Sim, pode ser aplicado em diferentes áreas, equipes e segmentos, independente do porte da empresa." },
              { q: "Preciso ter experiência?", a: "Não, o material é simples, explicativo e qualquer pessoa consegue aplicar mesmo sem experiência." },
              { q: "As atividades estão alinhadas às NRs?", a: "Sim, seguem as Normas Regulamentadoras e facilitam a aplicação prática no dia a dia." },
              { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia incondicional para pedir reembolso." }
            ].map((faq, i) => <FAQItem key={i} question={faq.q} answer={faq.a} />)}
          </div>
          
          <div className="mt-8 text-center">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToPricing}
              className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-black py-3.5 rounded-lg uppercase tracking-wide transition shadow-lg text-base sm:text-2xl animate-scale-pulse block cursor-pointer"
            >
              QUERO COM DESCONTO
            </motion.button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 text-center text-gray-500 text-xs sm:text-sm border-t border-gray-100">
        <p>© 2026 – Todos os direitos reservados.</p>
        <p>Este projeto é protegido por direitos autorais.</p>
      </footer>
    </div>
  );
}

