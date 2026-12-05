"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Smartphone, 
  Monitor, 
  Cpu, 
  Globe, 
  ArrowRight, 
  ChevronRight,
  CheckCircle2,
  PhoneCall,
  Zap,
  TrendingUp,
  Fingerprint
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5500000000000?text=Ol%C3%A1%2C%20vi%20o%20site%20da%20N%C3%98R4C%20e%20quero%20vender%20mais%2C%20gostaria%20de%20falar%20com%20um%20especialista.";

const SOLUTIONS = [
  {
    id: "nfc",
    title: "CARDÁPIO DIGITAL + NFC",
    subtitle: "O fim do cardápio de papel.",
    desc: "O cliente encosta o celular na mesa e o menu abre na hora. Sem aplicativos, sem espera. Uma experiência premium que moderniza o seu atendimento e acelera os pedidos.",
    icon: Smartphone,
    tag: "Tecnologia Física"
  },
  {
    id: "web",
    title: "SITES & LANDING PAGES",
    subtitle: "Autoridade que converte.",
    desc: "Sua empresa precisa ser encontrada no Google e transmitir confiança em 3 segundos. Criamos sites institucionais e páginas de vendas velozes, bonitos e otimizados para gerar lucro.",
    icon: Monitor,
    tag: "Presença Digital"
  },
  {
    id: "automacao",
    title: "AUTOMAÇÕES & SISTEMAS",
    subtitle: "Sua empresa no piloto automático.",
    desc: "Chega de perder tempo respondendo as mesmas perguntas ou preenchendo planilhas. Criamos robôs e integrações que fazem o trabalho pesado enquanto você foca em crescer.",
    icon: Cpu,
    tag: "Eficiência"
  },
  {
    id: "solucoes",
    title: "SOLUÇÕES SOB MEDIDA",
    subtitle: "Se você pode imaginar, nós podemos codar.",
    desc: "Precisa de um portal para clientes, um e-commerce ou uma ferramenta interna? Desenvolvemos software personalizado para resolver o gargalo exato do seu negócio.",
    icon: Globe,
    tag: "Desenvolvimento"
  }
];

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitoramento de scroll seguro para o AppShell
  useEffect(() => {
    const handleScroll = () => {
      const mainEl = document.querySelector("main");
      const currentScroll = mainEl ? mainEl.scrollTop : window.scrollY;
      
      // Calcula o progresso do efeito 3D nos primeiros 600px de rolagem
      const progress = Math.min(currentScroll / 600, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    const mainEl = document.querySelector("main");
    if (mainEl) mainEl.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (mainEl) mainEl.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ============================================
  // EFEITO 3D DO PLANETA (Baseado no Scroll)
  // ============================================
  const planetScale = 1 + (scrollProgress * 0.15); // Aumenta até 15%
  const planetRotate = scrollProgress * 15; // Inclina até 15 graus
  const planetY = scrollProgress * 80; // Move 80px para baixo
  const planetOpacity = 1 - (scrollProgress * 0.5); // Fica um pouco transparente para não atrapalhar o texto

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#ff0000] selection:text-white font-sans overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto rounded-full border border-white/10 bg-black/40 backdrop-blur-xl px-6 py-3 flex items-center justify-between shadow-2xl">
          <Link href="/landing" className="text-xl font-black tracking-tighter text-white">NØR4C</Link>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest text-gray-400">
            <Link href="#inicio" className="hover:text-white transition-colors">INÍCIO</Link>
            <Link href="#solucoes" className="hover:text-white transition-colors">SOLUÇÕES</Link>
            <Link href="#resultados" className="hover:text-white transition-colors">RESULTADOS</Link>
            <Link href="#contato" className="hover:text-white transition-colors">CONTATO</Link>
          </div>
          <Link href="/login" className="bg-white text-black hover:bg-gray-200 transition-all px-5 py-2 rounded-full text-xs font-bold flex items-center gap-2">
            ACESSAR PLATAFORMA <ChevronRight size={14} />
          </Link>
        </div>
      </nav>

      {/* HERO SECTION - IMERSÃO 3D */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
        
        {/* PLANETA TERRA (Animação 3D) */}
        <div 
          className="absolute bottom-0 left-0 w-full h-[70vh] z-0 pointer-events-none transition-transform duration-75 ease-out flex justify-center items-end"
          style={{ 
            transform: `translateY(${planetY}px) scale(${planetScale}) rotateX(${planetRotate}deg)`,
            perspective: "1200px",
            transformOrigin: "bottom center",
            opacity: planetOpacity
          }}
        >
          {/* Imagem do Planeta (Fundo Transparente) */}
          <img 
            src="/planeta.png" 
            alt="Planeta Terra NØR4C" 
            className="w-[150vw] md:w-[1200px] max-w-none object-contain object-bottom"
          />
          
          {/* Brilho Vermelho intensificado no topo do planeta */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100%] h-[200px] bg-[#ff0000]/20 blur-[120px] rounded-full mix-blend-screen"></div>
          
          {/* Sombra para fundir a base do planeta com o fundo preto do site */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
        </div>

        {/* CONTEÚDO DO HERO */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 mt-10 md:mt-20">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* LOGO NØR4C METÁLICO (Sua Imagem) */}
            <div className="relative mb-6">
              <img 
                src="/n0r4c.png" 
                alt="Logo NØR4C" 
                className="w-[85vw] max-w-[700px] md:max-w-[900px] object-contain drop-shadow-[0_0_40px_rgba(255,0,0,0.5)]"
              />
            </div>

            <p className="text-gray-400 text-xs md:text-sm tracking-[0.4em] font-light uppercase mb-8">
              Technology without boundaries
            </p>

            {/* Headline Persuasiva */}
            <h2 className="text-3xl md:text-5xl font-light text-gray-200 max-w-3xl mb-6 leading-tight">
              Se o seu cliente não te encontra, <br className="hidden md:block"/>
              <span className="font-bold text-white">ele compra do seu concorrente.</span>
            </h2>

            <p className="text-gray-400 max-w-xl text-base md:text-lg mb-10 font-light">
              Nós criamos sites, cardápios NFC e automações para posicionar sua empresa no topo e transformar visitantes em vendas.
            </p>
            
            {/* Botões CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-[#ff0000] hover:bg-red-700 text-white shadow-[0_0_30px_rgba(255,0,0,0.5)] transition-all px-8 py-4 rounded-full text-sm font-bold tracking-wider flex items-center justify-center gap-2"
              >
                QUERO VENDER MAIS <ArrowRight size={18} />
              </a>
              <Link 
                href="#solucoes" 
                className="border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all px-8 py-4 rounded-full text-sm font-semibold tracking-wider flex items-center justify-center gap-2"
              >
                CONHECER SOLUÇÕES
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROVA SOCIAL / DORES */}
      <section className="relative py-20 border-y border-white/5 bg-[#0a0a0a] z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-4">
            <TrendingUp className="text-[#ff0000]" size={32} />
            <div>
              <p className="text-xl font-bold text-white">+ Visibilidade</p>
              <p className="text-sm text-gray-500">Apareça no Google</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Zap className="text-[#ff0000]" size={32} />
            <div>
              <p className="text-xl font-bold text-white">+ Rápido</p>
              <p className="text-sm text-gray-500">Cardápios via NFC</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Fingerprint className="text-[#ff0000]" size={32} />
            <div>
              <p className="text-xl font-bold text-white">- Burocracia</p>
              <p className="text-sm text-gray-500">Tudo automatizado</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="solucoes" className="relative py-32 px-6 z-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="mb-20 text-center"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Nossas Soluções.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Não entregamos apenas código. Entregamos ferramentas para o seu negócio lucrar mais.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOLUTIONS.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative p-8 md:p-10 rounded-3xl border border-white/5 bg-[#0a0a0a] hover:bg-[#111] hover:border-[#ff0000]/30 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff0000]/5 rounded-full blur-[80px] group-hover:bg-[#ff0000]/10 transition-all"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:text-[#ff0000] transition-colors">
                      <item.icon size={28} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-[#ff0000] bg-[#ff0000]/10 px-3 py-1 rounded-full uppercase">
                      {item.tag}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-1 tracking-tight text-white">{item.title}</h3>
                  <p className="text-sm font-medium text-gray-300 mb-4">{item.subtitle}</p>
                  <p className="text-gray-500 leading-relaxed mb-8 flex-1">{item.desc}</p>
                  
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-[#ff0000] transition-colors">
                    Quero essa solução <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO DE IMPACTO / RESULTADOS */}
      <section id="resultados" className="relative py-32 px-6 border-t border-white/5 bg-[#020202] z-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              O jogo mudou. <br/>
              <span className="text-[#ff0000]">Ou você é visto, ou é esquecido.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              O comportamento do consumidor mudou. Hoje, 8 em cada 10 clientes pesquisam no celular antes de comprar. Se a sua empresa não tem uma presença digital forte e rápida, você está perdendo dinheiro todos os dias.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Sites lentos e feios afastam clientes.", 
                "Cardápios de papel sujam e ficam desatualizados.", 
                "Processos manuais custam o tempo precioso da sua equipe."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle2 size={20} className="text-[#ff0000] shrink-0 mt-0.5" /> 
                  {text}
                </li>
              ))}
            </ul>
            <div className="p-6 border border-[#ff0000]/20 bg-[#ff0000]/5 rounded-2xl">
              <p className="text-white font-medium italic">
                "A NØR4C resolve esses problemas com tecnologia de ponta. Nós digitalizamos o seu negócio para ele escalar."
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 w-full max-w-lg">
            <div className="relative p-2 rounded-3xl bg-gradient-to-b from-white/10 to-transparent">
              <div className="bg-[#0a0a0a] rounded-2xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff0000]"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                    <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">status: online</span>
                </div>
                
                <div className="space-y-4">
                  <div className="h-4 w-1/3 bg-white/10 rounded-full"></div>
                  <div className="h-2 w-full bg-white/5 rounded-full"></div>
                  <div className="h-2 w-5/6 bg-white/5 rounded-full"></div>
                  <div className="h-2 w-4/6 bg-white/5 rounded-full"></div>
                  
                  <div className="mt-8 p-4 border border-white/10 rounded-xl bg-white/[0.02] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#ff0000]/20 flex items-center justify-center">
                        <Smartphone size={20} className="text-[#ff0000]" />
                      </div>
                      <div>
                        <div className="h-2 w-20 bg-white/20 rounded-full mb-2"></div>
                        <div className="h-2 w-12 bg-white/10 rounded-full"></div>
                      </div>
                    </div>
                    <CheckCircle2 className="text-[#ff0000]" size={20} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" className="relative py-32 px-6 z-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden bg-[#0a0a0a] border border-white/10 shadow-[0_0_100px_rgba(255,0,0,0.1)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[2px] bg-gradient-to-r from-transparent via-[#ff0000] to-transparent"></div>
          
          <h2 className="relative z-10 text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">
            PRONTO PARA DOMINAR <br className="hidden md:block"/> O SEU MERCADO?
          </h2>
          
          <p className="relative z-10 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Não deixe para amanhã. Dê o próximo passo para digitalizar o seu negócio e comece a colher resultados hoje.
          </p>
          
          <a 
            href={WHATSAPP_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="relative z-10 inline-flex items-center justify-center gap-2 bg-[#ff0000] hover:bg-red-700 text-white shadow-[0_0_40px_rgba(255,0,0,0.5)] hover:shadow-[0_0_60px_rgba(255,0,0,0.7)] transition-all px-10 py-5 rounded-full text-sm md:text-base font-bold tracking-wider uppercase group"
          >
            <PhoneCall size={20} className="group-hover:rotate-12 transition-transform" />
            FALAR COM UM ESPECIALISTA AGORA
          </a>
          
          <p className="relative z-10 text-gray-500 text-sm mt-6">
            Atendimento rápido e sem compromisso.
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-6 bg-[#020202] border-t border-white/5 z-20 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <img src="/n0r4c.png" alt="NØR4C" className="h-6 w-auto opacity-70" />
            <span className="text-gray-600 text-xs">© {new Date().getFullYear()} Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-400 font-medium">
            <Link href="/termos" className="hover:text-white transition-colors">Termos</Link>
            <Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
            <Link href="/login" className="text-[#ff0000] hover:text-white transition-colors font-bold flex items-center gap-1">
              ACESSAR PLATAFORMA <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </footer>
      
    </div>
  );
}