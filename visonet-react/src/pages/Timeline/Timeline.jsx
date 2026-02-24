import React, { useState, useEffect, useRef } from "react";
import "./Timeline.css";

const timelineData = [
  {
    date: "1992",
    text: "Início da Visonet",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2002",
    text: "Começo do Projeto de criação dos simuladores",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2004",
    text: "Início dos simuladores apenas com módulos de exportação",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2005",
    text: "Samello",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2007",
    text: "Começo do módulo de importação",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2009",
    text: "Módulo Drawback finalizado e lançado nos simuladores",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2010",
    text: "Nossa hitória com a Tramontina começa com o serviço de DU-E para eles",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2012",
    text: "Modo Ex, é a atualização do módulo de Exportação",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2013",
    text: "A Visonet para de criar soluções integradas aos clientes, ficando somente a Tramontina",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2015",
    text: "SIV e Reintegra",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2018",
    text: "Começa uma nova fase dos simuladores, começando com a atualização das DU-E no Módulo de Exportação; A Visonet começa a atualizar o Visodue, sua solução para a DU-E, para utilizar como serviço",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2019",
    text: "A atualização do Módulo de Importação para espelhar a nova Declaração de Importação (DUIMP), justamente com o Catálogo de Produtos",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2020",
    text: "O GESPRO nasce com uma necessidade de facilitação das Declarações de Origem, sendo capaz de emitir centenas de ID'S no sitema da FIERGS",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2023",
    text: "Início de uma nova era para a Visonet, com a automação utilizando IA, enxergamos que poderíamos ir muito mais longe",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2025",
    text: "blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla blablablabla",
    spacing: "margin-bottom-xlarge"
  },
  {
    date: "2026",
    text: "SAAS; Estamos trabalhando em cima da DUIMP",
    spacing: "margin-bottom-xlarge"
  }
];

export default function Timeline() {
  const [barHeight, setBarHeight] = useState(0);
  const progressRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!progressRef.current) return;
      
      const rect = progressRef.current.getBoundingClientRect();
      const centerOfScreen = window.innerHeight / 2;
      
      // Cálculo de onde a barra DEVERIA estar para alcançar o meio da tela
      let targetFill = centerOfScreen - rect.top;
      let filled = targetFill;

      // Se o usuário está no topo, a barra fica com altura 0 (branca).
      // Conforme ele desce os primeiros 250 pixels, a barra "corre" para alcançar as bolinhas.
      if (window.scrollY < 250) {
        const percentage = window.scrollY / 250;
        filled = targetFill * percentage;
      }

      // Evita que a barra passe dos limites inferior e superior
      if (filled < 0) filled = 0;
      if (filled > rect.height) filled = rect.height;

      setBarHeight(filled);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Executa ao carregar para calcular a altura 0

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="section-timeline">
      {/* Máscara de Blur Superior (Foi recolocada!) */}
      <div className="timeline_mask-top"></div>

      <div className="container">
        <div className="timeline_component">
          
          {/* Linha Branca de Fundo */}
          <div className="timeline_progress" ref={progressRef}>
            {/* Linha Colorida (Gradiente) Animada */}
            <div 
              className="timeline_progress-bar"
              style={{ height: `${barHeight}px` }} 
            ></div>
          </div>

          {timelineData.map((item, index) => (
            <div key={index} className="timeline_item">
              <div className="timeline_left">
                <div className="timeline_date-text">{item.date}</div>
              </div>

              <div className="timeline_centre">
                <div className="timeline_circle"></div>
              </div>

              <div className="timeline_right">
                <div className={item.spacing}>
                  <div className="timeline_text">{item.text}</div>
                </div>
              </div>
            </div>
          ))}

          <div className="overlay-fade-top"></div>
          <div className="overlay-fade-bottom"></div>
        </div>
      </div>

      {/* Máscara de Blur Inferior */}
      <div className="timeline_mask-bottom"></div>
      <div style={{ height: "50vh" }}></div>
    </div>
  );
}