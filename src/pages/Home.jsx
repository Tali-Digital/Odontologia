import React, { useState, useEffect, useRef } from 'react';

function Home() {
  const [zoomIndex, setZoomIndex] = useState(null);

  // Lógica do Carrossel (Arrastar e Autoplay)
  const carouselRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragMoved, setDragMoved] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollAcc = useRef(0);

  useEffect(() => {
    let animationId;
    const scroll = () => {
      if (carouselRef.current && !isDragging) {
        const { scrollLeft, scrollWidth } = carouselRef.current;
        if (scrollLeft >= scrollWidth / 2) {
           carouselRef.current.scrollLeft = 0;
           scrollAcc.current = 0;
        } else {
           scrollAcc.current += 1.5; // Acumula o valor fracionado (Velocidade 3x maior)
           if (scrollAcc.current >= 1) {
             carouselRef.current.scrollLeft += Math.floor(scrollAcc.current);
             scrollAcc.current -= Math.floor(scrollAcc.current);
           }
        }
      }
      animationId = requestAnimationFrame(scroll);
    };
    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragMoved(false);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };
  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setDragMoved(true);
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const totalImages = 17;
  const nextZoom = (e) => { e.stopPropagation(); setZoomIndex(prev => prev >= totalImages ? 1 : prev + 1); };
  const prevZoom = (e) => { e.stopPropagation(); setZoomIndex(prev => prev <= 1 ? totalImages : prev - 1); };

  return (
    <>
      {zoomIndex && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'zoom-out'
        }} onClick={() => setZoomIndex(null)}>
          <button onClick={prevZoom} style={{ position: 'absolute', left: '20px', background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', borderRadius: '50%', width: '50px', height: '50px', fontSize: '24px', cursor: 'pointer', zIndex: 10001, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
          <img src={`/depoimentos/Resultado (${zoomIndex}).webp`} alt={`Zoom ${zoomIndex}`} style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain', borderRadius: '12px' }} />
          <button onClick={nextZoom} style={{ position: 'absolute', right: '20px', background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', borderRadius: '50%', width: '50px', height: '50px', fontSize: '24px', cursor: 'pointer', zIndex: 10001, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>→</button>
        </div>
      )}

      {/* Hero Section */}
      <header id="home" className="radial-glow grid-bg" style={{ 
        background: 'linear-gradient(to bottom, #01030d 0%, #060b17 60%, var(--bg-dark) 100%)',
        position: 'relative',
        overflow: 'hidden',
        paddingBottom: '80px' /* Aumenta a distância para a base */
      }}>
        <div className="container tali-hero-container" style={{
          paddingTop: '160px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '2rem',
          minHeight: '90vh',
          position: 'relative',
          zIndex: 2
        }}>
          <div className="fade-up" style={{ flex: '1 1 45%' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Aumente o <span className="text-gradient">Faturamento</span> da sua Clínica Odontológica</h1>
          <p style={{ marginBottom: '2.5rem', fontSize: '1.25rem' }}>
            Nossa missão é garantir que sua clínica não dependa mais apenas de indicações e se mantenha 100% atualizada diante das mudanças do mercado.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="tali-cta-button" style={{ margin: 0, padding: '16px 28px' }}>
              <span className="tali-cta-button-icon">✦</span>
              <span className="tali-cta-button-text" style={{ fontSize: '17px' }}>Quero escalar minha clínica agora</span>
              <span className="tali-cta-button-arrow">›</span>
            </a>
            <a href="#erros" className="hero-outline-btn" style={{ padding: '12px 24px', fontSize: '15px' }}>Ver os 7 Erros Comuns</a>
          </div>
        </div>
          <div className="fade-up delay-1" style={{ flex: '1 1 55%', position: 'relative', display: 'flex', justifyContent: 'center' }}>
          
          <div style={{ position: 'relative', width: '100%', maxWidth: '750px' }}> {/* Aumenta a imagem (era 600px) */}
            
            {/* Efeito de Luz (Glow) Atrás da Imagem */}
            <div style={{
              position: 'absolute',
              top: '40%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '80%',
              height: '80%',
              background: 'radial-gradient(circle, rgba(112, 99, 255, 0.45) 0%, rgba(0, 213, 255, 0.15) 50%, transparent 80%)',
              filter: 'blur(60px)',
              zIndex: 0,
              pointerEvents: 'none'
            }}></div>

            <img src="/banner-hero-v3.webp" alt="Método TALÍ - Consultoria para Clínicas" style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              position: 'relative',
              zIndex: 1,
            }} />
          </div>

          {/* Floating Card */}
          <div className="card tali-roi-card" style={{
            position: 'absolute',
            bottom: '10px',
            padding: '1.5rem',
            zIndex: 3,
          }}>
            <h4 className="text-gradient" style={{ marginBottom: '0.2rem' }}>ROI Médio</h4>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>50x +</div>
          </div>
        </div>
        </div>
      </header>

      {/* Purpose Section */}
      <section style={{ background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <h2 className="fade-up">O que mais faturamento traz?</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '1rem'
          }}>
            <div className="card fade-up delay-1">
              <div className="icon-bubble" style={{ marginBottom: '1.5rem' }}>👨‍👩‍👧‍👦</div>
              <h3 className="text-gradient" style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Mais tempo para a família</h3>
              <p>Poder viajar mais, estar presente de corpo e alma, qualidade de vida e mais hobbies.</p>
            </div>
            <div className="card fade-up delay-2">
              <div className="icon-bubble" style={{ marginBottom: '1.5rem' }}>🧘‍♂️</div>
              <h3 className="text-gradient" style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Mais paz de espírito</h3>
              <p>Dormir tranquilo, segurança para o futuro e tomar decisões sem pressão ou dívidas.</p>
            </div>
            <div className="card fade-up delay-3">
              <div className="icon-bubble" style={{ marginBottom: '1.5rem' }}>🏥</div>
              <h3 className="text-gradient" style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Mais investimento na clínica</h3>
              <p>Equipamentos de última geração, melhores profissionais e conforto para o paciente.</p>
            </div>
          </div>
        </div>
      </section>

            {/* Seção Diferenciação / Posicionamento */}
      <section className="tali-diff-section">
        <div className="container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="tali-diff-title fade-up delay-1" style={{ margin: '0 auto 22px' }}>
            Sua clínica não pode parecer
            <span>só mais uma.</span>
          </h2>

          <p className="tali-diff-description fade-up delay-2" style={{ margin: '0 auto' }}>
            No digital, o paciente compara antes de chamar. Se a sua clínica não transmite clareza,
            confiança e valor logo no primeiro contato, ela entra no mesmo grupo de todas as outras.
          </p>
        </div>

        <div className="tali-diff-container">
          <div className="tali-diff-content" style={{ alignSelf: 'center' }}>
            <p className="fade-up delay-3" style={{ textAlign: 'left', width: '100%', maxWidth: '100%', fontSize: '1.15rem', lineHeight: '1.7', color: 'rgba(16, 26, 51, 0.7)', marginBottom: '2.5rem' }}>
              O Método TALÍ ajusta a presença digital da clínica para que ela seja percebida como uma opção
              mais confiável, profissional e preparada para resolver o problema do paciente.
            </p>

            <div className="tali-diff-grid" style={{ textAlign: 'left' }}>
              <div className="fade-up delay-4">
                <div className="tali-diff-card">
                  <div className="tali-diff-icon">◎</div>
                  <h3>Seja lembrado</h3>
                  <p>Posicionamento claro para sua clínica ocupar espaço na mente do paciente certo.</p>
                </div>
              </div>

              <div className="fade-up delay-5">
                <div className="tali-diff-card">
                  <div className="tali-diff-icon">✦</div>
                  <h3>Transmita confiança</h3>
                  <p>Presença digital organizada, coerente e profissional em todos os pontos de contato.</p>
                </div>
              </div>

              <div className="fade-up delay-6">
                <div className="tali-diff-card">
                  <div className="tali-diff-icon">↗</div>
                  <h3>Pare de competir por preço</h3>
                  <p>Quando a clínica comunica valor, ela deixa de ser comparada apenas pelo orçamento.</p>
                </div>
              </div>

              <div className="fade-up delay-7">
                <div className="tali-diff-card">
                  <div className="tali-diff-icon">✓</div>
                  <h3>Vire a escolha natural</h3>
                  <p>A comunicação certa reduz dúvidas, aumenta autoridade e facilita o agendamento.</p>
                </div>
              </div>
            </div>

            <div className="fade-up delay-5">
              <a href="#contato" className="tali-diff-button">
                Quero fortalecer o posicionamento da minha clínica
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignSelf: 'flex-end', width: '100%' }}>
            <div className="tali-diff-badge fade-up delay-3" style={{ alignSelf: 'flex-start', marginLeft: 'auto', marginRight: 'auto', marginBottom: '2rem' }}>
              ✦ POSICIONAMENTO QUE GERA ESCOLHA
            </div>
            <div className="tali-diff-visual fade-up delay-4" style={{ width: '100%' }}>
              <div className="tali-diff-orbit"></div>
              <div className="tali-diff-orbit tali-diff-orbit-2"></div>

            <div className="tali-diff-person tali-diff-person-muted person-1"></div>
            <div className="tali-diff-person tali-diff-person-muted person-2"></div>
            <div className="tali-diff-person tali-diff-person-muted person-3"></div>
            <div className="tali-diff-person tali-diff-person-muted person-4"></div>
            <div className="tali-diff-person tali-diff-person-muted person-5"></div>
            <div className="tali-diff-person tali-diff-person-muted person-6"></div>

            <div className="tali-diff-person tali-diff-person-featured">
              <div className="tali-diff-featured-glow"></div>
              <div className="tali-diff-featured-border-anim"></div>
              <div className="tali-diff-featured-content">
                <div className="tali-diff-featured-icon">✦</div>
                <strong>Clínica posicionada</strong>
                <span>mais confiança, clareza e escolha</span>
              </div>
            </div>

            <div className="tali-diff-floating-card floating-1">
              <span>Autoridade</span>
            </div>

            <div className="tali-diff-floating-card floating-2">
              <span>Confiança</span>
            </div>

            <div className="tali-diff-floating-card floating-3">
              <span>Escolha</span>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 7 Erros Section */}
      <section id="erros" className="grid-bg">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h2 className="fade-up" style={{ marginBottom: '0.5rem' }}>Os 7 Erros que Custam Caro à sua Clínica</h2>
            <p className="fade-up delay-1" style={{ margin: '0 auto' }}>Identifique o que está impedindo o seu crescimento hoje.</p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem'
          }}>
            {[
              "Não ter um foco nem um diferencial no mercado.",
              "Dependência exclusiva de indicações.",
              "Equipe de recepção sem treinamento em vendas.",
              "Abandono da base de pacientes.",
              "Falta de um Posicionamento Digital Profissional.",
              "Anúncios inconstantes e 'leads frios'.",
              "Contrato com agências de marketing genéricas."
            ].map((erro, index) => (
              <div key={index} className="error-card fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="tali-error-icon">✕</div>
                <div style={{ flex: 1 }}>
                  <strong style={{ color: '#ef4444', fontSize: '1.25rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase' }}>Erro {index + 1}:</strong>
                  <p style={{ color: 'var(--text-main)', marginBottom: 0, fontSize: '1.1rem' }}>
                    {erro}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="fade-up delay-2" style={{ display: 'flex', justifyContent: 'center', width: '100%', padding: '0 20px' }}>
            <div 
              style={{ 
                width: '100%', 
                maxWidth: '1080px', 
                height: '480px',
                backgroundImage: 'url("/os-7-erros.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                borderRadius: '24px',
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.04)'
              }} 
            />
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* O Método TALÍ Section */}
      <section id="metodo" className="tali-method-section">
        <div className="tali-method-container">
          <div className="tali-method-header fade-up">
            <span className="tali-method-badge">✦ PROCESSO DE CRESCIMENTO</span>
            <h2>O Método TALÍ</h2>
            <p>5 pilares fundamentais para transformar presença digital, atendimento e captação em crescimento previsível.</p>
          </div>

          <div className="tali-method-map">
            <div className="tali-method-center">
              <h3>Da estratégia à consulta marcada.</h3>
              <p>Um processo completo para tirar a clínica do improviso e organizar o crescimento.</p>
            </div>

            <article className="tali-method-step step-1 fade-up delay-1">
              <div className="tali-method-icon">🔍</div>
              <div>
                <h3>1. Diagnóstico</h3>
                <p>Raio-x estratégico da clínica, público, presença digital e oportunidades de crescimento.</p>
              </div>
            </article>

            <article className="tali-method-step step-2 fade-up delay-3">
              <div className="tali-method-icon">✨</div>
              <div>
                <h3>2. Posicionamento</h3>
                <p>Construção de uma presença digital mais clara, profissional e confiável.</p>
              </div>
            </article>

            <article className="tali-method-step step-3 fade-up delay-4">
              <div className="tali-method-icon">🤝</div>
              <div>
                <h3>3. Relacionamento</h3>
                <p>Reativação da base de pacientes e fortalecimento do relacionamento com contatos existentes.</p>
              </div>
            </article>

            <article className="tali-method-step step-4 fade-up delay-5">
              <div className="tali-method-icon">📈</div>
              <div>
                <h3>4. Captação</h3>
                <p>Campanhas e fluxos para atrair novos pacientes qualificados todos os dias.</p>
              </div>
            </article>

            <article className="tali-method-step step-5 fade-up delay-6">
              <div className="tali-method-icon">💬</div>
              <div>
                <h3>5. Atendimento</h3>
                <p>Padronização e profissionalização do atendimento para transformar conversas em consultas.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Resultados Section - Carrossel */}
      <section id="resultados" style={{ background: '#020617' }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="fade-up" style={{ marginBottom: '1rem' }}>Resultados Reais</h2>
          <p className="fade-up delay-1" style={{ margin: '0 auto' }}>Veja o que acontece quando uma clínica aplica o Método TALÍ na prática.</p>
        </div>
        
        {/* Container do Carrossel */}
        <div 
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="tali-carousel-container"
          style={{
            padding: '0 0 2rem 0',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            WebkitUserSelect: 'none'
          }}
        >
          <div className="tali-carousel-track">
            {Array.from({length: 17}, (_, i) => i + 1).concat(Array.from({length: 17}, (_, i) => i + 1)).map((item, idx) => (
              <div key={idx} className="resultado-card" onClick={() => { if(!dragMoved) setZoomIndex(item) }} style={{
                flex: '0 0 auto',
                width: '18vw', 
                minWidth: '220px', 
                aspectRatio: '9/16',
                padding: 0,
                cursor: 'zoom-in',
                overflow: 'hidden'
              }}>
                <img 
                  src={`/depoimentos/Resultado (${item}).webp`} 
                  alt={`Resultado ${item}`} 
                  loading="lazy"
                  draggable="false"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe Section */}
      <section id="equipe" className="tali-team-section">
        <div className="tali-team-container">

          <div className="tali-team-header fade-up">
            <span className="tali-team-badge">✦ POR TRÁS DO MÉTODO</span>

            <h2>
              Quem construiu o <span>Método TALÍ</span>
            </h2>

            <p className="tali-team-subtitle">
              Estratégia, posicionamento, design e execução digital aplicados ao crescimento de clínicas odontológicas.
            </p>

            <p className="tali-team-intro">
              O Método TALÍ nasceu da união entre estratégia e percepção. De um lado, a clareza para posicionar a clínica
              e construir crescimento previsível. Do outro, a capacidade de transformar essa estratégia em presença digital
              forte, autoridade e confiança.
            </p>
          </div>

          <div className="tali-team-grid">

            <article className="tali-member tali-member-diogo fade-up delay-1">
              <div className="tali-tooth-stage">
                <div className="tali-tooth-glow"></div>
                <div className="tali-tooth-shape"></div>

                <img
                  src="/foto-diogo.png"
                  alt="Diogo Torres"
                  className="tali-member-photo"
                />
              </div>

              <div className="tali-member-card">
                <div className="tali-member-icon">⌖</div>

                <h3>Diogo Torres</h3>

                <strong>Estratégia, posicionamento e crescimento digital</strong>

                <p>
                  Diogo Torres é especialista em posicionamento e crescimento digital, com forte atuação na construção
                  de estratégias que ajudam empresas a crescer com mais clareza, autoridade e previsibilidade. Foi professor
                  da Escola de Sites, o maior canal de criação de sites do Brasil, contribuindo para a formação de milhares
                  de pessoas na criação de presença digital profissional.
                </p>

                <p>
                  Hoje, sua atuação no Método TALÍ está ligada à direção estratégica do crescimento: entender o momento
                  da clínica, identificar oportunidades reais, organizar o posicionamento e estruturar caminhos para que
                  a presença digital gere mais percepção de valor, confiança e resultados.
                </p>

                <div className="tali-member-tags">
                  <span>Estratégia</span>
                  <span>Posicionamento</span>
                  <span>Crescimento</span>
                </div>
              </div>
            </article>

            <article className="tali-member tali-member-helenilton fade-up delay-2">
              <div className="tali-tooth-stage">
                <div className="tali-tooth-glow"></div>
                <div className="tali-tooth-shape"></div>

                <img
                  src="/foto-helenilton.png"
                  alt="Helenilton Alves"
                  className="tali-member-photo"
                />
              </div>

              <div className="tali-member-card">
                <div className="tali-member-icon">✦</div>

                <h3>Helenilton Alves</h3>

                <strong>Design, audiovisual e experiência digital</strong>

                <p>
                  Helenilton Alves é designer visual e audiovisual, com mais de 15 anos de experiência no mercado,
                  atuando na criação de identidades visuais, peças estratégicas, experiências digitais e materiais de
                  alta percepção de valor. Sua atuação une design, comunicação e performance para transformar a forma
                  como marcas são percebidas no digital.
                </p>

                <p>
                  Além disso, Helenilton também atua como coprodutor, com participação em projetos que já ultrapassaram
                  R$ 600.000 em vendas, contribuindo tanto na construção visual quanto na estratégia de apresentação,
                  autoridade e conversão. No Método TALÍ, fortalece a imagem da clínica no digital, construindo uma presença
                  mais profissional, confiável e alinhada com o nível do serviço prestado.
                </p>

                <div className="tali-member-tags">
                  <span>Design</span>
                  <span>Audiovisual</span>
                  <span>Webdesign</span>
                  <span>Coprodução</span>
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="tali-cta-section">
        <div className="tali-cta-bg-glow tali-cta-bg-glow-left"></div>
        <div className="tali-cta-bg-glow tali-cta-bg-glow-right"></div>

        <div className="tali-cta-card">
          <div className="tali-cta-badge">
            <span>✦</span>
            DIAGNÓSTICO ESTRATÉGICO PARA CLÍNICAS ODONTOLÓGICAS
          </div>

          <h2 className="tali-cta-title">
            Descubra o que está impedindo sua clínica de{' '}
            <span>crescer</span>
          </h2>

          <p className="tali-cta-description">
            Antes de investir mais em anúncios ou continuar no improviso, receba uma análise estratégica
            do seu posicionamento, da sua captação e do seu atendimento — e entenda onde estão as maiores
            oportunidades para gerar mais consultas e faturamento.
          </p>

          <div className="tali-cta-chips">
            <div className="tali-cta-chip">◎ Posicionamento</div>
            <div className="tali-cta-chip">↗ Captação</div>
            <div className="tali-cta-chip">◌ Atendimento</div>
          </div>

          <a href="https://wa.me/5500000000000" className="tali-cta-button" target="_blank" rel="noreferrer">
            <span className="tali-cta-button-icon">✦</span>
            <span className="tali-cta-button-text">Quero meu Diagnóstico Estratégico</span>
            <span className="tali-cta-button-arrow">›</span>
          </a>

          <p className="tali-cta-small">
            Análise inicial para clínicas odontológicas que querem crescer com previsibilidade.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;
