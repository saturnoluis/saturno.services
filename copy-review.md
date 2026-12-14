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
EN: Luis Saturno - Web Solutions
ES: Luis Saturno - Soluciones Web

### notFound.title
EN: Page not found
ES: Página no encontrada

### notFound.body
EN: The page you're looking for doesn't exist or has moved.
ES: La página que buscas no existe o se ha movido.

### notFound.cta
EN: Back to home
ES: Volver al inicio

### taskbar.aria
EN: Site navigation
ES: Navegación del sitio

### taskbar.menu
EN: Menu
ES: Menú

### taskbar.toggleTheme
EN: Toggle theme
ES: Cambiar tema

### taskbar.switchToEnglish
EN: Switch to English
ES: Cambiar a inglés

### taskbar.switchToSpanish
EN: Switch to Spanish
ES: Cambiar a español

### menu.aria
EN: Main menu
ES: Menú principal

### menu.home.title
EN: Home
ES: Inicio

### menu.home.description
EN: Back to the start
ES: Volver al inicio

### menu.about.title
EN: About me
ES: Sobre mí

### menu.about.description
EN: My background, stack, and how I work
ES: Mi trayectoria, mi stack y cómo trabajo

### menu.editor.title
EN: Wallpaper editor
ES: Editor de wallpaper

### menu.editor.description
EN: Design and download your own wallpaper
ES: Crea y descarga tu propio wallpaper

### menu.contact.title
EN: Contact
ES: Contacto

### menu.contact.description
EN: Let's get in touch
ES: Pongámonos en contacto

### menu.services.title
EN: Services
ES: Servicios

### menu.services.description
EN: How we can work together
ES: Cómo podemos trabajar juntos

### menu.portfolio.title
EN: Portfolio
ES: Portafolio

### menu.portfolio.description
EN: Real projects and production work
ES: Proyectos reales y trabajo en producción

### footer.signature
EN: Luis Saturno · Barcelona
ES: Luis Saturno · Barcelona

### help.dismiss
EN: Dismiss
ES: Ocultar

### about.title
EN: About me
ES: Sobre mí

### about.help
EN: Help
ES: Ayuda

### about.helpBody
EN: This window works like a desktop app: drag the title bar to move it, resize from the edges, and use the close button to return home. The Menu button jumps to any page.
ES: Esta ventana funciona como una app de escritorio: arrastra la barra de título para moverla, redimensiona desde los bordes y usa el botón de cerrar para volver al inicio. El botón Menú te lleva a cualquier página.

### about.close
EN: Close
ES: Cerrar

### about.imageAlt
EN: Pixel-art illustration of Luis Saturno and his dog Napo
ES: Ilustración en pixel-art de Luis Saturno y su perro Napo

### about.greeting
EN: Hi, I’m Luis Saturno
ES: Hola, soy Luis Saturno

### about.subtitle
EN: Senior Frontend Developer, Computer Engineer, and Graphic Designer in Barcelona.
ES: Desarrollador Frontend Senior, Ingeniero en Computación y Diseñador Gráfico en Barcelona.

### about.body.1
EN: For over 10 years, I’ve built digital products remotely for startups and tech companies across Latin America, Europe, and the US, from e-commerce and finance platforms to AI-powered automation tools.
ES: Llevo más de 10 años construyendo productos digitales en remoto para startups y empresas tecnológicas de Latinoamérica, Europa y EE. UU., desde plataformas de comercio electrónico y finanzas hasta herramientas con inteligencia artificial.

### about.body.2
EN: My background combines Computer Engineering and Graphic Design. That’s why I care just as much about clean architecture under the hood as I do about an interface feeling fast, intuitive, and pleasant to use.
ES: Mi formación une Ingeniería en Computación y Diseño Gráfico. Por eso me importa tanto que una aplicación sea sólida por dentro como que se sienta rápida, intuitiva y agradable por fuera.

