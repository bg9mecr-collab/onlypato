import React, { useState } from 'react'
import './FAQs.css'

const FAQs = () => {
  const [openFAQ, setOpenFAQ] = useState(null)

  const faqs = [
    {
      id: 1,
      question: "¿Y si mi pedido no llega a tiempo o se pierde?",
      answer: "Tranquilo, no voy volando yo mismo, pero casi. Si algo falla (raro como un pato sin estilo), escríbenos al instante. Lo resolvemos antes de que puedas decir confit de canard. Sí, somos serios con tu hambre."
    },
    {
      id: 2,
      question: "Soy alérgico a algunos ingredientes, ¿qué opciones tengo?",
      answer: "Dímelo sin miedo, no te juzgo. No todos pueden con el foie o la soja. Consulta nuestras opciones, indica tus alergias al pedir, y cocinaremos como si fueras parte del clan. Somos gourmet, no kamikazes."
    },
    {
      id: 3,
      question: "¿Se puede reservar con antelación?",
      answer: "Por supuesto. Puedes pedir hoy para volar mañana, o el sábado a las 20:15. Planeamos tan bien como un chef con TOC."
    },
    {
      id: 4,
      question: "¿Puedo pedir para llevar?",
      answer: "Claro. ¿Delivery o takeaway? Lo empacamos tan bonito que vas a querer sacarle foto antes que darle un bocado. 100% listo para ser presumido por la calle."
    },
    {
      id: 5,
      question: "¿Aceptáis mascotas en el local?",
      answer: "¿El local? ¿Cuál local? Only Pato es delivery gourmet. No hay mesas ni sillas… solo cajas que llegan con estilo. Aunque si tu gato quiere ver el unboxing, adelante."
    },
    {
      id: 6,
      question: "¿El pato es halal?",
      answer: "Siempre. Trabajamos solo con Silverhill, y ellos son tan serios con el sabor como con el respeto: todo nuestro pato es 100% Halal certificado. Sin compromisos. Sin excepciones. Así que puedes disfrutar tu magret, confit o bao sin preguntarte dos veces. Sí, somos así de considerados. Y sabrosos."
    },
    {
      id: 7,
      question: "¿Tenéis opciones sin gluten o cómo manejáis ese tema?",
      answer: "Sí. Y con respeto. Las opciones sin gluten están claramente marcadas y cocinadas con amor y cuidado, no como 'esa ensalada triste de siempre'."
    },
    {
      id: 8,
      question: "¿Cuál es la mejor forma de ponerme en contacto con vosotros?",
      answer: "WhatsApp, Instagram o señales de humo en forma de pato. Pero mejor por WhatsApp: rápido, directo y sin dramas. (@onlypato – ahí nos ves en acción también)"
    },
    {
      id: 9,
      question: "Tengo una propuesta diferente, ¿a quién se la cuento?",
      answer: "A mí, directamente. Mándala por DM o email (contact@onlypato.com), y si tiene alas, volará. Somos abiertos, pero exigentes. Como todo pato elegante."
    },
    {
      id: 10,
      question: "Estoy pensando en hacer un pedido grande, ¿cómo lo gestionamos?",
      answer: "Dilo sin miedo: evento, cena, oficina o banquete sorpresa. Nos escribes, te asesoramos, ajustamos cantidades y lo dejamos todo servido. Tú solo coordina... y recoge elogios."
    }
  ]

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id)
  }

  return (
    <div className="faqs-page">
      <div className="page-container">
        {/* Page Header */}
        <section className="faqs-header">
          <h1 className="page-title">
            PATO EXPERT<br />
            PREGUNTASAL PATO.
          </h1>
          
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/8f34bdbe7cf7504e67e28ee7db8c79408a1e55bc?width=117" 
            alt="Pato expert"
            className="expert-image"
          />
        </section>

        {/* FAQ Items */}
        <section className="faqs-list">
          {faqs.map((faq) => (
            <div key={faq.id} className={`faq-item ${openFAQ === faq.id ? 'open' : ''}`}>
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={openFAQ === faq.id}
              >
                <span className="question-number">{faq.id}.</span>
                <span className="question-text">{faq.question}</span>
                <span className="toggle-icon">
                  {openFAQ === faq.id ? '−' : '+'}
                </span>
              </button>
              
              {openFAQ === faq.id && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Bottom Section */}
        <section className="faqs-bottom">
          <div className="contact-section">
            <div className="contact-card">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/dfa623bf03e2f857b0ffaf949af85b576a6c1f51?width=790" 
                alt="Contact background"
                className="contact-bg"
              />
              
              <div className="contact-content">
                <p className="contact-text">
                  Tranquilo, no voy volando yo mismo, pero casi. Si algo falla (raro como un pato sin estilo), escríbenos al instante. Lo resolvemos antes de que puedas decir confit de canard. Sí, somos serios con tu hambre.
                </p>
                
                <div className="contact-brand">
                  <img 
                    src="https://api.builder.io/api/v1/image/assets/TEMP/2033170cafabb07f0afd8b1656c6004acb0b53e6?width=157" 
                    alt="Only Pato logo"
                    className="brand-logo"
                  />
                  <span className="brand-suffix">-EL</span>
                </div>
              </div>
            </div>
          </div>
          
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/90afd27ddfbc4ead942a45fd94083d91838254e0?width=266" 
            alt="Chef character"
            className="chef-image"
          />
        </section>
      </div>
    </div>
  )
}

export default FAQs
