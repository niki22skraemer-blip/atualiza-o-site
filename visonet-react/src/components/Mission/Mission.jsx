import "./Mission.css";

export default function Mission() {
  return (
    <section className="mission-container">
      <div className="mission-card">
        <div className="mission-image">
          <h3>MISSÃO</h3>
        </div>
        <div className="mission-detail">
          <p>
            Promover serviços em Comércio Exterior e Produtos, fortalecendo a base exportadora brasileira, 
            apoiando a entrada de empresas em novos mercados e disseminando a cultura do Comércio Internacional. 
            Além disso, contribuir para o aumento das negociações globais, impulsionando o desenvolvimento econômico do país.
          </p>
        </div>
      </div>

      <div className="mission-card">
        <div className="mission-image">
          <h3>VISÃO</h3>
        </div>
        <div className="mission-detail">
          <p>
            Proporcionar às empresas brasileiras serviços, ensino e tecnologia para impulsionar o Comércio
            Internacional, contribuindo para o desenvolvimento sustentável e competitivo do nosso país. Juntando
            também a capacidade de automatização da Inteligência Artificial.
          </p>
        </div>
      </div>

      <div className="values-card">
        <div className="mission-image">
          <h3>VALORES</h3>
        </div>
        <div className="values-detail">
          <p>
            Profissionalismo<br />
            Honestidade<br />
            Agilidade<br />
            Competência<br />
            Presteza<br />
            Compliance
          </p>
        </div>
      </div>
    </section>
  );
}
