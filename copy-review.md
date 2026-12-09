# Website Copy Review

This file contains every piece of copy on the site. Edit the text after
the `EN:`, `ES:`, `Label:`, or `Value:` prefixes and keep everything else
untouched (the `###` ids and the prefixes are how the changes are mapped
back to the code).

Rules:
- `EN:` / `ES:` are the English and Spanish variants of the same message.
- `␠` marks an intentional trailing space. Keep it if you reword the line.
- Do not rename `###` ids. Add or remove nothing but text on value lines.
- `index.*` and `Label:` entries are single-language (see the section notes).
- When done, run `npm run copy:import` and then `npm run lint && npm run build`.

## i18n

### site.name
EN: Luis Saturno
ES: Luis Saturno

### site.title
EN: Luis Saturno — Web Development
ES: Luis Saturno — Desarrollo Web

### taskbar.aria
EN: Site navigation
ES: Navegación del sitio

### taskbar.menu
EN: Menu
ES: Menú

### taskbar.toggleTheme
EN: Toggle theme
ES: Cambiar tema

### menu.aria
EN: Main menu
ES: Menú principal

### menu.home.title
EN: Home
ES: Inicio

### menu.home.description
EN: The site's main page
ES: Página principal del sitio

### menu.about.title
EN: About me
ES: Sobre mí

### menu.about.description
EN: Who I am, my experience and background
ES: Quién soy, mi experiencia y mi formación

### menu.editor.title
EN: Wallpaper editor
ES: Editor de wallpaper

### menu.editor.description
EN: Create and download your own abstract wallpaper
ES: Crea y descarga tu propio wallpaper abstracto

### menu.contact.title
EN: Contact
ES: Contacto

### menu.contact.description
EN: Let's talk about your project or your team
ES: Hablemos de tu proyecto o de tu equipo

### menu.services.title
EN: Services
ES: Servicios

### menu.services.description
EN: What I offer and how I can help you
ES: Qué ofrezco y cómo puedo ayudarte

### menu.portfolio.title
EN: Portfolio
ES: Portafolio

### menu.portfolio.description
EN: Real projects and verifiable proof of work
ES: Proyectos reales y prueba de trabajo verificable

### footer.copyright
EN: © 2026 Luis Saturno
ES: © 2026 Luis Saturno

### about.title
EN: About me
ES: Sobre mí

### about.help
EN: Help
ES: Ayuda

### about.close
EN: Close
ES: Cerrar

### about.imageAlt
EN: Pixel-art representation of me and my dog
ES: Representación en pixel-art de mí y de mi perro

### about.greeting
EN: Hi, I’m Luis Saturno.
ES: Hola, soy Luis Saturno.

### about.subtitle
EN: Senior Frontend Developer, Computer Engineer, and Graphic Designer based in Barcelona.
ES: Desarrollador Frontend Senior, Ingeniero en Computación y Diseñador Gráfico afincado en Barcelona.

### about.body.1
EN: For over 10 years I’ve been building digital products remotely for companies and startups in Latin America, Europe, and the United States, spanning everything from e-commerce and finance platforms to automation tools powered by artificial intelligence.
ES: Llevo más de 10 años construyendo productos digitales en remoto para empresas y Startups en Latinoamérica, Europa y Estados Unidos, abarcando desde plataformas de comercio electrónico y finanzas hasta herramientas de automatización con inteligencia artificial.

### about.body.2
EN: My background unites two worlds that go hand in hand in how I work: Computer Engineering and Graphic Design. That’s why I care as much about an application being solid on the inside as I do about it feeling clear, fast, and pleasant to use on the outside.
ES: Mi formación une dos mundos que van de la mano en mi forma de trabajar: la Ingeniería en Computación y el Diseño Gráfico. Por eso me importa tanto que una aplicación sea sólida por dentro como que resulte clara, rápida y agradable de usar por fuera.

### about.body.3
EN: I enjoy pairing the foundations of classic web standards (well-written HTML, CSS, JavaScript, and TypeScript) with modern AI tools to iterate nimbly and avoid unnecessary complexity. Today I put all of that experience at the service of both technical teams and small businesses and freelancers looking for a trusted digital ally.
ES: Disfruto combinando la base de los estándares web clásicos (HTML, CSS, JavaScript y TypeScript bien escritos) con herramientas modernas de IA para iterar con agilidad y evitar complejidad innecesaria. Hoy pongo toda esa experiencia al servicio tanto de equipos técnicos como de pequeños negocios y autónomos que buscan un aliado digital de confianza.

### about.social.contact
EN: Contact
ES: Contacto

### social.linkedin
EN: LinkedIn
ES: LinkedIn

### social.github
EN: GitHub
ES: GitHub

### social.instagram
EN: Instagram
ES: Instagram

