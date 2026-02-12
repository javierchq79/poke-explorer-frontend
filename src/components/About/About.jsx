import "./About.css";

function About() {
  return (
    <section className="about">
      <h2 className="about__title">Sobre PokeExplorer</h2>
      <p className="about__text">
        ¡Bienvenido al PokeExplorer! Este proyecto fue desarrollado como parte del 
        Sprint Final de TripleTen por <strong>Javier Chávez Quiroz</strong>.
      </p>
      <p className="about__text">
        Utiliza React para la interfaz y se conecta a la PokeAPI oficial para 
        traer datos en tiempo real de más de 1000 criaturas.
      </p>
      <div className="about__tech">
        <span className="about__tag">React</span>
        <span className="about__tag">Vite</span>
        <span className="about__tag">BEM Methodology</span>
      </div>
    </section>
  );
}

export default About;