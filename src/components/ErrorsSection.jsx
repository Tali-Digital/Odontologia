import React, { useState, useEffect, useRef } from 'react';

const errorsData = [
  {
    title: "Não ter foco nem um diferencial no mercado.",
    impact: "Sua clínica acaba parecendo igual a várias outras. O paciente não entende por que deveria escolher você e a decisão vira preço, localização ou indicação.",
    solution: "Definimos o posicionamento da clínica, seus diferenciais reais e a mensagem certa para atrair o paciente ideal com mais clareza e confiança."
  },
  {
    title: "Dependência exclusiva de indicações.",
    impact: "A agenda fica instável. Em alguns meses entra paciente, em outros a clínica depende da sorte, sem controle sobre o crescimento.",
    solution: "Criamos uma estrutura contínua de captação e relacionamento para gerar novas oportunidades além das indicações, com campanhas e jornada mais organizada."
  },
  {
    title: "Equipe de recepção sem treinamento em vendas.",
    impact: "O lead até chega, mas não agenda. A demora, a falta de padrão e respostas inseguras fazem a clínica perder consultas todos os dias.",
    solution: "Padronizamos o atendimento, criamos roteiros e treinamos a equipe para responder com mais segurança, agilidade e foco em conversão."
  },
  {
    title: "Abandono da base de pacientes.",
    impact: "A clínica deixa dinheiro parado dentro da própria base. Pacientes antigos esfriam, somem e acabam procurando outras opções.",
    solution: "Reativamos a base com campanhas e mensagens estratégicas para trazer pacientes inativos de volta e gerar oportunidades sem depender só de novos anúncios."
  },
  {
    title: "Falta de um Posicionamento Digital Profissional.",
    impact: "Instagram, Google, WhatsApp e outros canais não transmitem a confiança que a clínica já tem no atendimento presencial.",
    solution: "Organizamos a presença digital da clínica para que ela pareça tão profissional no digital quanto já é na prática, aumentando autoridade e percepção de valor."
  },
  {
    title: "Anúncios inconstantes e “leads frios”.",
    impact: "A clínica investe sem estratégia clara, recebe contatos pouco qualificados e sente que o marketing não traz resultado de verdade.",
    solution: "Estruturamos campanhas mais inteligentes, criativos mais alinhados e uma jornada mais clara para atrair pacientes com maior intenção de agendar."
  },
  {
    title: "Contrato com agências de marketing genéricas.",
    impact: "A clínica recebe ações soltas, sem integração com atendimento, sem visão odontológica e sem um processo real de crescimento.",
    solution: "Aplicamos um método específico para clínicas odontológicas, unindo diagnóstico, posicionamento, relacionamento, captação e atendimento em um processo só."
  },
  {
    title: "Não acompanhar métricas e oportunidades perdidas.",
    impact: "A clínica não sabe de onde vêm os pacientes, quais campanhas funcionam, quantos leads foram perdidos e onde o atendimento está deixando dinheiro na mesa.",
    solution: "Acompanhamos os principais indicadores de captação, atendimento e conversão para ajustar o processo com mais clareza e tomar decisões baseadas em dados, não em achismo."
  }
];

const SwitchCard = ({ error, index }) => {
  const [isActive, setIsActive] = useState(false);
  const [animatingState, setAnimatingState] = useState(null); // 'to-solution' | 'to-error' | null
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const direction = isActive ? 'to-error' : 'to-solution';
    setAnimatingState(direction);
    setTimeout(() => setIsActive(!isActive), direction === 'to-solution' ? 350 : 350);
    setTimeout(() => setAnimatingState(null), 800);
  };

  return (
    <article ref={cardRef} className={`tali-switch-card fade-up delay-${(index % 4) + 1} ${isActive ? 'is-active' : ''} ${animatingState ? `animating-${animatingState}` : ''} ${isVisible ? 'is-visible' : ''}`}>
      <div className="tali-switch-card-inner">
        <div className="tali-switch-fragments"></div>

        {/* Mostramos uma face ou outra dependendo do estado, mas animamos o container */}
        <div className={`tali-switch-face tali-switch-face-error ${isActive ? 'hidden' : ''}`}>
          <div className="tali-switch-main">
            <div className="tali-switch-icon tali-switch-icon-error">✕</div>
            <div className="tali-switch-content">
              <span className="tali-switch-label-error">Erro {index + 1}</span>
              <h3>{error.title}</h3>
              <p>{error.impact}</p>
            </div>
          </div>

          <button className="tali-switch-activator" type="button" onClick={toggle}>
            <div className="tali-switch-logo-wrap">
              <div className="tali-switch-logo">TALÍ</div>
              <span className="tali-switch-pulse-text">ATIVAR<br />SOLUÇÃO</span>
              <span className="tali-switch-hint">Para ver<br />a solução<br />clique aqui</span>
            </div>
          </button>
        </div>

        <div className={`tali-switch-face tali-switch-face-solution ${!isActive ? 'hidden' : ''}`}>
          <div className="tali-switch-solution-top">
            <div className="tali-switch-logo-active">TALÍ</div>
            <div className="tali-switch-label-solution-wrap">
              <span className="tali-switch-label-solution">Solução ativada</span>
              <div className="tali-switch-label-solution-icon">✓</div>
            </div>
          </div>

          <div className="tali-switch-solution-body">
            <div className="tali-switch-icon tali-switch-icon-solution">✓</div>
            <div className="tali-switch-content">
              <h3>Como resolvemos</h3>
              <p>{error.solution}</p>
            </div>
          </div>

          <button className="tali-switch-back" type="button" onClick={toggle}>
            ←  PREFIRO CONTINUAR NO ERRO
          </button>
        </div>
      </div>
    </article>
  );
};

export default function ErrorsSection() {
  return (
    <section className="tali-errors-switch-section" id="erros">
      <div className="tali-errors-switch-container">
        <div className="tali-errors-switch-header">
          <span className="tali-errors-switch-badge fade-up">✦ DIAGNÓSTICO DOS PRINCIPAIS GARGALOS</span>
          <h2 className="fade-up delay-1">Os 8 Erros que Custam Caro à sua Clínica</h2>
          <p className="tali-errors-switch-subtitle fade-up delay-2">
            Identifique o que está impedindo o seu crescimento hoje e veja como o Método TALÍ resolve cada ponto na prática.
          </p>
        </div>

        <div className="tali-errors-switch-grid">
          {errorsData.map((err, idx) => (
            <SwitchCard key={idx} error={err} index={idx} />
          ))}
        </div>

        <div className="tali-errors-switch-cta fade-up delay-1">
          <p>
            Com o Método TALÍ, sua clínica não precisa improvisar, testar sem direção ou tentar resolver tudo sozinha.
            <br></br>
            Nós estruturamos o processo para que o crescimento aconteça com mais clareza, confiança e previsibilidade.
          </p>
          <a href="#contato" className="tali-errors-switch-button">Quero aplicar isso na minha clínica</a>
          <span>Descubra quais desses gargalos estão travando o seu crescimento hoje.</span>
        </div>
      </div>
    </section>
  );
}