### about.more.title
EN: A little more personal
ES: Un poco más personal

### about.more.body
EN: Originally from Venezuela, I lived for almost nine years in Argentina, where I learned to drink mate, work with ceramics, and the importance of having friendships. In 2024 I moved to Barcelona, where I live with my wife and our dog Napo (who is also Argentine and is known as the best dog in the world). Away from the code editor, I usually explore the Linux ecosystem and free software, read science fiction, or discover some new place to eat around the city. If you think my profile or my way of working fits what you are looking for, I will be happy to hear from you. I invite you to␠
ES: Originario de Venezuela, viví casi nueve años en Argentina, donde aprendí a tomar mate, a trabajar con cerámica, y la importancia de tener amistades. En el 2024 me mudé a Barcelona, donde vivo con mi esposa y nuestro perro Napo (que también es Argentino y es conocido como el mejor perro del mundo). Fuera de mi trabajo, suelo explorar el ecosistema Linux y el software libre, leer ciencia ficción o descubrir algún sitio nuevo donde comer por la ciudad. Si crees que mi perfil o mi forma de trabajar encaja con lo que buscas, estaré encantado de leerte. Te invito a␠

### about.more.contact
EN: contact me
ES: contactarme

### contact.title
EN: Contact
ES: Contacto

### contact.help
EN: Help
ES: Ayuda

### contact.close
EN: Close
ES: Cerrar

### contact.hero.body
EN: If you have an idea, a web project, or you're looking for technical support for your team, write to me directly.
ES: Si tienes una idea, un proyecto web o buscas apoyo técnico para tu equipo, escríbeme directamente.

### contact.before.title
EN: Before writing to me
ES: Antes de escribirme

### contact.before.body
EN: So I can give you a useful answer from the very first moment, you don't need a closed technical specification; just tell me in a few lines:
ES: Para poder darte una respuesta útil desde el primer momento, no hace falta que tengas una especificación técnica cerrada; basta con que me cuentes en pocas líneas:

### contact.before.item1
EN: What you need to solve or build (a new website, support for your team, an automation, or a consultation).
ES: Qué necesitas resolver o construir (una web nueva, soporte para tu equipo, una automatización o una consulta).

### contact.before.item2
EN: Where you're at and whether you have any approximate date or deadline in mind.
ES: En qué punto estás y si tienes alguna fecha o plazo aproximado en mente.

### contact.before.services
EN: If you'd like to see in detail what I can do for you, take a look at my␠
ES: Si quieres conocer en detalle qué puedo hacer por ti, échale un vistazo a mis␠

### contact.before.servicesLink
EN: services
ES: servicios

### contact.email
EN: Send email
ES: Enviar email

### contact.whatsapp
EN: WhatsApp
ES: WhatsApp

### contact.commitment.title
EN: Response commitment
ES: Compromiso de respuesta

### contact.commitment.lead
EN: Typical response: 24–48 business hours
ES: Respuesta habitual: 24–48h laborables

### contact.commitment.body
EN: I read every message personally and usually reply within 24 to 48 business hours to tell you honestly whether I can help you and to propose a short call or exchange to define the next steps.
ES: Leo todos los mensajes personalmente y suelo responder en un plazo de 24 a 48 horas laborables para decirte con honestidad si puedo ayudarte y proponer una breve llamada o intercambio para definir los siguientes pasos.

### contact.copyEmail
EN: Copy email
ES: Copiar email

### contact.copied
EN: Copied!
ES: ¡Copiado!

### contact.imageAlt
EN: Pixel-art representation of me selling something
ES: Representación en pixel-art de mí vendiendo algo

### editor.title
EN: Wallpaper Editor
ES: Editor de wallpaper

### editor.help
EN: Help
ES: Ayuda

### editor.close
EN: Close
ES: Cerrar

### home.hero.windowTitle
EN: Luis Saturno - Home
ES: Luis Saturno - Inicio

### home.hero.imageAlt
EN: Pixel-art representation of me and my dog
ES: Representación en pixel-art de mí y de mi perro

### home.hero.h1
EN: Custom web development, clean interfaces, and digital solutions without complications.
ES: Desarrollo web a medida, interfaces limpias y soluciones digitales sin complicaciones.

### home.hero.body
EN: I'm a Senior Frontend Developer and Computer Engineer based in Barcelona. With over 10 years of experience and a background in graphic design, I help both technical teams and small businesses build fast, maintainable, well-designed software.
ES: Soy Desarrollador Frontend Senior e Ingeniero en Computación con base en Barcelona. Con más de 10 años de experiencia y formación en diseño gráfico, ayudo tanto a equipos tecnológicos como a pequeños negocios a construir software rápido, mantenible y bien diseñado.