### about.body.3
EN: I pair solid web fundamentals (HTML, CSS, JavaScript, and TypeScript) with an AI-integrated workflow to ship faster without sacrificing code quality or maintainability. Today, I bring that approach to both engineering teams and independent businesses looking for a reliable technical partner.
ES: Combino fundamentos web sólidos (HTML, CSS, JavaScript y TypeScript) con un flujo de trabajo integrado con IA para iterar rápido sin comprometer la calidad ni el mantenimiento del código. Hoy aplico ese enfoque tanto en equipos de ingeniería como en negocios independientes que buscan un socio técnico confiable.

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
EN: Originally from Venezuela, I lived in Argentina for almost nine years, where I picked up drinking mate, working with ceramics, and the value of good friendships. In 2024 I moved to Barcelona, where I live with my wife and our dog Napo (also Argentine, and widely recognized as the best dog in the world 🐶). Away from the code editor, you’ll find me tinkering with Linux and free software, reading sci-fi, or hunting for great places to eat around the city. Think we’d work well together? Feel free to␠
ES: Originario de Venezuela, viví casi nueve años en Argentina, donde aprendí a tomar mate, trabajar con cerámica y valorar las buenas amistades. En 2024 me mudé a Barcelona, donde vivo con mi esposa y nuestro perro Napo (también argentino y reconocido mundialmente como el mejor perro del mundo 🐶). Lejos del editor de código, suelo explorar Linux y el software libre, leer ciencia ficción o descubrir buenos lugares para comer por la ciudad. ¿Crees que haríamos buen equipo? Te invito a␠

### about.more.contact
EN: reach out
ES: escribirme

### about.more.imageAlt
EN: Pixel-art illustration of a desk with a retro laptop and framed art.
ES: Ilustración en pixel-art de un escritorio con un portátil retro y arte enmarcado.

### contact.title
EN: Contact
ES: Contacto

### contact.scrollRegion
EN: Contact content
ES: Contenido de contacto

### contact.help
EN: Help
ES: Ayuda

### contact.helpBody
EN: Reach me by email or WhatsApp. I read every message and reply within 24-48 business hours. If your mail app is not set up, use "Copy email".
ES: Escríbeme por email o WhatsApp. Leo cada mensaje y respondo en 24-48 horas laborables. Si tu cliente de correo no está configurado, usa «Copiar email».

### contact.close
EN: Close
ES: Cerrar

### contact.hero.body
EN: Have a project in mind or looking to reinforce your engineering team? Write to me directly at
ES: ¿Tienes un proyecto en mente o buscas reforzar tu equipo técnico? Escríbeme directamente a

### contact.hero.emailEmoji
EN: 👋
ES: 👋

### contact.before.title
EN: To get started faster
ES: Para iniciar más rápido

### contact.before.body
EN: No need for a formal spec sheet; just send a few lines covering:
ES: No hace falta un documento técnico cerrado; con unas pocas líneas me basta:

### contact.before.item1
EN: What you want to build or solve (a website, team support, an automation, or consulting).
ES: Qué necesitas construir o resolver (una web, apoyo para tu equipo, una automatización o una consultoría).

### contact.before.item2
EN: Where things stand right now and any target timeline you have in mind.
ES: En qué punto estás ahora mismo y si tienes alguna fecha o plazo en mente.

### contact.before.services
EN: Want a closer look at how we can work together? Check out my␠
ES: ¿Quieres ver en detalle cómo podemos trabajar juntos? Échale un vistazo a mis␠

### contact.before.servicesLink
EN: services
ES: servicios

### contact.whatsapp
EN: WhatsApp
ES: WhatsApp

### contact.commitment.title
EN: What happens next?
ES: ¿Qué pasa después?

### contact.commitment.lead
EN: Typical reply time: 24-48 business hours
ES: Tiempo habitual de respuesta: 24-48h laborables

