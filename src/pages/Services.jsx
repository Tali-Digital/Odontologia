import React from 'react';

function Services() {
  const pilares = [
    {
      title: "1. Diagnóstico",
      desc: "Fazemos um raio-x geral para obter clareza total sobre o seu paciente alvo, metas e caminho de crescimento.",
      icon: "🔍"
    },
    {
      title: "2. Posicionamento",
      desc: "Construímos uma presença digital sólida, profissional e coerente, capaz de gerar confiança imediata e facilitar agendamentos.",
      icon: "✨"
    },
    {
      title: "3. Relacionamento",
      desc: "Transformamos pacientes inativos em oportunidades através de CRM, sem aumentar o investimento em anúncios.",
      icon: "🤝"
    },
    {
      title: "4. Captação",
      desc: "Criamos um sistema contínuo de atração e nutrição para trazer novos pacientes prontos para agendar todos os dias.",
      icon: "📈"
    },
    {
      title: "5. Atendimento",
      desc: "Profissionalizamos o atendimento digital com conversas rápidas e humanizadas que transformam conversas em consultas.",
      icon: "💬"
    }
  ];

  return (
    <div className="container" style={{ paddingTop: '160px', paddingBottom: '100px' }}>
      <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <h1 className="animate" style={{ fontSize: '3rem', maxWidth: '900px', margin: '0 auto 2rem' }}>
          Como revertemos o jogo e <span style={{ color: 'var(--secondary)', WebkitTextFillColor: 'initial' }}>explodimos o seu faturamento</span>.
        </h1>
        <p className="animate" style={{ margin: '0 auto', fontSize: '1.25rem' }}>
          Atuamos exclusivamente com clínicas odontológicas, com o objetivo de aumentar o faturamento através do Método TALÍ. Conheça nossos pilares:
        </p>
      </header>

      <div style={{ display: 'grid', gap: '2rem' }}>
        {pilares.map((pilar, index) => (
          <div key={index} className="glass-card animate" style={{ 
            display: 'flex', 
            alignItems: 'flex-start', 
            gap: '2.5rem', 
            padding: '3rem',
            background: index % 2 === 0 ? 'var(--bg-card)' : 'rgba(99, 102, 241, 0.1)'
          }}>
            <div style={{ 
              fontSize: '3.5rem', 
              background: 'rgba(255,255,255,0.05)', 
              width: '100px', 
              height: '100px', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              borderRadius: '20px',
              border: '1px solid var(--glass-border)',
              flexShrink: 0
            }}>
              {pilar.icon}
            </div>
            <div>
              <h2 style={{ textAlign: 'left', color: 'var(--secondary)', marginBottom: '1rem', fontSize: '2rem' }}>{pilar.title}</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', maxWidth: 'none', lineHeight: '1.8' }}>{pilar.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="animate" style={{ marginTop: '5rem', textAlign: 'center' }}>
        <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Pronto para transformar sua clínica?</h3>
        <a href="https://wa.me/5500000000000" className="btn btn-primary" style={{ padding: '1.2rem 3.5rem', fontSize: '1.2rem' }}>
          Solicitar Diagnóstico Gratuito
        </a>
      </div>
    </div>
  );
}

export default Services;