### home.hero.cta
EN: Learn more about me
ES: Conoce más sobre mí

### home.services.title
EN: How I can help you
ES: Cómo puedo ayudarte

### home.services.body
EN: I work directly, with no middlemen or unnecessary structures. Whether joining your technical team to accelerate a product or building from scratch the digital tool your business needs, I focus on delivering clear results, documentation, and code that lasts.
ES: Trabajo de forma directa, sin intermediarios ni estructuras innecesarias. Ya sea integrándome en tu equipo técnico para acelerar un producto o creando desde cero la herramienta digital que tu negocio necesita, me enfoco en entregar resultados claros, documentación, y código que perdura.

### home.services.infoTitle
EN: Ideal for...
ES: Ideal para...

### home.services.card1.title
EN: Senior Frontend Development for Teams
ES: Desarrollo Frontend Senior para Equipos

### home.services.card1.body
EN: I integrate directly into your workflow to strengthen product development, lead frontend architectures, or scale component systems. With over a decade of experience in TypeScript, SvelteKit, Vue.js, React, and web standards, I lean on AI tooling to speed up delivery while keeping code clean, tested, and maintainable.
ES: Me integro directamente en tu flujo de trabajo para reforzar el desarrollo de producto, liderar arquitecturas frontend o escalar sistemas de componentes. Con más de una década de experiencia en TypeScript, SvelteKit, Vue.js, React y estándares web, apoyo mi flujo en herramientas de IA para acelerar entregas manteniendo código limpio, testeado y mantenible.

### home.services.card1.info
EN: Startups and product companies that need immediate technical execution, UI judgment, and clean code without a learning curve.
ES: Startups y empresas de producto que necesitan ejecución técnica inmediata, criterio de UI y código limpio sin curva de aprendizaje.

### home.services.card2.title
EN: Custom Websites (From Zero to Production)
ES: Páginas Web a Medida (De Cero a Producción)

### home.services.card2.body
EN: I design, build, and ship fast, accessible websites adapted to any device. Combining a graphic design background with modern web standards, I create everything from corporate pages to full web applications, including deployment and setup.
ES: Diseño, construyo y pongo en marcha sitios web rápidos, accesibles y adaptados a cualquier dispositivo. Combinando base de diseño gráfico con estándares web modernos, creo desde páginas corporativas hasta aplicaciones web completas, encargándome también de su despliegue y puesta a punto.

### home.services.card2.info
EN: Freelancers, studios, and small businesses looking for their own professional presence without heavy templates or endless agencies.
ES: Autónomos, estudios y pequeños comercios que buscan una presencia profesional propia sin depender de plantillas pesadas ni agencias interminables.

### home.services.card3.title
EN: Custom Tools and Automation
ES: Herramientas a Medida y Automatización

### home.services.card3.body
EN: Not every problem needs a large platform. I develop scripts, data extractors (web scrapers), automations with or without AI, and small internal tools to remove repetitive tasks, plus technical consulting to organize your digital processes.
ES: No todo problema requiere una gran plataforma. Desarrollo scripts, extractores de datos (web scrapers), automatizaciones con o sin IA y pequeñas herramientas internas para eliminar tareas repetitivas, además de ofrecer asesoría técnica para ordenar tus procesos digitales.

### home.services.card3.info
EN: Businesses and professionals who waste time on manual tasks or need honest technical judgment for digital decisions.
ES: Negocios y profesionales que pierden tiempo en tareas manuales o necesitan criterio técnico honesto para tomar decisiones digitales.

### home.services.details
EN: See service details
ES: Ver detalles de servicios

### home.services.detailsShort
EN: View details
ES: Ver detalles

### home.sales.windowTitle
EN: Why hire me?
ES: ¿Por qué contratarme?

### home.sales.title
EN: Total transparency and control over your project
ES: Transparencia total y control sobre tu proyecto

### home.sales.body
EN: I work under an open-book model as a self-employed professional registered in Spain. You talk directly with the person who designs and builds your solution, with no middlemen or hidden costs: if your project requires a domain, server, or external service, I advise you to contract it directly in your name and at the provider’s real price. No opaque commissions or lock-in; the code and infrastructure are yours from day one.
ES: Trabajo bajo un modelo abierto (open-book) como profesional autónomo registrado en España. Hablas directamente con la persona que diseña y programa tu solución, sin intermediarios ni costes ocultos: si tu proyecto requiere contratar un dominio, servidor o servicio externo, te asesoro para que lo contrates directamente a tu nombre y al precio real del proveedor. Sin comisiones opacas ni ataduras; el código y la infraestructura son tuyos desde el primer día.

### home.sales.imageAlt
EN: Pixel-art representation of me selling something
ES: Representación en pixel-art de mí vendiendo algo