### contact.commitment.body
EN: I read every message myself and reply within 24 to 48 business hours. I’ll give you an honest take on whether I’m the right fit and, if so, suggest a quick call to map out next steps.
ES: Leo todos los mensajes personalmente y respondo en un plazo de 24 a 48 horas laborables. Te diré con total honestidad si soy la persona adecuada para el proyecto y, si encaja, proponemos una llamada breve para definir los siguientes pasos.

### contact.copyEmail
EN: Copy email
ES: Copiar email

### contact.copied
EN: Copied!
ES: ¡Copiado!

### contact.imageAlt
EN: Pixel-art illustration of my dog Napo trying to answer a phone call
ES: Ilustración en pixel-art de mi perro Napo intentando atender una llamada

### editor.title
EN: Wallpaper Editor
ES: Editor de wallpaper

### editor.help
EN: Help
ES: Ayuda

### editor.helpBody
EN: Tune the wallpaper with these controls. Changing the four colors re-themes the entire site instantly. Use "Download wallpaper" to export it at the chosen size.
ES: Ajusta el wallpaper con estos controles. Cambiar los cuatro colores re-tematiza toda la interfaz del sitio al instante. Usa «Descargar wallpaper» para exportarlo en el tamaño elegido.

### editor.close
EN: Close
ES: Cerrar

### home.hero.windowTitle
EN: Luis Saturno - Home
ES: Luis Saturno - Inicio

### home.hero.imageAlt
EN: Pixel-art illustration of Luis Saturno and his dog Napo
ES: Ilustración en pixel-art de Luis Saturno y su perro Napo

### home.hero.h1
EN: Custom web development, clean interfaces, and digital solutions without the bloat.
ES: Desarrollo web a medida, interfaces limpias y soluciones digitales sin complicaciones.

### home.hero.body
EN: I’m a Senior Frontend Developer and Computer Engineer in Barcelona. With 10+ years of experience and a background in graphic design, I partner with tech teams and small businesses to ship fast, maintainable, well-crafted software.
ES: Soy Desarrollador Frontend Senior e Ingeniero en Computación en Barcelona. Con más de 10 años de experiencia y formación en diseño gráfico, trabajo con equipos técnicos y pequeños negocios para crear software rápido, mantenible y bien diseñado.

### home.hero.cta
EN: More about me
ES: Más sobre mí

### home.scrollCue
EN: Scroll to see more
ES: Desplázate para ver más

### home.services.title
EN: What I do
ES: Lo que hago

### home.services.body
EN: Direct collaboration: no middlemen, no agency overhead. Whether joining your engineering team or building a custom tool from scratch, I deliver clean code and clear results.
ES: Colaboración directa, sin intermediarios ni estructuras innecesarias. Ya sea sumándome a tu equipo técnico o construyendo una herramienta desde cero, entrego código limpio y resultados claros.

### home.services.infoTitle
EN: Best for...
ES: Ideal para...

### home.services.card1.title
EN: Frontend for Teams
ES: Frontend para Equipos

### home.services.card1.body
EN: I plug directly into your workflow to build product features, shape frontend architecture, and scale component systems with an AI-accelerated cadence.
ES: Me integro directo en tu flujo de trabajo para desarrollar producto, liderar arquitectura frontend y escalar sistemas de componentes con un ritmo ágil potenciado por IA.

### home.services.card1.info
EN: Startups and product teams needing immediate senior execution and strong UI judgment.
ES: Startups y equipos de producto que necesitan ejecución senior inmediata y buen criterio visual.

### home.services.card2.title
EN: Custom Websites
ES: Webs a Medida

### home.services.card2.body
EN: End-to-end design, development, and deployment of fast, responsive websites built on modern web standards, with no heavy templates.
ES: Diseño, desarrollo y despliegue completo de sitios rápidos y adaptables con estándares modernos, sin plantillas pesadas.

### home.services.card2.info
EN: Freelancers, studios, and small businesses wanting a sharp, ownable online presence.
ES: Autónomos, estudios y pequeños negocios que buscan una presencia web profesional y propia.

