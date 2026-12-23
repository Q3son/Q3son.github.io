"""Builds index.html (English) and es/index.html (Spanish). Run: python3 build.py"""
from html import escape as e
LI = 'https://www.linkedin.com/in/edson-fabricio-subia-huaicane-708a22170'
MAIL = 'edson_sh_9@hotmail.com'
GH = 'https://github.com/Q3son'
IRIS = 'https://iris-bot-ta1u.onrender.com'

T = {
 'en': dict(
  title='Edson Subia, full-stack and IoT developer', desc='Edson Subia builds web apps, AI agents and industrial systems from Arequipa, Peru. Available for freelance and remote work.',
  nav=['Work', 'Services', 'Experience', 'Contact'], other='Español', cv='Edson_Subia_CV_EN.pdf', skip='Skip to content',
  h1='Software that runs real things.',
  sub='I’m Edson Subia, a full-stack and IoT developer in Arequipa, Peru. I build web apps, AI agents and industrial systems, and I take freelance and remote work.',
  mail='Email me', getcv='Download CV',
  st=dict(loading='Starting the line', running='The line is running', stopped='The line is stopped', waiting='The line is getting ready', off='Production line'),
  note='This is my own digital twin of a factory cell, running live in your browser. Go ahead, stop it.', made='parts finished',
  stop='Emergency stop', start='Restart the line',
  work='Selected work', role='My part',
  cases=[
   dict(id='factory', t='A factory cell you can operate from the browser', p='For the Smart Factory Challenge at HRFEST 2026, two raw materials had to be sorted by color, machined into lids and bases, and counted. I wrote the PLC program, the control panel and the digital twin you saw at the top.',
     r='Design, PLC logic, simulator and interface.', f=['28 sensors', 'CODESYS, Factory I/O, Three.js'], l=[('Open the control panel', '{r}demos/smart-factory/?view=3d'), ('Source code', GH+'/Concurso_PLC')]),
   dict(id='ciclatambo', t='Proof that a field was not burned', p='Rice farmers in Peru’s Tambo Valley burn their straw because removing it costs money. CiclaTambo collects it for free, turns it into biochar and growing substrate, and tracks every batch through ten stages, from the plot to a public seal with a QR code.',
     r='Founder of Anovum; platform and solution architecture, in a team of five.', f=['1st place, Innovathon Mollendo 2026', 'Separate access for farmers, collectors, plant, nurseries, city hall and auditors', 'Working prototype with synthetic data'], l=[('Follow a batch in the live demo', 'https://ciclatambo.vercel.app/demo')]),
   dict(id='rimay', t='Voice control for a mine with no internet', p='Operators on explosives trucks have their hands full. RIMAY lets them give orders by voice, offline, and hands each order to the machine’s controller, which always has the final say. We tested four versions with six speakers and 236 orders each.',
     r='Team lead and developer.', f=['2nd place, Innova Sur 2026', '308 ms average response'], l=[]),
   dict(id='pain', t='Pain assessment for acute appendicitis in the emergency ward', p='An Android app for a doctoral study in nursing. Nurses record pain from 0 to 10, the app reminds them to reassess, and doctors get an alert when a patient gets worse. It works offline, with separate access for nurses, doctors and the head of service.',
     r='Sole developer.', f=['191 automated tests', 'React Native, TypeScript, SQLite', 'Working prototype in testing, simulated patients shown'], l=[]),
   dict(id='iris', t='An AI agent a bank could audit', p='IRIS handles disputed card charges in Spanish and Portuguese. The model only interprets language. Written rules decide everything about money, identity and permissions, so every decision can be traced.',
     r='Deployment, model provider integration and pitch, in a team of three.', f=['26 of 26 cases solved in simulated evaluation', 'Python, FastAPI, scikit-learn'], l=[('Try the live demo (takes a minute to wake)', IRIS), ('Source code', 'https://github.com/yughiyami/factored-hackathon-2026-eris')]),
   dict(id='rikuy', t='A science lab for schools that don’t have one', p='A phone under an acrylic pyramid projects 3D models that float in the air. Students talk to a tutor that changes the scene and answers with questions, while the teacher sees what each group understands.',
     r='Co-creator and developer, with Daniel Marrón.', f=['Tested by three teachers and a school principal', 'TypeScript, React, Three.js'], l=[('Source code', GH+'/rikuy-lab')]),
  ],
  chart=('Correct orders out of 236', ['Open vocabulary (baseline)', 'Second version', 'Third version', 'Full system']), wrong='Wrong actions fell from 50 to 2.',
  alt=dict(ciclatambo='CiclaTambo demo showing the ten stages of a batch of rice straw', factory='Control panel with a 3D view of the factory cell', pain='Three screens of the app: patient list, pain scale and dashboard', iris='Chat where IRIS handles a disputed charge', rikuy='Hologram of the digestive system in four mirrored views'),
  vent='Companies and products I’ve started',
  ventures=[('WARPIN', 'Social app for university students, live across Peru on the App Store and Google Play.', 'Co-founder and developer'),
   ('GEOSENTRY', 'Ground monitoring for mines at US$36 to 68 per node, against US$1,500 or more for commercial equipment. Winner of the Mec-Hackathon at PERUMEC 2026.', 'Co-founder and technical lead'),
   ('Anovum', 'Turns farm waste into biochar and energy materials, with a traceability platform. First place at Innovathon Mollendo 2026 and Wichariy 2026.', 'Founder'),
   ('Auroboros', 'Low-cost phone for rural areas, built on ESP32 and LoRaWAN.', 'Co-founder')],
  more='More projects',
  projects=[('Minivan fleet control', 'Payments, expenses and maintenance by license plate, for a transport company.', 'Next.js, Supabase', GH+'/minivanes-control', 'Code'),
   ('AppOptica', 'Measures the distance between pupils with a phone camera, for an optician. Fitting height is in development.', 'Kotlin, MediaPipe', '', ''),
   ('TicketStorm', 'Shows step by step how threads compete for the same tickets.', 'C++17', '{r}demos/ticketstorm/', 'Live demo'),
   ('BatVision', 'Vest that warns people with visual impairments about obstacles through vibration.', 'C++, Raspberry Pi', GH+'/BatVision', 'Code'),
   ('Structural design assistant', 'AI agent and calculation engine for designing concrete walls, made with civil engineers.', 'Python, ETABS', '', ''),
   ('NEXO+', 'Export platform for textile workshops. Second place at Hackatón IDEA 2026.', 'Web', '', ''),
   ('Hall of Masks', 'Narrative game made in 48 hours at Global Game Jam 2026.', 'Godot', 'https://globalgamejam.org/games/2026/hall-masks-3', 'View')],
  serv='What I can build for you',
  services=[('Web apps and internal tools', 'Dashboards, booking, billing and tracking systems that replace the spreadsheet your team has outgrown.'),
   ('AI agents with limits', 'Assistants for WhatsApp or the web that answer, sort and act, with written rules on anything sensitive.'),
   ('Mobile apps', 'Android and cross-platform apps that keep working offline.'),
   ('IoT and automation', 'Sensors, controllers and the software that turns their readings into decisions.')],
  how='I work in Spanish and English, on UTC−5, the same clock as New York in winter.',
  exp='Experience',
  jobs=[('Full-stack developer', 'Lambda Agencia de Contenidos', 'Jun 2025 to Sep 2026', 'CRM with a WhatsApp assistant and task board, designed to replace Monday.com. Mixing menus with AI cut the estimated AI cost by 30 to 50%.'),
   ('Researcher', 'CiTeSoft, UNSA (CONCYTEC)', 'Dec 2025 to Sep 2026', 'AI-assisted leg prosthesis and a blockchain traceability design for alpaca fiber.'),
   ('CTO', 'NextTrip', '2025', 'Tourism platform with offline NFC check-in. First place at the GreenTech Challenge (Oracle, UTEC).')],
  edu='Education', edus=[('Systems Engineering', 'Universidad Nacional de San Agustín', '2024 to 2028, in progress'), ('Electronics and Industrial Automation', 'TECSUP', 'In progress'), ('Aspire Leadership Program', 'Harvard', 'Alumni')],
  aw='Recognition', aws=['First place, Innovathon Mollendo 2026', 'First place, Mec-Hackathon PERUMEC 2026', 'First place, Wichariy 2026', 'First place in the Elite category, Cuscontest 2026', 'Rank 378 of 8,682 teams at IEEEXtreme 20.0, competing alone', 'President, Robotics and Industrial Automation Committee, ACM UNSA'],
  con='Have something that needs building?', conp='Tell me what it should do and when you need it. I’ll reply with questions, a scope and a price.'),
}
T['es'] = dict(
  title='Edson Subia, desarrollador full stack e IoT', desc='Edson Subia desarrolla aplicaciones web, agentes de IA y sistemas industriales desde Arequipa, Perú. Disponible para trabajo freelance y remoto.',
  nav=['Proyectos', 'Servicios', 'Experiencia', 'Contacto'], other='English', cv='CV-SUBIA-EDSON.pdf', skip='Ir al contenido',
  h1='Software que mueve cosas reales.',
  sub='Soy Edson Subia, desarrollador full stack e IoT en Arequipa, Perú. Hago aplicaciones web, agentes de IA y sistemas industriales, y tomo trabajos freelance y remotos.',
  mail='Escríbeme', getcv='Descargar CV',
  st=dict(loading='Arrancando la línea', running='La línea está produciendo', stopped='La línea está detenida', waiting='La línea se está preparando', off='Línea de producción'),
  note='Es mi propio gemelo digital de una celda de fábrica y corre en vivo en tu navegador. Anímate, detenlo.', made='piezas terminadas',
  stop='Paro de emergencia', start='Volver a arrancar',
  work='Proyectos destacados', role='Mi parte',
  cases=[
   dict(id='factory', t='Una celda de fábrica que se opera desde el navegador', p='Para el Smart Factory Challenge de HRFEST 2026 había que separar dos materias primas por color, convertirlas en tapas y bases, y contarlas. Hice el programa del PLC, el tablero de control y el gemelo digital que viste arriba.',
     r='Diseño, lógica del PLC, simulador e interfaz.', f=['28 sensores', 'CODESYS, Factory I/O, Three.js'], l=[('Abrir el tablero de control', '{r}demos/smart-factory/?view=3d'), ('Código fuente', GH+'/Concurso_PLC')]),
   dict(id='ciclatambo', t='La prueba de que una parcela no se quemó', p='En el Valle de Tambo la pajilla de arroz se quema porque retirarla cuesta. CiclaTambo la recoge gratis, la convierte en biochar y sustrato, y sigue cada lote por diez etapas, desde la parcela hasta un sello público con código QR.',
     r='Fundador de Anovum; plataforma y arquitectura de la solución, en un equipo de cinco.', f=['1.er puesto, Innovathon Mollendo 2026', 'Accesos distintos para agricultor, recolector, planta, vivero, municipio y auditor', 'Prototipo funcional con datos sintéticos'], l=[('Seguir un lote en la demo en vivo', 'https://ciclatambo.vercel.app/demo')]),
   dict(id='rimay', t='Control por voz para una mina sin internet', p='Quien opera un camión de explosivos tiene las manos ocupadas. RIMAY le permite dar órdenes por voz, sin conexión, y las entrega al controlador de la máquina, que siempre tiene la última palabra. Probamos cuatro versiones con seis hablantes y 236 órdenes cada una.',
     r='Líder de equipo y desarrollador.', f=['2.º puesto, Innova Sur 2026', '308 ms de respuesta promedio'], l=[]),
   dict(id='pain', t='Valoración del dolor en apendicitis aguda, en Emergencia', p='App Android para un estudio doctoral en enfermería. El personal registra el dolor de 0 a 10, la app recuerda cuándo reevaluar y el médico recibe una alerta si el paciente empeora. Funciona sin conexión, con accesos distintos para enfermería, médicos y jefatura.',
     r='Único desarrollador.', f=['191 pruebas automatizadas', 'React Native, TypeScript, SQLite', 'Prototipo funcional en pruebas; los pacientes que se ven son simulados'], l=[]),
   dict(id='iris', t='Un agente de IA que un banco podría auditar', p='IRIS atiende cargos no reconocidos en español y portugués. El modelo solo interpreta el lenguaje. Lo que toca dinero, identidad y permisos lo deciden reglas escritas, así que cada decisión se puede rastrear.',
     r='Despliegue, integración del proveedor de IA y pitch, en un equipo de tres.', f=['26 de 26 casos resueltos en evaluación simulada', 'Python, FastAPI, scikit-learn'], l=[('Probar la demo (tarda un minuto en despertar)', IRIS), ('Código fuente', 'https://github.com/yughiyami/factored-hackathon-2026-eris')]),
   dict(id='rikuy', t='Un laboratorio de ciencias para colegios que no tienen uno', p='Un celular bajo una pirámide de acrílico proyecta modelos 3D que flotan en el aire. Los estudiantes conversan con un tutor que cambia la escena y responde con preguntas, mientras el docente ve qué entiende cada grupo.',
     r='Cocreador y desarrollador, con Daniel Marrón.', f=['Probado por tres docentes y el director de un colegio', 'TypeScript, React, Three.js'], l=[('Código fuente', GH+'/rikuy-lab')]),
  ],
  chart=('Órdenes correctas de 236', ['Vocabulario abierto (base)', 'Segunda versión', 'Tercera versión', 'Sistema completo']), wrong='Las acciones equivocadas bajaron de 50 a 2.',
  alt=dict(ciclatambo='Demo de CiclaTambo con las diez etapas de un lote de pajilla', factory='Tablero de control con la vista 3D de la celda', pain='Tres pantallas de la app: lista de pacientes, escala de dolor y tablero', iris='Chat donde IRIS atiende un cargo no reconocido', rikuy='Holograma del sistema digestivo en cuatro vistas reflejadas'),
  vent='Empresas y productos que empecé',
  ventures=[('WARPIN', 'App social para universitarios, activa en todo el Perú en App Store y Google Play.', 'Cofundador y desarrollador'),
   ('GEOSENTRY', 'Monitoreo del terreno en minas a US$36 a 68 por nodo, frente a US$1,500 o más de los equipos comerciales. Ganador de la Mec-Hackathon de PERUMEC 2026.', 'Cofundador y líder técnico'),
   ('Anovum', 'Convierte residuos agrícolas en biochar y materiales para energía, con una plataforma de trazabilidad. Primer puesto en Innovathon Mollendo 2026 y Wichariy 2026.', 'Fundador'),
   ('Auroboros', 'Teléfono de bajo costo para zonas rurales, con ESP32 y LoRaWAN.', 'Cofundador')],
  more='Más proyectos',
  projects=[('Control de minivanes', 'Cobros, gastos y mantenimientos por placa, para una empresa de transporte.', 'Next.js, Supabase', GH+'/minivanes-control', 'Código'),
   ('AppOptica', 'Mide la distancia entre pupilas con la cámara del teléfono, para una óptica. La altura de montaje está en desarrollo.', 'Kotlin, MediaPipe', '', ''),
   ('TicketStorm', 'Muestra paso a paso cómo compiten los hilos por las mismas entradas.', 'C++17', '{r}demos/ticketstorm/', 'Demo en vivo'),
   ('BatVision', 'Chaleco que avisa de obstáculos con vibración a personas con discapacidad visual.', 'C++, Raspberry Pi', GH+'/BatVision', 'Código'),
   ('Asistente de diseño estructural', 'Agente de IA y motor de cálculo para diseñar placas de concreto, hecho con ingenieros civiles.', 'Python, ETABS', '', ''),
   ('NEXO+', 'Plataforma de exportación para talleres textiles. Segundo puesto en Hackatón IDEA 2026.', 'Web', '', ''),
   ('Hall of Masks', 'Videojuego narrativo hecho en 48 horas en Global Game Jam 2026.', 'Godot', 'https://globalgamejam.org/games/2026/hall-masks-3', 'Ver')],
  serv='Lo que puedo construir para ti',
  services=[('Aplicaciones web y herramientas internas', 'Sistemas de reservas, cobros y seguimiento que reemplazan el Excel que ya les quedó chico.'),
   ('Agentes de IA con límites', 'Asistentes para WhatsApp o la web que responden, ordenan y actúan, con reglas escritas para todo lo delicado.'),
   ('Aplicaciones móviles', 'Apps para Android y multiplataforma que siguen funcionando sin conexión.'),
   ('IoT y automatización', 'Sensores, controladores y el software que convierte sus lecturas en decisiones.')],
  how='Trabajo en español e inglés, en horario UTC−5.',
  exp='Experiencia',
  jobs=[('Desarrollador full stack', 'Lambda Agencia de Contenidos', 'Jun 2025 a sept 2026', 'CRM con asistente de WhatsApp y tablero de tareas, diseñado para reemplazar Monday.com. Combinar menús con IA redujo entre 30 y 50 % el costo estimado de IA.'),
   ('Investigador', 'CiTeSoft, UNSA (CONCYTEC)', 'Dic 2025 a sept 2026', 'Prótesis de pierna con IA y diseño de trazabilidad con blockchain para fibra de alpaca.'),
   ('CTO', 'NextTrip', '2025', 'Plataforma de turismo con registro NFC sin internet. Primer puesto en el GreenTech Challenge (Oracle, UTEC).')],
  edu='Educación', edus=[('Ingeniería de Sistemas', 'Universidad Nacional de San Agustín', '2024 a 2028, en curso'), ('Electrónica y Automatización Industrial', 'TECSUP', 'En curso'), ('Aspire Leadership Program', 'Harvard', 'Alumni')],
  aw='Reconocimientos', aws=['Primer puesto, Innovathon Mollendo 2026', 'Primer puesto, Mec-Hackathon PERUMEC 2026', 'Primer puesto, Wichariy 2026', 'Primer puesto en la categoría Élite, Cuscontest 2026', 'Puesto 378 de 8,682 equipos en IEEEXtreme 20.0, compitiendo solo', 'Presidente del Comité de Robótica y Automatización Industrial, ACM UNSA'],
  con='¿Tienes algo por construir?', conp='Cuéntame qué debe hacer y para cuándo lo necesitas. Te respondo con preguntas, un alcance y un precio.')