### home.contact.windowTitle
EN: Contact
ES: Contacto

### home.contact.h1
EN: Do you have a project in mind or need to strengthen your team?
ES: ¿Tienes un proyecto en mente o necesitas reforzar tu equipo?

### home.contact.body
EN: Briefly tell me what you need and we’ll review how I can help.
ES: Cuéntame brevemente qué necesitas y revisamos cómo puedo ayudarte.

### home.contact.cta
EN: Let’s talk
ES: Hablemos

### home.experience.title
EN: Proven experience in real environments
ES: Experiencia probada en entornos reales

### home.experience.1.title
EN: International Teams and Product
ES: Equipos Internacionales y Producto

### home.experience.1.body
EN: Over 10 years developing software remotely for tech companies and consultancies in the US, Germany, and Latin America, used to integrating quickly into distributed teams and production systems.
ES: Más de 10 años desarrollando software en remoto para empresas tecnológicas y consultoras de EE. UU., Alemania y Latinoamérica, acostumbrado a integrarme rápido en equipos distribuidos y sistemas en producción.

### home.experience.2.title
EN: Complex Interfaces, AI, and Data
ES: Interfaces Complejas, IA y Datos

### home.experience.2.body
EN: Experience building web applications with AI integrations, computer vision, and real-time data flows, turning complex logic into clear tools for the user.
ES: Experiencia construyendo aplicaciones web con integraciones de inteligencia artificial, visión por computador y flujos de datos en tiempo real, transformando lógica compleja en herramientas claras para el usuario.

### home.experience.3.title
EN: Engineering + Graphic Design
ES: Ingeniería + Diseño Gráfico

### home.experience.3.body
EN: A dual background combining solid frontend architecture (TypeScript, Vue.js, SvelteKit, React) with visual judgment, accessibility, and web performance from the first line of code.
ES: Doble formación que une arquitectura frontend sólida (TypeScript, Vue.js, SvelteKit, React) con criterio visual, accesibilidad y rendimiento web desde la primera línea de código.

### services.title
EN: Services
ES: Servicios

### services.subtitle
EN: Three concrete ways I can help you, always with direct communication, clean code, and full transparency.
ES: Tres formas concretas en las que puedo ayudarte, siempre con trato directo, código limpio y total transparencia.

### services.help
EN: Help
ES: Ayuda

### services.close
EN: Close
ES: Cerrar

### services.imageAlt
EN: Representative image of the service
ES: Imagen representativa del servicio

### services.index.title
EN: Index
ES: Índice de temas

### services.index.1
EN: Staff Augmentation
ES: Staff Augmentation

### services.index.2
EN: Web Development
ES: Desarrollo Web

### services.index.3
EN: Digital Solutions & Automation
ES: Soluciones y Automatización

### services.tab.1
EN: Teams
ES: Equipos

### services.tab.2
EN: Web
ES: Web

### services.tab.3
EN: Automation
ES: Automatización

### services.doubts.windowTitle
EN: Questions?
ES: ¿Dudas?

### services.doubts.title
EN: Not sure which one fits your case?
ES: ¿No tienes claro cuál encaja mejor con tu caso?

### services.doubts.body
EN: Write to me with what you need to solve and we'll figure out together the simplest, most direct option.
ES: Escríbeme con lo que necesitas resolver y vemos juntos cuál es la opción más sencilla y directa.

### services.doubts.cta
EN: Go to contact
ES: Ir a contacto

### services.panel1.title
EN: Senior Frontend Development (Staff Augmentation)
ES: Desarrollo Frontend Senior (Staff Augmentation)

### services.panel1.intro
EN: I join your product or engineering team as one more senior developer, bringing immediate execution and technical judgment without the friction of a traditional hiring process.
ES: Me integro en tu equipo de producto o ingeniería como un desarrollador senior más, aportando ejecución inmediata y criterio técnico sin la fricción de un proceso de contratación tradicional.

### services.panel1.listTitle
EN: Where I can add value:
ES: En qué puedo aportar valor:

### services.panel1.item1.title
EN: Product development and complex interfaces
ES: Desarrollo de producto e interfaces complejas

### services.panel1.item1.body
EN: Building reactive, fast, and accessible web applications with TypeScript, SvelteKit, Vue.js, and React.
ES: Construcción de aplicaciones web reactivas, rápidas y accesibles con TypeScript, SvelteKit, Vue.js y React.

### services.panel1.item2.title
EN: Architecture and design systems
ES: Arquitectura y sistemas de diseño

### services.panel1.item2.body
EN: Creating or migrating reusable component libraries from scratch or across frameworks, prioritizing web standards and maintainability.
ES: Creación o migración de librerías de componentes reutilizables desde cero o entre frameworks, priorizando estándares web y mantenibilidad.