### home.services.card3.title
EN: Tools & Automation
ES: Herramientas y Automatización

### home.services.card3.body
EN: Lightweight scripts, data scrapers, AI automations, and internal tools that eliminate repetitive work without enterprise bloat.
ES: Scripts ligeros, extractores de datos, automatizaciones con IA y herramientas internas para eliminar tareas repetitivas sin software innecesario.

### home.services.card3.info
EN: Teams and professionals tired of manual bottlenecks or looking for honest technical advice.
ES: Negocios y profesionales cansados de tareas manuales o que buscan criterio técnico honesto.

### home.services.details
EN: Explore services
ES: Explorar servicios

### home.services.detailsShort
EN: Details
ES: Detalles

### home.sales.windowTitle
EN: How I work
ES: Cómo trabajo

### home.sales.title
EN: Open-book process, real-world results
ES: Trabajo transparente, resultados reales

### home.sales.body
EN: As a registered freelancer in Spain, I work under a strict open-book model: you deal directly with the person writing the code, and every domain, server, or external tool is registered in your name at cost, with no markups and no lock-in. Want to see how that looks in practice?
ES: Como profesional autónomo registrado en España, trabajo bajo un modelo transparente (open-book): tratas directo con quien escribe el código y cada dominio, servidor o servicio se contrata a tu nombre y al precio real, sin comisiones ni ataduras. ¿Quieres ver cómo se traduce esto en proyectos reales?

### home.sales.cta
EN: See my portfolio
ES: Ver portafolio

### home.sales.imageAlt
EN: Pixel-art illustration representing my portfolio
ES: Ilustración en pixel-art que representa mi portafolio

### home.contact.windowTitle
EN: Contact
ES: Contacto

### home.contact.h1
EN: Have a project in mind or need to reinforce your team?
ES: ¿Tienes un proyecto en mente o buscas reforzar tu equipo?

### home.contact.body
EN: Tell me briefly what you’re building and let’s figure out the best way forward.
ES: Cuéntame brevemente qué quieres construir y vemos juntos la mejor forma de encararlo.

### home.contact.cta
EN: Let’s talk
ES: Hablemos

### home.experience.title
EN: Track record
ES: Trayectoria

### home.experience.1.title
EN: Distributed Teams
ES: Equipos Distribuidos

### home.experience.1.body
EN: 10+ years shipping production software remotely for companies in the US, Germany, and Latin America.
ES: Más de 10 años desarrollando software en remoto para empresas de EE. UU., Alemania y Latinoamérica.

### home.experience.2.title
EN: Complex UI & AI
ES: Interfaces Complejas e IA

### home.experience.2.body
EN: Hands-on experience with AI integrations, computer vision, and real-time data turned into clear user workflows.
ES: Experiencia real integrando IA, visión artificial y datos en tiempo real en flujos claros para el usuario.

### home.experience.3.title
EN: Code + Visual Craft
ES: Código + Diseño Visual

### home.experience.3.body
EN: Dual training in Computer Engineering and Graphic Design: performance, accessibility, and visual polish from day one.
ES: Doble formación en Ingeniería y Diseño Gráfico: rendimiento, accesibilidad y cuidado visual desde el primer día.

### services.title
EN: Services
ES: Servicios

### services.subtitle
EN: Three ways we can work together, always with direct communication, clean code, and zero hidden agendas.
ES: Tres formas en las que podemos trabajar juntos, siempre con trato directo, código limpio y total transparencia.

### services.help
EN: Help
ES: Ayuda

### services.close
EN: Close
ES: Cerrar

### services.panel1.imageAlt
EN: Pixel-art illustration of a group of people collaborating
ES: Ilustración en pixel-art de un grupo de personas colaborando

### services.panel2.imageAlt
EN: Pixel-art illustration of a retro web browser on a desktop
ES: Ilustración en pixel-art de un navegador web retro sobre un escritorio