VALS = [131, 176, 192, 223]

def exhibit(c, t, r):
    a = e(t['alt'].get(c['id'], ''))
    if c['id'] == 'rimay':
        rows = ''.join(f'<div class="bar{" full" if i == 3 else ""}"><dt>{e(n)}</dt><dd><i style="--v:{v/236:.4f}"></i><b>{v}</b></dd></div>' for i, (n, v) in enumerate(zip(t['chart'][1], VALS)))
        return f'<figure class="ex chart"><figcaption>{e(t["chart"][0])}</figcaption><dl>{rows}</dl><p>{e(t["wrong"])}</p></figure>'
    if c['id'] == 'pain':
        ims = ''.join(f'<img src="{r}img/pain-{i}.webp" width="540" height="1080" alt="{a if i == 1 else ""}" loading="lazy">' for i in (1, 2, 3))
        return f'<div class="ex phones">{ims}</div>'
    w, h = {'factory': (1600, 1081), 'ciclatambo': (1249, 839), 'iris': (1040, 1400), 'rikuy': (1360, 850)}[c['id']]
    return f'<div class="ex {c["id"]}"><img src="{r}img/{c["id"]}.webp" width="{w}" height="{h}" alt="{a}" loading="lazy"></div>'

def links(ls, r):
    return '<p class="links">' + ''.join(f'<a href="{u.format(r=r)}">{e(n)}</a>' for n, u in ls) + '</p>' if ls else ''