### services.panel1.item3.title
EN: Quality and delivery cadence
ES: Calidad y ritmo de entrega

### services.panel1.item3.body
EN: Documented code, automated tests (unit and E2E), and workflows supported by AI tools to speed up iterations without neglecting architecture.
ES: Código documentado, pruebas automatizadas (unitarias y E2E) y flujos de trabajo apoyados en herramientas de IA para acelerar iteraciones sin descuidar la arquitectura.

### services.panel1.fieldsetLabel
EN: Engagement model
ES: Modalidad

### services.panel1.fieldsetBody
EN: Remote collaboration by the hour or an agreed monthly dedication, adapting to your tools (Git, Jira, Notion, Slack) and agile dynamics.
ES: Colaboración remota por horas o dedicación mensual acordada, adaptándome a vuestras herramientas (Git, Jira, Notion, Slack) y dinámicas ágiles.

### services.panel1.portfolioLink
EN: See team experience →
ES: Ver experiencia con equipos →

### services.panel2.title
EN: Web Design, Development, and Deployment
ES: Diseño, Desarrollo y Despliegue Web

### services.panel2.intro
EN: I handle the full lifecycle of your web presence, combining graphic design judgment with custom development so you get a fast, ownable, easy-to-maintain site.
ES: Me encargo del ciclo completo de tu presencia web, combinando criterio de diseño gráfico con desarrollo a medida para que tengas un sitio rápido, propio y fácil de mantener.

### services.panel2.listTitle
EN: What's included:
ES: Qué incluye el servicio:

### services.panel2.item1.title
EN: Functional UI/UX design
ES: Diseño UI/UX funcional

### services.panel2.item1.body
EN: Clear interfaces, designed so your visitors understand what you offer and how to contact you in seconds, adapted to mobile and desktop.
ES: Interfaces claras, pensadas para que tus visitantes entiendan qué ofreces y cómo contactarte en segundos, adaptadas a móvil y escritorio.

### services.panel2.item2.title
EN: Development without baggage
ES: Desarrollo sin lastres

### services.panel2.item2.body
EN: Sites built on modern web standards, lightweight and optimized to load fast and rank well, avoiding unnecessary heavy templates.
ES: Sitios construidos sobre estándares web modernos, ligeros y optimizados para cargar rápido y posicionar bien en buscadores, evitando plantillas pesadas innecesarias.

### services.panel2.item3.title
EN: Open-book deployment and infrastructure
ES: Despliegue e infraestructura open-book

### services.panel2.item3.body
EN: I set up your domain, SSL certificates, and server directly in your name and with the provider best suited to your budget, with no hidden costs or lock-in.
ES: Configuro tu dominio, certificados SSL y servidor directamente a tu nombre y con el proveedor más adecuado para tu presupuesto, sin sobrecostes ocultos ni dependencias.

### services.panel2.fieldsetLabel
EN: Ideal for
ES: Ideal para

### services.panel2.fieldsetBody
EN: Freelancers, creative studios, and small businesses that want to launch or renovate their professional website end to end.
ES: Autónomos, estudios creativos y pequeños negocios que quieren lanzar o renovar su web profesional de principio a fin.

### services.panel2.portfolioLink
EN: See developed websites →
ES: Ver webs desarrolladas →

### services.panel3.title
EN: Digital Solutions and Automation
ES: Soluciones Digitales y Automatización

### services.panel3.intro
EN: Many businesses lose hours every week on manual tasks or struggle with disconnected tools. I design lightweight, pragmatic technical solutions to solve concrete operational problems.
ES: Muchos negocios pierden horas cada semana en tareas manuales o lidian con herramientas desconectadas. Diseño soluciones técnicas ligeras y pragmáticas para resolver problemas operativos concretos.

### services.panel3.listTitle
EN: Examples of what I build:
ES: Ejemplos de lo que construyo:

### services.panel3.item1.title
EN: Process automation
ES: Automatización de procesos

### services.panel3.item1.body
EN: Scripts and flows that connect tools, process files, or remove repetitive day-to-day tasks.
ES: Scripts y flujos que conectan herramientas, procesan archivos o eliminan tareas repetitivas del día a día.

### services.panel3.item2.title
EN: Data extraction and cleaning
ES: Extracción y limpieza de datos

### services.panel3.item2.body
EN: Web scrapers and custom utilities to gather structured public information and turn it into useful data for your business.
ES: Web scrapers y utilidades a medida para recopilar información pública estructurada y convertirla en datos útiles para tu negocio.

### services.panel3.item3.title
EN: Internal tools and prototypes
ES: Herramientas internas y prototipos