### services.panel3.imageAlt
EN: Pixel-art illustration of a friendly robot waving
ES: Ilustración en pixel-art de un robot saludando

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
EN: Not sure which option fits best?
ES: ¿No tienes claro qué opción encaja mejor?

### services.doubts.body
EN: Send me a quick note about what you’re trying to solve and we’ll pick the simplest path together.
ES: Escríbeme con lo que necesitas resolver y definimos juntos el camino más simple y directo.

### services.doubts.cta
EN: Go to contact
ES: Ir a contacto

### services.panel1.title
EN: Senior Frontend Development (Staff Augmentation)
ES: Desarrollo Frontend Senior (Staff Augmentation)

### services.panel1.intro
EN: I join your product or engineering team as another senior developer, bringing immediate execution and architectural judgment without traditional hiring friction.
ES: Me sumo a tu equipo de producto o ingeniería como un desarrollador senior más, aportando ejecución inmediata y criterio técnico sin la fricción de un proceso de selección tradicional.

### services.panel1.listTitle
EN: Where I contribute:
ES: Dónde aporto valor:

### services.panel1.item1.title
EN: Product engineering & complex UIs
ES: Ingeniería de producto e interfaces complejas

### services.panel1.item1.body
EN: Building fast, accessible, reactive web applications across modern JavaScript frameworks, adapting quickly to your existing stack.
ES: Desarrollo de aplicaciones web reactivas, rápidas y accesibles en ecosistemas JavaScript modernos, adaptándome rápido a tu stack actual.

### services.panel1.item2.title
EN: Architecture & design systems
ES: Arquitectura y sistemas de diseño

### services.panel1.item2.body
EN: Creating, maintaining, or migrating reusable component libraries with a focus on web standards, scalability, and long-term maintainability.
ES: Creación, mantenimiento o migración de librerías de componentes reutilizables priorizando estándares web, escalabilidad y mantenibilidad.

### services.panel1.item3.title
EN: Quality & delivery velocity
ES: Calidad y velocidad de entrega

### services.panel1.item3.body
EN: Clear documentation, automated testing, and AI-assisted development workflows that speed up delivery without cutting architectural corners.
ES: Documentación clara, pruebas automatizadas y flujos de trabajo potenciados con IA para acelerar entregas sin descuidar la arquitectura.

### services.panel1.fieldsetLabel
EN: Engagement model
ES: Modalidad

### services.panel1.fieldsetBody
EN: Remote collaboration by the hour or on a monthly retainer, plugging right into your tools (Git, Jira, Notion, Slack) and agile rituals.
ES: Colaboración remota por horas o dedicación mensual acordada, integrándome directo a tus herramientas (Git, Jira, Notion, Slack) y dinámicas ágiles.

### services.panel1.portfolioLink
EN: See team experience →
ES: Ver experiencia con equipos →

### services.panel2.title
EN: Web Design, Development, and Deployment
ES: Diseño, Desarrollo y Despliegue Web

### services.panel2.intro
EN: I handle the full lifecycle of your web presence, combining visual and interface design with custom code so you get a fast, ownable site.
ES: Me encargo del ciclo completo de tu presencia web, combinando diseño visual y de interfaces con desarrollo a medida para que tengas un sitio rápido y 100% tuyo.

### services.panel2.listTitle
EN: What's included:
ES: Qué incluye el servicio:

### services.panel2.item1.title
EN: Clear, functional UI/UX
ES: Diseño UI/UX claro y funcional

### services.panel2.item1.body
EN: Clean layouts built so visitors immediately understand what you offer and how to reach you, across mobile and desktop.
ES: Interfaces limpias diseñadas para que quien entra entienda al instante qué ofreces y cómo contactarte, tanto en móvil como en escritorio.

### services.panel2.item2.title
EN: Lean, dependency-free code
ES: Código ligero y sin ataduras