def page(lang):
    t = T[lang]; r = '' if lang == 'en' else '../'
    base = 'https://q3son.github.io/'
    other = 'es/' if lang == 'en' else '../'
    cases = ''.join(f'''<article class="case" id="{c["id"]}"><div class="tx"><h3>{e(c["t"])}</h3><p>{e(c["p"])}</p><p class="part"><b>{e(t["role"])}:</b> {e(c["r"])}</p><ul>{"".join(f"<li>{e(x)}</li>" for x in c["f"])}</ul>{links(c["l"], r)}</div>{exhibit(c, t, r)}</article>''' for c in t['cases'])
    vent = ''.join(f'<li><h3>{e(n)}</h3><p>{e(d)}</p><span>{e(k)}</span></li>' for n, d, k in t['ventures'])
    proj = ''.join(f'<li><h3>{e(n)}</h3><p>{e(d)}</p><span>{e(s)}</span>' + (f'<a href="{u.format(r=r)}" aria-label="{e(l)}: {e(n)}">{e(l)}</a>' if u else '') + '</li>' for n, d, s, u, l in t['projects'])
    serv = ''.join(f'<li><h3>{e(n)}</h3><p>{e(d)}</p></li>' for n, d in t['services'])
    jobs = ''.join(f'<li><span>{e(d)}</span><div><h3>{e(a)}, {e(b)}</h3><p>{e(p)}</p></div></li>' for a, b, d, p in t['jobs'])
    edus = ''.join(f'<li><h3>{e(a)}</h3><p>{e(b)}. {e(c)}.</p></li>' for a, b, c in t['edus'])
    aws = ''.join(f'<li>{e(a)}</li>' for a in t['aws'])
    ids = ['work', 'services', 'experience', 'contact']
    nav = ''.join(f'<a href="#{i}">{e(n)}</a>' for i, n in zip(ids, t['nav']))
    s = t['st']
    return f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(t["title"])}</title>