### services.panel3.item3.body
EN: Small custom web apps or practical AI integrations to streamline specific tasks without paying for expensive corporate licenses.
ES: Pequeñas aplicaciones web a medida o integraciones prácticas con IA para agilizar gestiones específicas sin tener que pagar licencias corporativas costosas.

### services.panel3.item4.title
EN: Honest technical consulting
ES: Asesoría técnica honesta

### services.panel3.item4.body
EN: A review of your current stack or guidance to make technology decisions with good judgment before investing time or money.
ES: Revisión de tu stack actual o acompañamiento para tomar decisiones tecnológicas con criterio antes de invertir tiempo o dinero.

### services.panel3.fieldsetLabel
EN: Ideal for
ES: Ideal para

### services.panel3.fieldsetBody
EN: Small shops, independent professionals, and operations teams that need to solve a specific bottleneck.
ES: Pequeños comercios, profesionales independientes y equipos operativos que necesitan resolver un cuello de botella puntual.

### portfolio.title
EN: Portfolio
ES: Portafolio

### portfolio.subtitle
EN: Real projects, production code, and verifiable proof of work.
ES: Proyectos reales, código en producción y prueba de trabajo verificable.

### portfolio.index.title
EN: Project index
ES: Índice de proyectos

### portfolio.index.1
EN: Staff Augmentation
ES: Staff Augmentation

### portfolio.index.2
EN: Web Development
ES: Desarrollo Web

### portfolio.tab.1
EN: Teams
ES: Equipos

### portfolio.tab.2
EN: Web
ES: Web

### portfolio.cta.windowTitle
EN: Let’s talk?
ES: ¿Hablamos?

### portfolio.cta.title
EN: Looking for something similar for your project or team?
ES: ¿Buscas algo similar para tu proyecto o equipo?

### portfolio.cta.body
EN: Tell me what you need to build or solve and we’ll figure out how to approach it.
ES: Cuéntame qué necesitas construir o resolver y vemos cómo enfocarlo.

### portfolio.cta.button
EN: Go to contact
ES: Ir a contacto

### portfolio.details.open
EN: + Technical details
ES: + Detalles técnicos

### portfolio.details.close
EN: − Hide technical details
ES: − Ocultar detalles técnicos

### portfolio.section1.title
EN: Staff Augmentation
ES: Staff Augmentation

### portfolio.section2.title
EN: Web Development
ES: Desarrollo Web

### portfolio.p1.name
EN: reverse.fashion
ES: reverse.fashion

### portfolio.p1.meta
EN: Berlin, Germany · Remote · Current client (since Jun 2025)
ES: Berlín, Alemania · Remoto · Cliente actual (desde jun. 2025)

### portfolio.p1.summary
EN: Senior frontend development for a circular-economy platform that integrates computer vision to automate textile sorting and recycling.
ES: Desarrollo frontend senior para una plataforma de economía circular que integra visión artificial para automatizar la clasificación y el reciclaje textil.

### portfolio.p1.item1.title
EN: High-precision operational interfaces
ES: Interfaces operativas de alta precisión

### portfolio.p1.item1.body
EN: Building reactive Vue.js and TypeScript views connected to automated computer-vision sorting flows.
ES: Construcción de vistas reactivas en Vue.js y TypeScript conectadas a flujos de clasificación automatizada por computer vision.

### portfolio.p1.item2.title
EN: Scalable, maintainable architecture
ES: Arquitectura escalable y mantenible

### portfolio.p1.item2.body
EN: Standardizing UI components and styles with Tailwind CSS to ship new features faster without technical debt.
ES: Estandarización de componentes UI y estilos con Tailwind CSS para acelerar nuevas funcionalidades sin deuda técnica.

### portfolio.p1.item3.title
EN: Integrated remote collaboration
ES: Colaboración remota integrada

### portfolio.p1.item3.body
EN: Working directly with the engineering and product team in Berlin under agile dynamics and continuous delivery.
ES: Trabajo directo con el equipo de ingeniería y producto en Berlín bajo dinámicas ágiles y entregas continuas.

### portfolio.p1.fieldsetLabel
EN: Testimonial
ES: Testimonio

### portfolio.p1.quote
EN: "Space reserved for reverse.fashion testimonial"
ES: "Espacio reservado para testimonio de reverse.fashion"

### portfolio.p1.author
EN: — Engineering / Product Team, reverse.fashion
ES: — Equipo de Ingeniería / Producto, reverse.fashion

### portfolio.p2.name
EN: The Latin Bros
ES: The Latin Bros

### portfolio.p2.meta
EN: London, UK · Custom commercial website
ES: Londres, Reino Unido · Web comercial a medida