### services.panel2.item2.body
EN: Sites built on modern web standards that load fast and rank well, free from bloated templates or third-party platform lock-in.
ES: Sitios construidos sobre estándares web modernos que cargan rápido y posicionan bien, sin plantillas pesadas ni ataduras a plataformas de terceros.

### services.panel2.item3.title
EN: Open-book deployment & hosting
ES: Despliegue e infraestructura open-book

### services.panel2.item3.body
EN: I configure your domain, SSL certificates, and server directly in your name with the provider that best fits your budget, with zero hidden markups.
ES: Configuro tu dominio, certificados SSL y servidor directamente a tu nombre con el proveedor que mejor se ajuste a tu presupuesto, sin sobrecostes ocultos.

### services.panel2.fieldsetLabel
EN: Ideal for
ES: Ideal para

### services.panel2.fieldsetBody
EN: Freelancers, creative studios, and small businesses looking to launch or overhaul their website end to end.
ES: Autónomos, estudios creativos y pequeños negocios que quieren lanzar o renovar su web profesional de principio a fin.

### services.panel2.portfolioLink
EN: See developed websites →
ES: Ver webs desarrolladas →

### services.panel3.title
EN: Digital Solutions and Automation
ES: Soluciones Digitales y Automatización

### services.panel3.intro
EN: Many businesses lose hours every week to manual tasks or disconnected tools. I build lightweight, pragmatic solutions to fix concrete operational bottlenecks.
ES: Muchos negocios pierden horas cada semana en tareas manuales o lidiando con herramientas desconectadas. Diseño soluciones ligeras y pragmáticas para resolver problemas operativos concretos.

### services.panel3.listTitle
EN: Examples of what I build:
ES: Ejemplos de lo que construyo:

### services.panel3.item1.title
EN: Process automation
ES: Automatización de procesos

### services.panel3.item1.body
EN: Scripts and workflows that connect tools, process files, and eliminate repetitive day-to-day tasks.
ES: Scripts y flujos que conectan herramientas, procesan archivos y eliminan tareas repetitivas del día a día.

### services.panel3.item2.title
EN: Data extraction and cleaning
ES: Extracción y limpieza de datos

### services.panel3.item2.body
EN: Custom scrapers and utilities to gather structured public data and turn it into usable information for your business.
ES: Web scrapers y utilidades a medida para recopilar información pública estructurada y convertirla en datos útiles para tu negocio.

### services.panel3.item3.title
EN: Internal tools and prototypes
ES: Herramientas internas y prototipos

### services.panel3.item3.body
EN: Focused internal web apps or practical AI integrations that streamline operations without expensive enterprise licenses.
ES: Pequeñas aplicaciones web internas o integraciones prácticas con IA para agilizar gestiones sin pagar licencias corporativas costosas.

### services.panel3.item4.title
EN: Honest technical consulting
ES: Asesoría técnica honesta

### services.panel3.item4.body
EN: An objective review of your current stack or clear guidance before you invest time and money into new tools.
ES: Revisión objetiva de tu stack actual o acompañamiento para tomar buenas decisiones tecnológicas antes de invertir tiempo y dinero.

### services.panel3.fieldsetLabel
EN: Ideal for
ES: Ideal para

### services.panel3.fieldsetBody
EN: Small businesses, independent professionals, and operations teams looking to clear a specific bottleneck.
ES: Pequeños comercios, profesionales independientes y equipos operativos que necesitan resolver un cuello de botella puntual.

### services.panel3.cta
EN: Talk about your project →
ES: Hablemos de tu proyecto →

### portfolio.title
EN: Portfolio
ES: Portafolio

### portfolio.subtitle
EN: Real projects, production code, and shipped work.
ES: Proyectos reales, código en producción y trabajo entregado.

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
EN: Building something similar or looking to strengthen your team?
ES: ¿Buscas algo similar para tu proyecto o equipo?

