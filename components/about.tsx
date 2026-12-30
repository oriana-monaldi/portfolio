import { SectionBackgroundText } from "./section-background-text";
export function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-24 px-6">
      <div className="relative isolate max-w-6xl mx-auto">
        <SectionBackgroundText text="SOBRE MÍ" />
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          Sobre mí
        </h2>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-justify">
          <p className="text-lg">
            Soy Ingeniera en Sistemas de Información, graduada de la Universidad
            Tecnológica Nacional (UTN), Facultad Regional La Plata, con
            experiencia en análisis funcional, bases de datos, desarrollo de
            software y soluciones tecnológicas orientadas a las necesidades del
            negocio.
          </p>

          <p className="text-lg">
            Actualmente me desempeño como profesional para una empresa de
            Estados Unidos, participando en proyectos de desarrollo de software,
            desarrollo web y marketing digital, con un enfoque en la creación de
            soluciones digitales eficientes, innovadoras y adaptadas a las
            necesidades de cada cliente.
          </p>

          <p className="text-lg">
            Mi experiencia profesional incluye haber trabajado como Analista
            Funcional de Sistemas en el área de Productos y Procesos, donde
            participé en el relevamiento y análisis de requerimientos, la
            comunicación con clientes y equipos de desarrollo, la elaboración de
            historias de usuario, la definición de soluciones funcionales y el
            diseño y validación de interfaces.
          </p>

          <p className="text-lg">
            Asimismo, realicé una pasantía en el área de Bases de Datos,
            experiencia que me permitió fortalecer mis conocimientos técnicos y
            ampliar mi comprensión sobre la gestión y organización de la
            información.
          </p>

          <p className="text-lg">
            Cuento con conocimientos en desarrollo frontend, backend, bases de
            datos y aplicaciones móviles, complementados con formación en
            Desarrollo Frontend y React.js. Esta combinación de formación
            académica y capacitación especializada me permite abordar proyectos
            tecnológicos desde una perspectiva integral, contemplando tanto los
            aspectos técnicos como funcionales y estratégicos.
          </p>

          <p className="text-lg">
            Me caracterizo por mi capacidad analítica, proactividad, autonomía,
            adaptabilidad y orientación a la resolución de problemas. Valoro el
            aprendizaje continuo, la innovación, las buenas prácticas y el
            trabajo colaborativo, buscando asumir nuevos desafíos profesionales
            y desarrollar soluciones tecnológicas que generen valor tanto para
            los usuarios como para las organizaciones.
          </p>
        </div>
      </div>
    </section>
  );
}