<meta name="description" content="{e(t["desc"])}">
<link rel="canonical" href="{base}{"" if lang == "en" else "es/"}">
<link rel="alternate" hreflang="en" href="{base}"><link rel="alternate" hreflang="es" href="{base}es/"><link rel="alternate" hreflang="x-default" href="{base}">
<meta property="og:title" content="{e(t["title"])}"><meta property="og:description" content="{e(t["desc"])}"><meta property="og:image" content="{base}img/cover.jpg"><meta property="og:url" content="{base}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1c2f9f">
<link rel="icon" href="{r}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="{r}assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}assets/site.css">
<script type="importmap">{{"imports":{{"three":"{r or './'}demos/smart-factory/vendor/three/three.module.min.js","three/addons/":"{r or './'}demos/smart-factory/vendor/three/addons/"}}}}</script>
</head>
<body>
<a class="skip" href="#work">{e(t["skip"])}</a>
<header class="hero">
  <div id="plant" aria-hidden="true"><img src="{r}img/cover.jpg" alt="" width="1600" height="900" fetchpriority="high"></div>
  <nav><a class="me" href="#">Edson Subia</a><div>{nav}<a href="{other}" lang="{"es" if lang == "en" else "en"}">{t["other"]}</a></div></nav>
  <div class="say"><h1>{e(t["h1"])}</h1><p>{e(t["sub"])}</p>
    <div class="cta"><a class="btn" href="mailto:{MAIL}">{e(t["mail"])}</a><a class="btn alt" href="{r}{t["cv"]}">{e(t["getcv"])}</a></div></div>
  <div class="panel" id="panel" data-state="loading" hidden>
    <button type="button" id="estop" aria-label="{e(t["stop"])}"><span></span></button>
    <div><p class="state" id="state" role="status">{e(s["loading"])}</p><p>{e(t["note"])}</p><p class="count"><b id="made">0</b> {e(t["made"])}</p></div>
  </div>
