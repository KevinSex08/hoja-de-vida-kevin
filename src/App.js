import './App.css'

function App() {
  const datosCV = {
    personal: {
      nombre: "kevin",
      titulo: "Desarrollador Frontend React",
      email: "correo@ejemplo.com",
      telefono: "+123 456 7890",
      resumen: "Desarrollador apasionado por crear interfaces web intuitivas y eficientes. Aprendiendo React activamente para construir soluciones modernas."
    },
    experiencia: [
      {
        id: 1,
        puesto: "Asistente Administrativo",
        empresa: "Empresa Genérica S.A.",
        fecha: "2021 - Presente",
        descripcion: "Gestión de documentos y atención al cliente. Optimización de procesos internos usando Excel."
      },
      {
        id: 2,
        puesto: "Pasantía en Ventas",
        empresa: "Tienda Local",
        fecha: "2019 - 2020",
        descripcion: "Apoyo en el control de inventario y ventas directas."
      }
    ],
    educacion: [
      {
        id: 1,
        titulo: "Ingeniería en Sistemas",
        institucion: "Universidad Nacional",
        fecha: "2018 - 2023"
      }
    ],
    habilidades: ["HTML5", "CSS3", "JavaScript", "React Básico", "Git", "Trabajo en Equipo"]
  };

  return (
    <div className="cv-container">
      
      <header>
        <h1>{datosCV.personal.nombre}</h1>
        <h2>{datosCV.personal.titulo}</h2>
        <div className="contact-info">
          <p>📧 {datosCV.personal.email} | 📱 {datosCV.personal.telefono}</p>
        </div>
        <p className="summary">{datosCV.personal.resumen}</p>
      </header>

      <section>
        <h3 className="section-title">Experiencia Laboral</h3>
        {/* Usamos .map para recorrer la lista de trabajos automáticamente */}
        {datosCV.experiencia.map((trabajo) => (
          <div key={trabajo.id} className="job">
            <div className="job-header">
              <span>{trabajo.puesto} @ {trabajo.empresa}</span>
              <span>{trabajo.fecha}</span>
            </div>
            <p>{trabajo.descripcion}</p>
          </div>
        ))}
      </section>

      {/* SECCIÓN: Educación */}
      <section>
        <h3 className="section-title">Educación</h3>
        {datosCV.educacion.map((estudio) => (
          <div key={estudio.id} className="degree">
            <div className="degree-header">
              <span>{estudio.titulo}</span>
              <span>{estudio.fecha}</span>
            </div>
            <p>{estudio.institucion}</p>
          </div>
        ))}
      </section>

      {/* SECCIÓN: Habilidades */}
      <section>
        <h3 className="section-title">Habilidades</h3>
        <ul className="skills-list">
          {datosCV.habilidades.map((skill, index) => (
            <li key={index} className="skill-tag">{skill}</li>
          ))}
        </ul>
      </section>

    </div>
  )
}

export default App