### portfolio.p2.summary
EN: An instant-loading digital showcase for Latin street-food stalls at two London markets (Maltby Street and Greenwich Market), designed to convert mobile visits in seconds.
ES: Escaparate digital de carga instantánea para puestos de comida callejera latina en dos mercados de Londres (Maltby Street y Greenwich Market), diseñado para convertir visitas móviles en segundos.

### portfolio.p2.item1.title
EN: Maximum speed without JavaScript
ES: Velocidad máxima sin JavaScript

### portfolio.p2.item1.body
EN: An ultra-light static site with 100% CSS animations (@keyframes) that loads instantly even with poor coverage at street markets.
ES: Sitio estático ultra-ligero con animaciones 100% en CSS (@keyframes) para cargar al instante incluso con mala cobertura en mercados callejeros.

### portfolio.p2.item2.title
EN: Actionable information at a glance
ES: Información accionable al momento

### portfolio.p2.item2.body
EN: Clear cards for both locations with hours, maps, menus, and direct links to Instagram, TikTok, and Too Good To Go.
ES: Fichas claras para sus dos ubicaciones con horarios, mapas, cartas y enlaces directos a Instagram, TikTok y Too Good To Go.

### portfolio.p2.item3.title
EN: Turnkey delivery
ES: Entrega llave en mano

### portfolio.p2.item3.body
EN: Design aligned with their visual identity, WebP image optimization, domain/DNS setup, and static deployment.
ES: Diseño alineado con su identidad visual, optimización de imágenes a WebP, configuración de dominio/DNS y despliegue estático.

### portfolio.p2.detail1
EN: A complete design-token system via CSS Custom Properties with fluid scaling (dvw).
ES: Sistema completo de design tokens mediante CSS Custom Properties con escalado fluido (dvw).

### portfolio.p2.detail2
EN: 3D animations (perspective + rotateY) on menu buttons and visual effects with no dependencies or runtime JS.
ES: Animaciones 3D (perspective + rotateY) en botones de menú y efectos visuales sin dependencias ni runtime JS.

### portfolio.p2.detail3
EN: An automated build pipeline with CSS minification (cssnano) and full SEO/Open Graph.
ES: Pipeline de automatización de build con minificación CSS (cssnano) y SEO/Open Graph completo.

### portfolio.p2.visit
EN: ↗ Visit thelatinbros.com
ES: ↗ Visitar thelatinbros.com

### portfolio.p2.fieldsetLabel
EN: Testimonial
ES: Testimonio

### portfolio.p2.quote
EN: "Space reserved for The Latin Bros testimonial"
ES: "Espacio reservado para testimonio de The Latin Bros"

### portfolio.p2.author
EN: — Founders, The Latin Bros
ES: — Fundadores, The Latin Bros

### portfolio.p3.name
EN: Dulce Ilustra
ES: Dulce Ilustra

### portfolio.p3.meta
EN: Barcelona, Spain · Bilingual gallery portfolio
ES: Barcelona, España · Portafolio galería bilingüe

### portfolio.p3.summary
EN: An editorial, bilingual (Spanish/English) gallery portfolio showcasing 48 works of illustration, oil painting, and comics, oriented toward commissions and collaborations.
ES: Portafolio tipo galería editorial y bilingüe (español/inglés) para exhibir 48 obras de ilustración, pintura al óleo y cómic, orientado a encargos y colaboraciones.

### portfolio.p3.item1.title
EN: Gallery of 48 works with smooth navigation
ES: Galería de 48 obras con navegación fluida

### portfolio.p3.item1.body
EN: Category organization with a native modal viewer (<dialog>), previous/next navigation, and shareable URLs per work.
ES: Organización por categorías con visor modal nativo (<dialog>), navegación anterior/siguiente y URLs compartibles por obra.

### portfolio.p3.item2.title
EN: Clean, readable bilingual system
ES: Sistema bilingüe limpio y legible

### portfolio.p3.item2.body
EN: A dual Spanish/English architecture with typographic hierarchy and per-language visual coding without overloading the interface.
ES: Arquitectura dual español/inglés con jerarquía tipográfica y codificación visual por idioma sin sobrecargar la interfaz.

### portfolio.p3.item3.title
EN: A note on this site’s art
ES: Nota sobre el arte de esta web

### portfolio.p3.item3.body
EN: Dulce (@dulceilustra) is also the illustrator behind all the original pixel art you see on this site.
ES: Dulce (@dulceilustra) es también la ilustradora detrás de todo el pixel art original que ves en este sitio.

### portfolio.p3.detail1
EN: A Vanilla JS link-prefetching layer that preloads the gallery on load and each work on hover, focus, or touch.
ES: Capa de link-prefetching en Vanilla JS que precarga la galería al iniciar y cada obra al pasar el cursor, enfocar o tocar.