</header>
<main>
<section id="work"><h2>{e(t["work"])}</h2>{cases}</section>
<section class="vent"><h2>{e(t["vent"])}</h2><ul class="rows">{vent}</ul></section>
<section><h2>{e(t["more"])}</h2><ul class="rows more">{proj}</ul></section>
<section id="services" class="serv"><h2>{e(t["serv"])}</h2><ul>{serv}</ul><p>{e(t["how"])}</p></section>
<section id="experience" class="exp"><h2>{e(t["exp"])}</h2><ol>{jobs}</ol>
  <div class="two"><div><h2>{e(t["edu"])}</h2><ul class="edu">{edus}</ul></div><div><h2>{e(t["aw"])}</h2><ul class="aw">{aws}</ul></div></div></section>
</main>
<footer id="contact"><h2>{e(t["con"])}</h2><p>{e(t["conp"])}</p><a class="mail" href="mailto:{MAIL}">{MAIL}</a>
  <p class="out"><a href="{GH}">GitHub</a><a href="{LI}">LinkedIn</a><a href="{r}{t["cv"]}">{e(t["getcv"])}</a></p><p class="sm">Edson Fabricio Subia Huaicane, Arequipa, Perú</p></footer>
<script type="module">
const S = {{running: {s["running"]!r}, stopped: {s["stopped"]!r}, waiting: {s["waiting"]!r}, stop: {t["stop"]!r}, start: {t["start"]!r}}};
const $ = (i) => document.getElementById(i), panel = $('panel');
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
async function boot() {{
  try {{
    const {{ mount }} = await import('{r or './'}plant/hero.js');
    let stopped = false;
    const line = mount($('plant'), {{
      onState(s) {{ panel.dataset.state = s; $('state').textContent = S[s]; }},
      onTick(s) {{ const n = String(s.kpi.total); if ($('made').textContent !== n) $('made').textContent = n; }},
    }});
    $('plant').classList.add('live'); panel.hidden = false;
    $('estop').onclick = () => {{ stopped = !stopped; stopped ? line.stop() : line.start(); $('estop').setAttribute('aria-label', stopped ? S.start : S.stop); panel.classList.toggle('down', stopped); }};
    window.line = line;
  }} catch (err) {{ console.warn('3D cover unavailable', err); }}
}}
if (!quiet) (window.requestIdleCallback || setTimeout)(boot);
</script>
</body>
</html>
'''

if __name__ == '__main__':
    open('index.html', 'w').write(page('en'))
    open('es/index.html', 'w').write(page('es'))