### portfolio.cta.body
EN: Tell me what you’re working on and we’ll figure out how to approach it.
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
EN: Senior frontend development for a circular-economy platform integrating computer vision to automate textile sorting and recycling.
ES: Desarrollo frontend senior para una plataforma de economía circular que integra visión artificial para automatizar la clasificación y el reciclaje textil.

### portfolio.p1.item1.title
EN: High-precision operational interfaces
ES: Interfaces operativas de alta precisión

### portfolio.p1.item1.body
EN: Building reactive Vue.js and TypeScript views connected to automated computer-vision sorting flows.
ES: Construcción de vistas reactivas en Vue.js y TypeScript conectadas a flujos de clasificación automatizada por visión artificial.

### portfolio.p1.item2.title
EN: Scalable, maintainable architecture
ES: Arquitectura escalable y mantenible

### portfolio.p1.item2.body
EN: Standardizing UI components and styles with Tailwind CSS to ship new features faster without technical debt.
ES: Estandarización de componentes UI y estilos con Tailwind CSS para lanzar nuevas funcionalidades más rápido y sin deuda técnica.

### portfolio.p1.item3.title
EN: Integrated remote collaboration
ES: Colaboración remota integrada

### portfolio.p1.item3.body
EN: Working directly with the engineering and product team in Berlin under agile workflows and continuous delivery.
ES: Trabajo directo con el equipo de ingeniería y producto en Berlín bajo dinámicas ágiles y entregas continuas.

### portfolio.p1.fieldsetLabel
EN: Testimonial
ES: Testimonio

### portfolio.p1.quote
EN: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
ES: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."

### portfolio.p1.author
EN: - Engineering / Product Team, reverse.fashion
ES: - Equipo de Ingeniería / Producto, reverse.fashion

### portfolio.p2.name
EN: The Latin Bros
ES: The Latin Bros

### portfolio.p2.meta
EN: London, UK · Custom commercial website
ES: Londres, Reino Unido · Web comercial a medida

### portfolio.p2.summary
EN: An instant-loading website for Latin street-food stalls at two London markets (Maltby Street and Greenwich Market), built to turn hungry mobile visitors into customers in seconds.
ES: Sitio web de carga instantánea para puestos de comida callejera latina en dos mercados de Londres (Maltby Street y Greenwich Market), diseñado para convertir visitas móviles en clientes en segundos.

### portfolio.p2.item1.title
EN: Instant speed without JavaScript
ES: Velocidad máxima sin JavaScript

### portfolio.p2.item1.body
EN: An ultra-light static site with 100% CSS animations that loads immediately even with spotty reception at outdoor street markets.
ES: Sitio estático ultraligero con animaciones 100% en CSS que carga al instante incluso con mala cobertura en mercados al aire libre.

### portfolio.p2.item2.title
EN: Key info at a glance
ES: Información clave al instante

### portfolio.p2.item2.body
EN: Clear location cards with opening hours, maps, menus, and direct links to Instagram, TikTok, and Too Good To Go.
ES: Fichas claras para sus dos ubicaciones con horarios, mapas, cartas y enlaces directos a Instagram, TikTok y Too Good To Go.

### portfolio.p2.item3.title
EN: Turnkey delivery
ES: Entrega llave en mano

### portfolio.p2.item3.body
EN: Visual design aligned with their brand, WebP image optimization, domain/DNS setup, and static deployment.
ES: Diseño alineado con su identidad visual, optimización de imágenes a WebP, configuración de dominio/DNS y despliegue estático.

### portfolio.p2.detail1
EN: Design-token system built with CSS Custom Properties and fluid viewport scaling (dvw).
ES: Sistema de design tokens mediante CSS Custom Properties con escalado fluido (dvw).

### portfolio.p2.detail2
EN: Hardware-accelerated 3D CSS button animations and visual effects with zero runtime dependencies.
ES: Animaciones 3D en CSS puro para botones y efectos visuales sin dependencias ni JavaScript en ejecución.