### portfolio.p3.detail2
EN: A touch and drag carousel for comics plus a video player with custom controls and no external libraries.
ES: Carrusel táctil y de arrastre para cómics + reproductor de vídeo con controles personalizados sin librerías externas.

### portfolio.p3.detail3
EN: Accessible semantic markup (lang, sr-only, keyboard navigation) and an optimized static pipeline.
ES: Marcado semántico accesible (lang, sr-only, navegación por teclado) y pipeline estático optimizado.

### portfolio.p3.visit
EN: ↗ Visit dulceilustra.com
ES: ↗ Visitar dulceilustra.com

### portfolio.p3.fieldsetLabel
EN: Testimonial
ES: Testimonio

### portfolio.p3.quote
EN: "Space reserved for Dulce Ilustra testimonial"
ES: "Espacio reservado para testimonio de Dulce Ilustra"

### portfolio.p3.author
EN: — Dulce Ilustra
ES: — Dulce Ilustra

### editor.properties
EN: Properties
ES: Propiedades

### editor.effects
EN: Effects
ES: Efectos

### editor.lighting
EN: Lighting
ES: Iluminación

### editor.style
EN: Style
ES: Estilo

### editor.colors
EN: Colors
ES: Colores

### editor.custom
EN: Custom
ES: Personalizado

### editor.reverseColors
EN: Reverse colors
ES: Invertir colores

### editor.pattern
EN: Pattern
ES: Patrón

### editor.size
EN: Size
ES: Tamaño

### editor.sizeAuto
EN: Auto (detect)
ES: Auto (detectar)

### editor.theme
EN: Theme
ES: Tema

### editor.distortion
EN: Distortion
ES: Distorsión

### editor.type
EN: Type
ES: Tipo

### editor.distortion.none
EN: None
ES: Ninguno

### editor.distortion.swirl
EN: Swirl
ES: Remolino

### editor.distortion.fisheye
EN: Fisheye
ES: Ojo de pez

### editor.distortion.sineWave
EN: Sine Wave
ES: Onda senoidal

### editor.lighting.none
EN: None
ES: Ninguno

### editor.lighting.bevel
EN: Bevel
ES: Bisel

### editor.lighting.gradient
EN: Gradient
ES: Degradado

### editor.lighting.vignette
EN: Vignette
ES: Viñeta

### editor.slider.distortionStrength
EN: Distortion Strength
ES: Intensidad de distorsión

### editor.slider.lightStrength
EN: Light Strength
ES: Intensidad de luz

### editor.slider.bevelWidth
EN: Bevel Width
ES: Ancho de bisel

### editor.slider.lightAngle
EN: Light Angle
ES: Ángulo de luz

### editor.slider.blend
EN: Blend
ES: Mezcla

### editor.slider.noise
EN: Noise
ES: Ruido

### editor.slider.ditherStrength
EN: Dither Strength
ES: Intensidad de dithering

### editor.slider.ditherLevels
EN: Dither Levels
ES: Niveles de dithering

### editor.slider.variation
EN: Variation
ES: Variación

### editor.slider.angle
EN: Angle
ES: Ángulo

### editor.slider.scale
EN: Scale
ES: Escala

### editor.slider.center
EN: Center
ES: Centro

### editor.slider.pixelate
EN: Pixelate
ES: Pixelar

### editor.checkbox.dither
EN: Dither
ES: Dithering

### editor.download
EN: Download Wallpaper
ES: Descargar wallpaper

### editor.downloadError
EN: Failed to export image
ES: Error al exportar la imagen

## Wallpaper themes

Single-language labels (not translated).

### default
Label: Default

### blissful-experience
Label: Blissful Experience

### ok-luis
Label: ok-Luis

### solar-flare
Label: Solar Flare

### teal-95
Label: Teal 95

## Color palettes

Single-language labels (not translated).

### default
Label: Default

### bliss
Label: Bliss

### solar
Label: Solar

### sql-injection-purple
Label: SQL Injection Purple

### teal-95
Label: Teal 95

## Shader presets

Single-language labels (not translated).

### bars
Label: Bars

### circle
Label: Circle

### diamond
Label: Diamond

### dunes
Label: Dunes

### hexagon
Label: Hexagon

### plasma
Label: Plasma

### spark
Label: Spark

### terrain
Label: Terrain

### waves
Label: Waves

## Site metadata (index.html)

Static metadata in index.html. Currently Spanish only (the live page
title is set at runtime from the i18n `site.title`).

### index.title
Value: Luis Saturno — Desarrollo Web

### index.metaDescription
Value: Desarrollo web a medida, interfaces limpias y soluciones digitales. Desarrollador Frontend Senior en Barcelona.

### index.ogTitle
Value: Luis Saturno — Desarrollo Web

### index.ogDescription
Value: Desarrollo web a medida, interfaces limpias y soluciones digitales.