### portfolio.p2.detail3
EN: Automated static build pipeline with minified CSS and full SEO/Open Graph metadata.
ES: Pipeline de compilación estática automatizado con CSS minificado y metadatos completos de SEO y Open Graph.

### portfolio.p2.visit
EN: ↗ Visit thelatinbros.com
ES: ↗ Visitar thelatinbros.com

### portfolio.p2.fieldsetLabel
EN: Testimonial
ES: Testimonio

### portfolio.p2.quote
EN: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
ES: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."

### portfolio.p2.author
EN: - Founders, The Latin Bros
ES: - Fundadores, The Latin Bros

### portfolio.p3.name
EN: Dulce Ilustra
ES: Dulce Ilustra

### portfolio.p3.meta
EN: Barcelona, Spain · Editorial art catalog
ES: Barcelona, España · Catálogo editorial de arte

### portfolio.p3.summary
EN: An editorial online catalog showcasing illustration, oil painting, and comics, designed like a printed art book where English and Spanish sit side by side.
ES: Catálogo editorial en línea que reúne ilustración, pintura al óleo y cómic, diseñado como un libro de arte donde el español y el inglés conviven lado a lado.

### portfolio.p3.item1.title
EN: Curated gallery with fluid navigation
ES: Galería curada con navegación fluida

### portfolio.p3.item1.body
EN: Organized by discipline with a native modal lightbox, keyboard/swipe next-previous controls, and shareable direct links for every piece.
ES: Organizada por categorías con visor modal nativo, navegación anterior/siguiente y enlaces directos compartibles para cada obra.

### portfolio.p3.item2.title
EN: Side-by-side bilingual layout
ES: Diseño bilingüe lado a lado

### portfolio.p3.item2.body
EN: Instead of hiding translations behind a language toggle, both languages stay visible simultaneously, keeping the site lightweight and faithful to a real exhibition catalog.
ES: En lugar de esconder las traducciones tras un selector de idioma, ambos textos conviven a la vista, logrando una web ligera y fiel a un catálogo de exposición real.

### portfolio.p3.detail1
EN: Smart link prefetching that preloads the gallery on startup and individual artworks on hover or touch for instant transitions.
ES: Precarga inteligente de enlaces que anticipa la galería al abrir el sitio y cada obra al pasar el cursor o tocarla, logrando transiciones instantáneas.

### portfolio.p3.detail2
EN: Custom touch-and-drag comics carousel and bespoke video player built from scratch without heavy external libraries.
ES: Carrusel táctil para cómics y reproductor de video con controles propios hechos a medida, sin librerías externas pesadas.

### portfolio.p3.detail3
EN: Clean semantic HTML with full keyboard accessibility, screen-reader support, and a fast static build pipeline.
ES: HTML semántico limpio con navegación completa por teclado, soporte para lectores de pantalla y compilación estática optimizada.

### portfolio.p3.visit
EN: ↗ Visit dulceilustra.com
ES: ↗ Visitar dulceilustra.com

### portfolio.p3.creditLabel
EN: Illustrations
ES: Ilustraciones

### portfolio.p3.creditBody
EN: Custom pixel art by Dulce Camacho (@dulceilustra · dulceilustra.com).
ES: Pixel art original de Dulce Camacho (@dulceilustra · dulceilustra.com).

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

### editor.palette
EN: Palette
ES: Paleta

### editor.color1
EN: Color 1
ES: Color 1

### editor.color2
EN: Color 2
ES: Color 2

### editor.color3
EN: Color 3
ES: Color 3

### editor.color4
EN: Color 4
ES: Color 4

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
Value: Luis Saturno - Soluciones Web

### index.metaDescription
Value: Desarrollo web a medida, interfaces limpias y soluciones digitales sin complicaciones. Desarrollador Frontend Senior en Barcelona.

### index.ogTitle
Value: Luis Saturno - Soluciones Web

### index.ogDescription
Value: Desarrollo web a medida, interfaces limpias y soluciones digitales sin complicaciones.
