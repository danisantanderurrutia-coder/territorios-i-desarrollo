/* ==========================================================================
   TERRITORIOS i DESARROLLO - JAVASCRIPT APP LOGIC (BILINGUAL ES / EN)
   ========================================================================== */

// --- ESTADO GLOBAL DE LA APLICACIÓN ---
window.state = {
    lang: localStorage.getItem('cit_lang') || 'es', // 'es' o 'en'
    currentTab: 'inicio',
    currentNewsletterPage: 0,
    currentUser: {
        loggedIn: true,
        name: 'Dr. Esteban Morales',
        email: 'esteban.morales@ciencia-territorio.org',
        avatar: 'assets/rienzi.jpg'
    },
    activeCategory: 'todos',
    comments: JSON.parse(localStorage.getItem('cit_comments')) || {
        'newsletter-1': [
            {
                id: 'c1',
                author: 'Dra. María Elena Fernández',
                avatar: 'assets/daniel.jpg',
                date: '27 Ago 2026, 14:20',
                text: 'Excelente análisis sobre el zooplancton. En nuestro laboratorio del Pacífico Sur estamos midiendo la presencia de microfibras sintéticas y los resultados coinciden plenamente con este reporte.',
                likes: 12
            }
        ]
    }
};

// --- DICCIONARIO DE TRADUCCIÓN COMPLETO (BILINGÜE ES / EN) ---
const uiTranslations = {
    es: {
        topBannerNotice: 'Pensamiento, acción y divulgación en tecnología, desarrollo y territorios. Evidencia abierta para la toma de decisiones.',
        navInicio: 'Inicio',
        navBlog: 'Blog',
        navEntrevistas: 'Entrevistas',
        navCiborg: 'La Mente del Cíborg',
        navBiblioteca: 'Biblioteca',
        navNewsletter: 'Newsletter',
        navSomos: 'Proyecto',
        navServicios: 'Servicios',
        navCursos: 'Cursos',
        navComunidad: 'Comunidad',
        heroBadge: 'PENSAMIENTO • ACCIÓN • DIVULGACIÓN',
        heroTitle: 'Tecnología, Desarrollo y Territorios con la Ciencia como Medio',
        heroSubtitle: 'Un espacio interdisciplinario de centro de pensamiento, incubadora de proyectos cooperativos y divulgación basada en evidencia abierta para fortalecer la toma de decisiones junto a comunidades, municipios, universidades y empresas.',
        btnHeroTeam: 'Ver Proyecto y Comisiones',
        btnHeroCiborg: 'Explorar "La Mente del Cíborg"',
        freireQuote: '"La educación no cambia al mundo: cambia a las personas que van a cambiar el mundo. La ciencia debe ser un diálogo popular de saberes."',
        elbakyanQuote: '"El conocimiento científico es un bien común acumulado por la especie humana. No debe existir propiedad ni barreras comerciales sobre él."',
        homeTeamTitle: 'El Equipo Detrás de Territorios i Desarrollo',
        homeBlogTitle: 'Investigación & Reportajes Territoriales',
        homeVideoTitle: 'Canal de Contenido Audiovisual',
        blogHeaderTitle: 'Blog: Territorio y Saber',
        blogHeaderDesc: 'Artículos de divulgación pública, análisis de ecología política y estudios de caso socioambientales.',
        interviewHeaderTitle: 'Diálogos y Entrevistas Territoriales',
        interviewHeaderDesc: 'Entrevistas en profundidad con investigadoras, científicos comunitarios y educadores populares. Haz clic para ver el diálogo de Preguntas & Respuestas.',
        ciborgHeaderTitle: 'La Mente del Cíborg',
        ciborgHeaderDesc: 'Artículos de investigación, perspectiva tecnológica y ensayos sobre la unión entre la Inteligencia Artificial y el saber humano.',
        libraryHeaderTitle: 'Biblioteca de Recursos & Libros',
        libraryHeaderDesc: 'Acceso libre y sin restricciones a guías técnicas, libros de pedagogía crítica, papers académicos e informes ambientales.',
        newsletterHeaderTitle: 'El Eco del Territorio — Newsletter Mensual',
        newsletterHeaderDesc: 'Edición interactiva desglosada en páginas deslizables que sintetiza los contenidos de microplásticos, entrevistas y soberanía del conocimiento.',
        somosHeaderTitle: 'Proyecto Territorios i Desarrollo',
        somosHeaderDesc: 'Espacio interdisciplinario de pensamiento, incubación cooperativa y divulgación basada en evidencia para el desarrollo de los territorios.',
        servicesHeaderTitle: 'Servicios Profesionales, Planes & Alianzas',
        servicesHeaderDesc: 'Ciencia aplicada independiente, peritajes socioambientales, asesoría editorial y plataformas de divulgación. Tarifas transparentes con aranceles solidarios y fondo pro-bono.',
        coursesHeaderTitle: 'Cursos Libres, Especializaciones & Webinars',
        coursesHeaderDesc: 'Formación científica crítica para la emancipación de los territorios: programas 100% gratuitos, especializaciones avanzadas con arancel solidario y webinars abiertos en vivo.'
    },
    en: {
        topBannerNotice: 'Thought, action, and outreach in technology, development, and territories. Open evidence for decision-making.',
        navInicio: 'Home',
        navBlog: 'Blog',
        navEntrevistas: 'Interviews',
        navCiborg: 'The Cyborg Mind',
        navBiblioteca: 'Library',
        navNewsletter: 'Newsletter',
        navSomos: 'Project',
        navServicios: 'Services',
        navCursos: 'Courses',
        navComunidad: 'Community',
        heroBadge: 'THOUGHT • ACTION • OUTREACH',
        heroTitle: 'Technology, Development, and Territories with Science as a Means',
        heroSubtitle: 'An interdisciplinary space combining a think tank, cooperative project incubator, and open-evidence outreach to support communities, municipalities, universities, and enterprises.',
        btnHeroTeam: 'View Project & Commissions',
        btnHeroCiborg: 'Explore "The Cyborg Mind"',
        freireQuote: '"Education does not change the world: it changes the people who are going to change the world. Science must be a popular dialogue of knowledges."',
        elbakyanQuote: '"Scientific knowledge is a common good accumulated by the human species. There should be no private property or commercial barriers over it."',
        homeTeamTitle: 'The Team Behind Territorios i Desarrollo',
        homeBlogTitle: 'Research & Territorial Reporting',
        homeVideoTitle: 'Audiovisual Content Channel',
        blogHeaderTitle: 'Blog: Territory & Knowledge',
        blogHeaderDesc: 'Public science articles, political ecology analyses, and socio-environmental case studies.',
        interviewHeaderTitle: 'Territorial Dialogues & Interviews',
        interviewHeaderDesc: 'In-depth interviews with researchers, community scientists, and popular educators. Click to view the Q&A conversation.',
        ciborgHeaderTitle: 'The Cyborg Mind',
        ciborgHeaderDesc: 'Research articles, technological perspectives, and essays on the symbiosis between Artificial Intelligence and human knowledge.',
        libraryHeaderTitle: 'Open Resource Library & Books',
        libraryHeaderDesc: 'Free and unrestricted access to technical manuals, critical pedagogy books, academic papers, and environmental reports.',
        newsletterHeaderTitle: 'The Echo of the Territory — Monthly Newsletter',
        newsletterHeaderDesc: 'Interactive multi-page issue summarizing microplastics, interviews, and knowledge sovereignty.',
        somosHeaderTitle: 'Territorios i Desarrollo Project',
        somosHeaderDesc: 'An interdisciplinary space for applied research, cooperative incubation, and evidence-based outreach for territorial development.',
        servicesHeaderTitle: 'Professional Services & Territorial Expertises',
        servicesHeaderDesc: 'Independent applied science, rigorous socio-environmental expertises, and open hardware serving communities and local unions.',
        coursesHeaderTitle: 'Open Courses & Technical Specializations',
        coursesHeaderDesc: 'Critical scientific training for territorial emancipation: 100% free community programs and advanced specializations with solidarity tuition and grants.'
    }
};

// --- BASE DE DATOS VERIFICADA DE INTEGRANTES ("SOMOS") ---
const teamMembers = [
    {
        id: 'team-1',
        name: 'Rienzi Figueroa V.',
        role: { es: 'Periodista & Comunicador Científico', en: 'Journalist & Science Communicator' },
        location: 'Concepción & Región del Biobío, Chile',
        linkedin: 'https://www.linkedin.com/in/rienzi-figueroa-b8b728140/',
        img: 'assets/rienzi_clean.jpg',
        shortBio: {
            es: 'Periodista especializado en comunicación popular, divulgación científica y periodismo ambiental en el Sur de Chile.',
            en: 'Journalist specialized in popular communication, science outreach, and environmental reporting in Southern Chile.'
        },
        fullBio: {
            es: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-feather-pointed text-yellow"></i> Trayectoria Periodística y Divulgación Pública</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Rienzi Figueroa V.</strong> es periodista especializado en comunicación pública de la ciencia, periodismo ambiental e investigación en salud comunitaria y sustancias naturales.</p>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;">Su labor profesional se centra en conectar los informes técnicos y avances científicos con las comunidades del Biobío y la zona centro-sur de Chile, traduciendo lenguaje complejo en piezas comunicacionales de alto impacto popular y ecología política.</p>
            `,
            en: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-feather-pointed text-yellow"></i> Journalistic Trajectory & Science Outreach</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Rienzi Figueroa V.</strong> is a journalist specialized in public science communication, environmental reporting, and public health outreach in Southern Chile.</p>
            `
        },
        works: [
            { title: 'Perfil Verificado en LinkedIn', link: 'https://www.linkedin.com/in/rienzi-figueroa-b8b728140/', date: 'LinkedIn' },
            { title: 'El Bosque Templado Valdiviano: Ecología de Ríos y Resiliencia', link: '#blog-3', date: 'Reportaje Territorios i Desarrollo' }
        ]
    },
    {
        id: 'team-2',
        name: 'Nicolás Arraño Moreno',
        role: { es: 'Historiador & Investigador (USACH)', en: 'Historian & Researcher (USACH)' },
        location: 'USACH, Santiago, Chile',
        linkedin: 'https://www.linkedin.com/in/nicolas-arra%C3%B1o-moreno-334266210/',
        img: 'assets/nicolas_clean.jpg',
        shortBio: {
            es: 'Licenciado en Historia (U. de Chile) y Magíster en Historia (USACH). Investigador del Centro de Estudios Migratorios.',
            en: 'BA in History (U. de Chile) and MA in History (USACH). Researcher at the Center for Migration Studies.'
        },
        fullBio: {
            es: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-landmark text-yellow"></i> Investigación Histórica y Archivo Socioambiental</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Nicolás Arraño Moreno</strong> es Licenciado en Historia por la Universidad de Chile y Magíster en Historia por la Universidad de Santiago de Chile (USACH). Investigador del Centro de Estudios Migratorios (CEM-USACH).</p>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;">Especializado en historia socioambiental, archivos comunitarios e historia social en Chile. Aporta a <em>Territorios i Desarrollo</em> una visión histórica y documental indispensable para comprender el desarrollo de los conflictos territoriales y la conservación patrimonial.</p>
            `,
            en: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-landmark text-yellow"></i> Historical Research & Environmental Archives</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Nicolás Arraño Moreno</strong> holds a BA in History from University of Chile and an MA in History from USACH. Researcher at the Center for Migration Studies.</p>
            `
        },
        works: [
            { title: 'Perfil Verificado en LinkedIn', link: 'https://www.linkedin.com/in/nicolas-arra%C3%B1o-moreno-334266210/', date: 'LinkedIn' },
            { title: 'Cielos de Atacama: Astronomía Popular y Patrimonio Nocturno', link: '#blog-2', date: 'Investigación Territorios i Desarrollo' }
        ]
    },
    {
        id: 'team-3',
        name: 'Daniel Santander Urrutia',
        role: { es: 'Geofísico & Manejador Ambiental', en: 'Geophysicist & Environmental Manager' },
        location: 'Chile & Germany / Poland',
        linkedin: 'https://www.linkedin.com/in/santanderurrutia/',
        img: 'assets/daniel_clean.jpg',
        shortBio: {
            es: 'Geofísico (U. de Chile) y posgrados en gestión ambiental (CAU Kiel / AMU Poznan). Editor de Geofísica Libre.',
            en: 'Geophysicist (U. de Chile) with postgrad studies in environmental management (CAU Kiel / AMU Poznan). Editor of Geofísica Libre.'
        },
        fullBio: {
            es: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-volcano text-yellow"></i> Geofísica Abierta y Gestión Ambiental</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Daniel Santander Urrutia</strong> es Geofísico por la Universidad de Chile con estudios internacionales de posgrado en gestión ambiental en la Christian-Albrechts-Universität zu Kiel (Alemania) y la Universidad Adam Mickiewicz de Poznan (Polonia).</p>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;">Editor fundador de <em>Geofísica Libre</em> y Raíz Ecoacción. Ha liderado expediciones de monitoreo glaciar participativo en los fiordos patagónicos e impulsado sensores hidrológicos abiertos para la soberanía de datos ecológicos.</p>
            `,
            en: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-volcano text-yellow"></i> Open Geophysics & Environmental Management</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Daniel Santander Urrutia</strong> is a Geophysicist from University of Chile with postgrad degrees from CAU Kiel (Germany) and AMU Poznan (Poland). Editor of Geofísica Libre.</p>
            `
        },
        works: [
            { title: 'Perfil Verificado en LinkedIn', link: 'https://www.linkedin.com/in/santanderurrutia/', date: 'LinkedIn' },
            { title: 'Glaciares de la Patagonia: Medición Comunitaria y Soberanía Hídrica', link: '#blog-1', date: 'Expedición Territorios i Desarrollo' }
        ]
    },
    {
        id: 'team-4',
        name: 'Maicol',
        initials: 'MC',
        role: { es: 'Diseño Visual & Identidad (Comisión Divulgación)', en: 'Visual Design & Identity (Outreach)' },
        location: 'Chile',
        linkedin: '',
        img: '',
        shortBio: {
            es: 'Encargado de diseño gráfico, identidad visual y piezas editoriales para Territorios i Desarrollo.',
            en: 'Graphic design, visual identity, and editorial layout for Territorios i Desarrollo.'
        },
        fullBio: {
            es: `<p>Responsable de la línea visual, diagramación editorial y piezas gráficas para la Comisión de Divulgación de <em>Territorios i Desarrollo</em>.</p>`,
            en: `<p>Responsible for visual identity and editorial design within the Outreach Commission of <em>Territorios i Desarrollo</em>.</p>`
        },
        works: []
    },
    {
        id: 'team-5',
        name: 'Benja',
        initials: 'BJ',
        role: { es: 'Ing. Info & Control de Gestión • Cooperativas (Pensamiento / Acción)', en: 'Mgmt Control Eng. • Cooperatives' },
        location: 'Chile',
        linkedin: '',
        img: '',
        shortBio: {
            es: 'Ingeniero en Información y Control de Gestión, dirigente sindical municipal, activista ambiental y cooperativista.',
            en: 'Information & Management Control Engineer, municipal union president, environmental activist, and cooperative member.'
        },
        fullBio: {
            es: `<p>Aporta experiencia en control de gestión, organización sindical municipal, cooperativismo, activismo ambiental y disidencia sexual para el diseño de modelos organizacionales y métricas territoriales.</p>`,
            en: `<p>Brings expertise in management control, municipal labor organization, cooperatives, and environmental activism.</p>`
        },
        works: []
    },
    {
        id: 'team-6',
        name: 'Silvana',
        initials: 'SL',
        role: { es: 'Psicóloga • Red Superación Modelo Forestal (Acción)', en: 'Psychologist • Post-Forestry Alternatives' },
        location: 'Chile',
        linkedin: '',
        img: '',
        shortBio: {
            es: 'Psicóloga y fundadora de la Red por la Superación del Modelo Forestal; impulsa vías económicas para familias afectadas.',
            en: 'Psychologist and founder of the Network to Overcome the Forestry Model; develops economic alternatives for affected families.'
        },
        fullBio: {
            es: `<p>Psicóloga y fundadora de la Red por la Superación del Modelo Forestal, enfocada en articular alternativas económicas y productivas viables para familias y territorios impactados por el monocultivo forestal.</p>`,
            en: `<p>Psychologist and founder of the Network to Overcome the Forestry Model, focused on economic alternatives for affected families.</p>`
        },
        works: []
    },
    {
        id: 'team-7',
        name: 'Cecilia',
        initials: 'CC',
        role: { es: 'Ingeniera en Construcción • Cooperativismo (Acción)', en: 'Construction Engineer • Cooperatives' },
        location: 'Chile',
        linkedin: '',
        img: '',
        shortBio: {
            es: 'Ingeniera en construcción interesada en modelos cooperativos, infraestructura territorial y desarrollo local.',
            en: 'Construction engineer focused on cooperative models, territorial infrastructure, and local development.'
        },
        fullBio: {
            es: `<p>Ingeniera en construcción orientada al diseño de infraestructura sostenible y modelos de trabajo cooperativo para proyectos territoriales.</p>`,
            en: `<p>Construction engineer focused on sustainable infrastructure and cooperative work models.</p>`
        },
        works: []
    },
    {
        id: 'team-8',
        name: 'Rafael',
        initials: 'RF',
        role: { es: 'Sociólogo • Gestión Municipal Renca (Pensamiento)', en: 'Sociologist • Municipal Governance' },
        location: 'Renca, Santiago, Chile',
        linkedin: '',
        img: '',
        shortBio: {
            es: 'Sociólogo integrante del equipo de seguridad de la Municipalidad de Renca; análisis territorial e institucional.',
            en: 'Sociologist in the Municipality of Renca security team; territorial and institutional analysis.'
        },
        fullBio: {
            es: `<p>Sociólogo con experiencia en gestión pública local y seguridad territorial en la Municipalidad de Renca, aportando análisis institucional y social para la Comisión de Pensamiento.</p>`,
            en: `<p>Sociologist with experience in local public management and territorial security in the Municipality of Renca.</p>`
        },
        works: []
    }
];

// --- ENTREVISTAS (ES / EN) ---
const interviews = [
    {
        id: 'int-1',
        name: 'Dra. Valentina Yáñez',
        role: { es: 'Doctora en Bioacústica y Ecología Digital', en: 'PhD in Bioacoustics & Digital Ecology' },
        institution: 'Instituto de Ecología Digital del Pacífico',
        img: 'assets/interview_bioacoustics.jpg',
        headline: {
            es: '"La Inteligencia Artificial no reemplaza la escucha del territorio; amplifica los susurros de la naturaleza que habíamos olvidado."',
            en: '"Artificial Intelligence does not replace listening to the territory; it amplifies the whispers of nature we had forgotten."'
        },
        bio: {
            es: 'Investigadora especializada en el análisis bioacústico mediante redes neuronales profundas para la protección de la fauna nativa.',
            en: 'Researcher specializing in bioacoustic analysis via deep neural networks to protect native wildlife.'
        },
        qa: [
            {
                q: { es: '¿Cómo se conecta el avance del Machine Learning con la defensa de los territorios ecológicos?', en: 'How does Machine Learning connect with ecological defense?' },
                a: { es: 'El Machine Learning nos permite escuchar continuamente áreas protegidas y bosques nativos. Desplegamos micrograbadoras de audio abierto que analizan miles de horas de audio en minutos, alertando sobre deforestación.', en: 'Machine Learning allows us to continuously listen to protected forests. Open audio recorders analyze thousands of hours in minutes, alerting us to deforestation.' }
            },
            {
                q: { es: '¿Qué hallazgos recientes destacan en los registros de audio en campo?', en: 'What recent field discoveries stand out in your audio records?' },
                a: { es: 'Detectamos la presencia de especies amenazadas como el Chucao en parches de bosque fragmentado que se creían extintos. La red acústica abierta proporciona evidencia científica irrefutable en litigios ambientales.', en: 'We detected threatened species like the Chucao in fragmented forest patches thought extinct. Open acoustic monitoring provides irrefutable scientific evidence in environmental litigation.' }
            }
        ]
    },
    {
        id: 'int-2',
        name: 'Don Nahuel Painepan',
        role: { es: 'Educador Popular & Defensor del Agua', en: 'Popular Educator & Water Defender' },
        institution: 'Red de Cuencas Comunales de la Patagonia',
        img: 'assets/interview_water.jpg',
        headline: {
            es: '"El agua no es un recurso transable en bolsa; es la sangre viva que conecta la historia, la cultura y la vida de nuestras cuencas."',
            en: '"Water is not a commodity traded on stock exchanges; it is the living blood connecting history, culture, and life."'
        },
        bio: {
            es: 'Líder comunitario y educador en diálogo de saberes. Ha promovido la constitución de comités de agua limpia en el sur.',
            en: 'Community leader and educator in popular pedagogy. He has promoted clean water committees in Southern Chile.'
        },
        qa: [
            {
                q: { es: '¿Cómo dialoga el saber ancestral y popular con el conocimiento técnico de científicos y geofísicos?', en: 'How do ancestral knowledge and technical science dialogue?' },
                a: { es: 'Como decía Paulo Freire, nadie lo sabe todo. Los científicos traen sus sensores e instrumental, pero nosotros traemos la memoria de 80 años observando el río.', en: 'As Paulo Freire said, nobody knows everything. Scientists bring sensors, but we bring 80 years of memory observing the river.' }
            },
            {
                q: { es: '¿Cuál es el valor del monitoreo hídrico participativo para la comunidad?', en: 'What is the value of participatory water monitoring for the community?' },
                a: { es: 'Cuando los jóvenes del pueblo aprenden a medir el pH y el flujo del agua con los geofísicos, el conocimiento deja de ser un secreto de gabinete y se vuelve un escudo popular para cuidar nuestra cuenca.', en: 'When youth learn to measure water pH and flow alongside geophysicists, knowledge is no longer a secret; it becomes a popular shield to protect our basin.' }
            }
        ]
    },
    {
        id: 'int-3',
        name: 'Dra. Sofía Alarcón',
        role: { es: 'Doctora en Oceanografía Química & Contaminación Marina', en: 'PhD in Chemical Oceanography & Marine Pollution' },
        institution: 'Centro de Estudios del Pacífico Sur',
        img: 'assets/interview_ocean.jpg',
        headline: {
            es: '"Los microplásticos en el océano son el testimonio de un modelo de consumo insostenible que ingresa silenciosamente a nuestra dieta."',
            en: '"Ocean microplastics are testament to an unsustainable consumption model silently entering our diet."'
        },
        bio: {
            es: 'Oceanógrafa marina especializada en el rastreo de micropartículas sintéticas y bioacumulación en zooplancton.',
            en: 'Marine oceanographer specializing in synthetic microparticles and zooplankton bioaccumulation.'
        },
        qa: [
            {
                q: { es: '¿Cuál es la dimensión real del impacto de los microplásticos en las costas del Pacífico?', en: 'What is the true impact of microplastics in the Pacific?' },
                a: { es: 'Encontramos microfibras sintéticas en más del 80% de las muestras de zooplancton analizadas. Estas partículas absorben contaminantes orgánicos.', en: 'We found synthetic microfibers in over 80% of zooplankton samples. These particles absorb organic pollutants.' }
            },
            {
                q: { es: '¿Qué técnicas espectrométricas utilizan en el laboratorio mar adentro?', en: 'What ocean laboratory techniques do you deploy?' },
                a: { es: 'Utilizamos microscopía de fluorescencia y espectrometría FTIR abierta. Mapeamos la masa y número de partículas por metro cúbico de agua de mar.', en: 'We use fluorescence microscopy and open FTIR spectrometry to map mass and particle counts per cubic meter of seawater.' }
            }
        ]
    }
];

// --- ARTÍCULOS CÍBORG (ES / EN) ---
const ciborgArticles = [
    {
        id: 'ciborg-art-1',
        tag: 'OPEN WEIGHTS & IA',
        title: {
            es: 'IA Abierta para la Justicia Ambiental: Cómo los Modelos Open Weights Desbloquean la Ciencia Encerrada',
            en: 'Open AI for Environmental Justice: How Open Weights Unlock Paywalled Science'
        },
        author: 'Equipo Territorios i Desarrollo',
        date: '27 Ago 2026',
        readTime: '10 min',
        img: 'assets/ciborg_open_ai.jpg',
        excerpt: {
            es: 'Análisis sobre el paradigma de las redes neuronales abiertas. Cómo los modelos de lenguaje y visión computacional abiertos permiten traducir petabytes de datos ambientales.',
            en: 'Analysis on open neural networks. How open LLMs and computer vision allow translating petabytes of environmental data.'
        },
        content: {
            es: `
                <p class="lead-text" style="font-size:1.15rem; line-height:1.7; color:#1e293b; font-family:var(--font-editorial); margin-bottom:1.25rem;">
                    Frente a la monopolización corporativa de la Inteligencia Artificial, surge la imperiosa necesidad de declarar los ponderadores de los modelos (<em>Open Weights</em>) como bienes comunes de la humanidad.
                </p>
                <div class="article-inline-figure">
                    <img src="assets/ciborg_open_ai.jpg" alt="IA Abierta y Redes Neuronales Ambientales">
                    <div class="article-inline-caption">
                        <i class="fa-solid fa-circle-info text-cyan"></i> <strong>Figura 1:</strong> Representación gráfica de modelos Open Weights procesando variables microclimáticas, migración de especies y estado de cuencas en tiempo real.
                    </div>
                </div>
                <h3 style="font-family:var(--font-heading); font-size:1.35rem; color:#0f172a; margin-top:1.5rem; margin-bottom:0.75rem;">1. Desbloqueando Petabytes de Datos Climáticos</h3>
                <p style="font-size:1.02rem; line-height:1.7; color:#334155; font-family:var(--font-editorial); margin-bottom:1rem;">
                    Durante décadas, millones de artículos científicos y conjuntos de datos satelitales han permanecido bajo murallas de pago (<em>paywalls</em>) o en formatos ilegibles sin licencias comerciales costosas. La irrupción de modelos abiertos permite a comunidades locales, sindicatos de pescadores y laboratorios populares auditar en segundos la salud de sus ríos y bosques.
                </p>
            `,
            en: `
                <p class="lead-text" style="font-size:1.15rem; line-height:1.7; color:#1e293b; font-family:var(--font-editorial); margin-bottom:1.25rem;">
                    Faced with corporate AI monopolies, there is an urgent need to declare model weights (<em>Open Weights</em>) as common goods of humanity.
                </p>
                <div class="article-inline-figure">
                    <img src="assets/ciborg_open_ai.jpg" alt="Open AI and Environmental Neural Networks">
                    <div class="article-inline-caption">
                        <i class="fa-solid fa-circle-info text-cyan"></i> <strong>Figure 1:</strong> Graphic representation of Open Weights models processing microclimate variables and basin health in real time.
                    </div>
                </div>
            `
        }
    },
    {
        id: 'ciborg-art-2',
        tag: 'BIOACÚSTICA & ML',
        title: {
            es: 'Simbiosis Bioacústica: Algoritmos Neuronales que Escuchan los Latidos de la Selva Nativa',
            en: 'Bioacoustic Symbiosis: Neural Algorithms Listening to Native Rainforests'
        },
        author: 'Dra. Valentina Yáñez & Daniel Santander',
        date: '24 Ago 2026',
        readTime: '8 min',
        img: 'assets/ciborg_spectrogram.jpg',
        excerpt: {
            es: 'Redes neuronales convolucionales aplicadas a espectrogramas de sonido para identificar frecuencias de fauna nativa y predecir alterations ecológicas.',
            en: 'Convolutional neural networks applied to sound spectrograms to identify native wildlife frequencies.'
        },
        content: {
            es: `
                <p class="lead-text" style="font-size:1.15rem; line-height:1.7; color:#1e293b; font-family:var(--font-editorial); margin-bottom:1.25rem;">
                    La selva y el bosque no están en silencio: son una orquesta continua de biofrecuencias. La visibilización del paisaje sonoro mediante Machine Learning nos permite auditar la salud del territorio de forma no invasiva.
                </p>
                <div class="article-inline-figure">
                    <img src="assets/ciborg_spectrogram.jpg" alt="Espectrograma de Bioacústica Forestal">
                    <div class="article-inline-caption">
                        <i class="fa-solid fa-waveform text-yellow"></i> <strong>Figura 2:</strong> Análisis espectrográfico de biodiversidad sonora en la Selva Valdiviana. Identificación automática de aves nativas como Chucao y Huet-Huet.
                    </div>
                </div>
                <h3 style="font-family:var(--font-heading); font-size:1.35rem; color:#0f172a; margin-top:1.5rem; margin-bottom:0.75rem;">1. Escucha Continua y Redes Convolucionales</h3>
                <p style="font-size:1.02rem; line-height:1.7; color:#334155; font-family:var(--font-editorial); margin-bottom:1rem;">
                    Mediante micrograbadoras de audio libre instaladas en el dosel forestal, algoritmos entrenados con espectrogramas de frecuencia detectan en tiempo real tanto el canto de especies endémicas vulnerables como la presencia anómala de maquinaria pesada o tala ilegal.
                </p>
            `,
            en: `
                <p class="lead-text" style="font-size:1.15rem; line-height:1.7; color:#1e293b; font-family:var(--font-editorial); margin-bottom:1.25rem;">
                    Forests are continuous orchestras of biofrequencies. Machine learning soundscapes allow us to audit ecosystem health non-invasively.
                </p>
                <div class="article-inline-figure">
                    <img src="assets/ciborg_spectrogram.jpg" alt="Bioacoustic Spectrogram">
                    <div class="article-inline-caption">
                        <i class="fa-solid fa-waveform text-yellow"></i> <strong>Figure 2:</strong> Spectrographic analysis of sound biodiversity in the Valdivian Rainforest.
                    </div>
                </div>
            `
        }
    },
    {
        id: 'ciborg-art-3',
        tag: 'VISIÓN COMPUTACIONAL & CUENCAS',
        title: {
            es: 'Monitoreo Satelital de Cuencas Hidrográficas mediante Algoritmos Libres de Visión Computacional',
            en: 'Satellite Basin Monitoring via Open Computer Vision Algorithms'
        },
        author: 'Daniel Santander & Nicolás Arraño',
        date: '21 Ago 2026',
        readTime: '12 min',
        img: 'assets/ciborg_satellite.jpg',
        excerpt: {
            es: 'Procesamiento de imágenes satelitales ópticas para clasificar plumas de sedimento y turbidez en las desembocaduras de los ríos del Sur de Chile.',
            en: 'Processing optical satellite images to classify sediment plumes and turbidity in Southern Chile river mouths.'
        },
        content: {
            es: `
                <p class="lead-text" style="font-size:1.15rem; line-height:1.7; color:#1e293b; font-family:var(--font-editorial); margin-bottom:1.25rem;">
                    La combinación de visión computacional y sensores satelitales multispectrales permite mapear las plumas de dispersión de contaminantes y sedimentos en las desembocaduras de las grandes cuencas hidrográficas.
                </p>
                <div class="article-inline-figure">
                    <img src="assets/ciborg_satellite.jpg" alt="Monitoreo Satelital con Visión Computacional">
                    <div class="article-inline-caption">
                        <i class="fa-solid fa-satellite text-cyan"></i> <strong>Figura 3:</strong> Interfaz de visión computacional procesando imágenes Sentinel-2 para clasificar turbidez y corrientes estuarinas en costas del Pacífico.
                    </div>
                </div>
                <h3 style="font-family:var(--font-heading); font-size:1.35rem; color:#0f172a; margin-top:1.5rem; margin-bottom:0.75rem;">1. Detección Temprana de Plumas de Sedimento</h3>
                <p style="font-size:1.02rem; line-height:1.7; color:#334155; font-family:var(--font-editorial); margin-bottom:1rem;">
                    Al liberar los pipelines de procesamiento de imágenes satelitales en repositorios públicos, democratizamos la capacidad de supervisar la calidad del agua en zonas costeras sin depender de reportes corporativos autorreferenciales.
                </p>
            `,
            en: `
                <p class="lead-text" style="font-size:1.15rem; line-height:1.7; color:#1e293b; font-family:var(--font-editorial); margin-bottom:1.25rem;">
                    Combining computer vision and multispectral satellite sensors allows mapping sediment plumes in river mouths.
                </p>
                <div class="article-inline-figure">
                    <img src="assets/ciborg_satellite.jpg" alt="Satellite Computer Vision">
                    <div class="article-inline-caption">
                        <i class="fa-solid fa-satellite text-cyan"></i> <strong>Figure 3:</strong> Computer vision interface processing Sentinel-2 satellite imagery.
                    </div>
                </div>
            `
        }
    }
];


// --- NEWSLETTER MULTI-PÁGINA (ES / EN) ---
const newsletterPages = [
    {
        pageNumber: 1,
        content: {
            es: `
<div class="newsletter-editorial-dispatch">
    <!-- MASTHEAD PERIODÍSTICO AUTÉNTICO -->
    <header class="newsletter-masthead">
        <div class="newsletter-masthead-topline">
            <span><i class="fa-solid fa-water text-cyan"></i> BOLETÍN DIGITAL DE CIENCIA & TERRITORIO</span>
            <span>EDICIÓN #1 • NOVIEMBRE 2026</span>
            <span><i class="fa-regular fa-clock"></i> 6 MIN DE LECTURA</span>
        </div>

        <h1 class="newsletter-masthead-title">EL ECO DEL TERRITORIO</h1>
        <p class="newsletter-masthead-subtitle">Dossier Mensual: Mar y Microplásticos — El Viaje Invisible en el Pacífico Sur</p>

        <div class="newsletter-masthead-toolbar">
            <span style="font-size:0.82rem; color:#64748b; font-weight:600;"><i class="fa-solid fa-language"></i> Idioma / Language:</span>
            <button type="button" class="newsletter-lang-btn active" onclick="setLanguage('es')">Español</button>
            <button type="button" class="newsletter-lang-btn" onclick="setLanguage('en')">English</button>
            <span style="color:#cbd5e1;">|</span>
            <button type="button" class="newsletter-lang-btn" onclick="downloadNewsletterPDF()" style="background:#fef3c7; color:#92400e; border-color:#fde68a;">
                <i class="fa-solid fa-file-pdf"></i> Descargar PDF
            </button>
        </div>
    </header>

    <div class="newsletter-dispatch-body">
        <!-- CARTA DEL EQUIPO EDITORIAL -->
        <section class="newsletter-editor-letter">
            <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.75rem;">
                <img src="assets/daniel_clean.jpg" alt="Editor" style="width:42px; height:42px; border-radius:50%; object-fit:cover; border:2px solid var(--natgeo-yellow);">
                <div>
                    <strong style="color:#0f172a; font-size:1rem; font-family:var(--font-heading); display:block;">Carta desde la Desembocadura</strong>
                    <span style="font-size:0.8rem; color:#64748b; font-family:var(--font-ui);">Por Equipo Editorial Ciencia y Territorio • Noviembre 2026</span>
                </div>
            </div>
            <p>
                "Estimada comunidad: Cuando pensamos en la contaminación por plástico en los océanos, solemos evocar imágenes de botellas varadas o islas de basura flotando en el horizonte. Sin embargo, la ciencia contemporánea de frontera revela que la mayor amenaza para la vida marina y las poblaciones costeras es precisamente lo que el ojo humano no puede ver: billones de partículas de microplásticos (&lt;5 mm) y nanoplásticos (&lt;1 μm) que fragmentan sin cesar, descienden por las columnas de agua y se acumulan en las fosas más profundas de nuestro Pacífico Sur. Bienvenidos al primer despacho oficial de El Eco del Territorio: periodismo con rigor de campo, sin muros de pago y al servicio de la soberanía de nuestras cuencas."
            </p>
        </section>

        <!-- SUMARIO DEL DESPACHO -->
        <section class="newsletter-toc-box">
            <div class="newsletter-toc-title">
                <i class="fa-solid fa-compass text-yellow"></i> EN ESTA EDICIÓN (SUMARIO)
            </div>
            <ul class="newsletter-toc-list">
                <li><a href="#sec-dittmar"><i class="fa-solid fa-arrow-right text-cyan"></i> <strong>1. Ciencia de Frontera:</strong> El misterio de los nanoplásticos a 8.000 metros con Stefan Dittmar (GEOMAR Kiel)</a></li>
                <li><a href="#sec-aravena"><i class="fa-solid fa-arrow-right text-green"></i> <strong>2. Innovación & I+D:</strong> Descentralizar el agua y recuperar efluentes en minutos con Patrick Aravena (Binario Tech)</a></li>
                <li><a href="#sec-parra"><i class="fa-solid fa-arrow-right text-red"></i> <strong>3. Activismo Territorial:</strong> La física contra la incineración de basura con Ale Parra (RADA)</a></li>
                <li><a href="#sec-pautas"><i class="fa-solid fa-arrow-right text-yellow"></i> <strong>4. En Preparación:</strong> Primera tanda de oceanografía chilena (Prototipo de Pauta)</a></li>
            </ul>
        </section>

        <!-- SECCIÓN 1: STEFAN DITTMAR -->
        <section id="sec-dittmar" class="newsletter-section-card">
            <span class="badge-tag cyan-tag" style="margin-bottom:0.6rem; display:inline-block;">1. CIENCIA DE FRONTERA • CIENCIAS EXACTAS</span>
            <h2 style="font-family:var(--font-heading); font-size:1.85rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                El enigma de los nanoplásticos en el mar profundo: Stefan Dittmar y el proyecto PLASTRAC
            </h2>
            <img src="assets/interview_ocean.jpg" alt="Stefan Dittmar" style="width:100%; height:320px; object-fit:cover; border-radius:6px; margin-bottom:1.25rem;">
            
            <p>
                Desde el <em>Centro GEOMAR Helmholtz de Investigación Oceánica en Kiel (Alemania)</em>, el investigador <strong>Stefan Dittmar</strong> lidera el desarrollo metodológico del proyecto internacional PLASTRAC. La conclusión de su equipo es tajante: la comunidad científica ya no debate si los microplásticos existen en el océano; la verdadera barrera técnica es <strong>aislar y cuantificar los nanoplásticos (&lt;1 μm)</strong> en columnas verticales de agua antes de que atraviesen barreras celulares orgánicas.
            </p>

            <blockquote class="natgeo-quote" style="margin:1.5rem 0; padding:1.2rem 1.5rem; border-left:4px solid #0284c7; background:#f0f9ff; border-radius:4px;">
                <em>"Para partículas grandes necesitas filtrar volúmenes inmensos de agua; pero con nanoplásticos, el reto es evitar la contaminación cruzada del propio instrumental de polímeros. Las redes superficiales son cosméticas: la solución real es detener la fuente de plásticos vírgenes."</em>
                <strong style="display:block; margin-top:0.4rem; color:#0369a1; font-size:0.85rem;">— Stefan Dittmar (GEOMAR)</strong>
            </blockquote>

            <div class="newsletter-card-cta-row">
                <span style="font-size:0.9rem; color:#475569;"><i class="fa-solid fa-book-open text-cyan"></i> <strong>Entrevista completa disponible:</strong> 4 módulos con transcripción técnica Q&A.</span>
                <button type="button" class="btn-primary-natgeo" onclick="openArticleModal('art-microplasticos-geomar')">
                    Leer Reportaje & Entrevista Completa &rarr;
                </button>
            </div>
        </section>

        <!-- SECCIÓN 2: PATRICK ARAVENA -->
        <section id="sec-aravena" class="newsletter-section-card">
            <span class="badge-tag green-tag" style="margin-bottom:0.6rem; display:inline-block;">2. INNOVACIÓN & I+D APLICADA • EMPRESAS</span>
            <h2 style="font-family:var(--font-heading); font-size:1.85rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                Descentralizar el agua: Patrick Aravena y la tecnología para recuperar efluentes en minutos
            </h2>
            <img src="assets/interview_water.jpg" alt="Patrick Aravena" style="width:100%; height:320px; object-fit:cover; border-radius:6px; margin-bottom:1.25rem;">

            <p>
                Gran parte de las microfibras sintéticas y contaminantes que terminan en el mar provienen de descargas de aguas servidas no tratadas o procesadas mediante el obsoleto paradigma centralizado de 1950. El ingeniero ambiental <strong>Patrick Aravena</strong> (Binario Tech, Embajador BID-Femsa) desarrolló <em>Reiniger</em>: un sistema compacto que combina <strong>electrocoagulación y ozono</strong> para transformar el agua residual en minutos en vez de las 10 horas de las piscinas biológicas convencionales.
            </p>

            <blockquote class="natgeo-quote" style="margin:1.5rem 0; padding:1.2rem 1.5rem; border-left:4px solid #10b981; background:#f0fdf4; border-radius:4px;">
                <em>"El agua no se 'gasta', se ensucia. Debemos dejar de evaluar a la ciencia chilena por cuántos papers publica en el extranjero y premiar 'Problemas Resueltos en el Territorio' mediante Compra Pública de Innovación (CPI)."</em>
                <strong style="display:block; margin-top:0.4rem; color:#047857; font-size:0.85rem;">— Patrick Aravena (Binario Tech)</strong>
            </blockquote>

            <div class="newsletter-card-cta-row">
                <span style="font-size:0.9rem; color:#475569;"><i class="fa-solid fa-book-open text-green"></i> <strong>Entrevista completa disponible:</strong> 8 módulos detallados sobre regeneración hídrica.</span>
                <button type="button" class="btn-primary-natgeo" onclick="openArticleModal('art-agua-aravena')">
                    Leer Reportaje & Entrevista Completa &rarr;
                </button>
            </div>
        </section>

        <!-- SECCIÓN 3: ALE PARRA -->
        <section id="sec-parra" class="newsletter-section-card">
            <span class="badge-tag red-tag" style="margin-bottom:0.6rem; display:inline-block;">3. ACTIVISMO & DEFENSA TERRITORIAL</span>
            <h2 style="font-family:var(--font-heading); font-size:1.85rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                Defender el territorio frente a la incineración: Ale Parra y la lucha contra el negocio de la basura
            </h2>
            <img src="assets/ciborg_spectrogram.jpg" alt="Ale Parra RADA" style="width:100%; height:320px; object-fit:cover; border-radius:6px; margin-bottom:1.25rem;">

            <p>
                Frente a la crisis de plásticos, corporaciones e industrias promueven incineradores de basura y 'reciclaje químico' como salidas ecológicas. La bióloga <strong>Ale Parra</strong> (co-fundadora de RADA y coordinadora de la Alianza Basura Cero Chile) desmonta esta falacia apelando a la física elemental: la primera ley de la termodinámica dicta que la materia no se destruye; quemar basura únicamente transforma el plástico en furanos, dioxinas y cenizas cargadas de metales pesados que la lluvia drena hacia los ríos y el océano.
            </p>

            <blockquote class="natgeo-quote" style="margin:1.5rem 0; padding:1.2rem 1.5rem; border-left:4px solid #ef4444; background:#fef2f2; border-radius:4px;">
                <em>"Los bioplásticos y plásticos 'compostables' son un distractor peligroso bajo la Ley PUSU: en el mar chileno se comportan igual que el plástico derivado del petróleo. La alternativa real es Basura Cero, compostaje del 50% orgánico y defensa comunitaria frente al racismo ambiental."</em>
                <strong style="display:block; margin-top:0.4rem; color:#b91c1c; font-size:0.85rem;">— Ale Parra (RADA / Basura Cero)</strong>
            </blockquote>

            <div class="newsletter-card-cta-row">
                <span style="font-size:0.9rem; color:#475569;"><i class="fa-solid fa-book-open text-red"></i> <strong>Entrevista completa disponible:</strong> 5 módulos con análisis de la Ley PUSU y termodinámica.</span>
                <button type="button" class="btn-primary-natgeo" onclick="openArticleModal('art-residuos-parra')">
                    Leer Reportaje & Entrevista Completa &rarr;
                </button>
            </div>
        </section>

        <!-- SECCIÓN 4: EN PREPARACIÓN (PROTOTIPOS DE PAUTA) -->
        <section id="sec-pautas" class="newsletter-section-card">
            <span class="badge-tag yellow-tag" style="margin-bottom:0.6rem; display:inline-block;">4. EN PREPARACIÓN • PROTOTIPOS DE PAUTA TERRITORIAL</span>
            <h2 style="font-family:var(--font-heading); font-size:1.6rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                Próximas Investigaciones en el Pipeline Editorial
            </h2>
            <p style="color:#64748b; font-size:0.98rem;">
                En cumplimiento estricto de nuestro compromiso de rigor factual, las siguientes investigaciones se encuentran actualmente en fase de pauta y coordinación previa (ningún párrafo simulado es publicado hasta concretar la entrevista de campo):
            </p>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:1rem; margin-top:1.25rem;">
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #06b6d4; padding:1rem; border-radius:4px;">
                    <strong style="color:#0891b2; font-size:0.95rem;">• Dra. Camila Fernández</strong>
                    <span style="display:block; font-size:0.8rem; color:#64748b;">Directora COPAS Coastal</span>
                    <p style="font-size:0.85rem; color:#475569; margin:0.3rem 0 0 0;">Gobernanza costera, el mar como actor político y acuerdos internacionales.</p>
                </div>
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #10b981; padding:1rem; border-radius:4px;">
                    <strong style="color:#059669; font-size:0.95rem;">• Dr. Renato Quiñones</strong>
                    <span style="display:block; font-size:0.8rem; color:#64748b;">Director INCAR</span>
                    <p style="font-size:0.85rem; color:#475569; margin:0.3rem 0 0 0;">Acuicultura sustentable y preservación de fondos marinos.</p>
                </div>
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #3b82f6; padding:1rem; border-radius:4px;">
                    <strong style="color:#2563eb; font-size:0.95rem;">• Dr. Osvaldo Ulloa</strong>
                    <span style="display:block; font-size:0.8rem; color:#64748b;">Director IMO</span>
                    <p style="font-size:0.85rem; color:#475569; margin:0.3rem 0 0 0;">Exploración de la Fosa de Atacama a 8.000 metros de profundidad.</p>
                </div>
            </div>
        </section>

        <!-- PIE DE FIRMA DEL BOLETÍN -->
        <div style="margin-top:3rem; padding-top:2rem; border-top:2px dashed #cbd5e1; text-align:center;">
            <p style="font-family:var(--font-heading); font-size:1.15rem; color:#0f172a; margin-bottom:0.5rem;">
                "Conocimiento libre para la emancipación de los territorios"
            </p>
            <p style="font-size:0.88rem; color:#64748b; margin:0;">
                Ciencia y Territorio • Revista Digital Abierta • Biobío, Chile • Noviembre 2026
            </p>
        </div>
    </div>
</div>
`,
            en: `
<div class="newsletter-editorial-dispatch">
    <!-- AUTHENTIC EDITORIAL MASTHEAD -->
    <header class="newsletter-masthead">
        <div class="newsletter-masthead-topline">
            <span><i class="fa-solid fa-water text-cyan"></i> SCIENCE & TERRITORY DIGITAL DISPATCH</span>
            <span>ISSUE #1 • NOVEMBER 2026</span>
            <span><i class="fa-regular fa-clock"></i> 6 MIN READ</span>
        </div>

        <h1 class="newsletter-masthead-title">THE TERRITORIAL ECHO</h1>
        <p class="newsletter-masthead-subtitle">Monthly Dossier: Oceans & Microplastics — The Invisible Journey in the South Pacific</p>

        <div class="newsletter-masthead-toolbar">
            <span style="font-size:0.82rem; color:#64748b; font-weight:600;"><i class="fa-solid fa-language"></i> Language / Idioma:</span>
            <button type="button" class="newsletter-lang-btn" onclick="setLanguage('es')">Español</button>
            <button type="button" class="newsletter-lang-btn active" onclick="setLanguage('en')">English</button>
            <span style="color:#cbd5e1;">|</span>
            <button type="button" class="newsletter-lang-btn" onclick="downloadNewsletterPDF()" style="background:#fef3c7; color:#92400e; border-color:#fde68a;">
                <i class="fa-solid fa-file-pdf"></i> Download PDF
            </button>
        </div>
    </header>

    <div class="newsletter-dispatch-body">
        <!-- EDITORIAL BOARD LETTER -->
        <section class="newsletter-editor-letter">
            <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.75rem;">
                <img src="assets/daniel_clean.jpg" alt="Editor" style="width:42px; height:42px; border-radius:50%; object-fit:cover; border:2px solid var(--natgeo-yellow);">
                <div>
                    <strong style="color:#0f172a; font-size:1rem; font-family:var(--font-heading); display:block;">Letter from the Rivermouth</strong>
                    <span style="font-size:0.8rem; color:#64748b; font-family:var(--font-ui);">By Ciencia y Territorio Editorial Board • November 2026</span>
                </div>
            </div>
            <p>
                "Dear community: When we consider ocean plastic pollution, we often picture floating bottles or garbage patches on the horizon. Yet cutting-edge oceanography reveals that the greatest threat to marine life and coastal communities is precisely what remains invisible: trillions of microplastics (&lt;5 mm) and nanoplastics (&lt;1 μm) fragmenting endlessly, sinking down water columns, and gathering in the deepest abyssal trenches of the South Pacific. Welcome to our inaugural dispatch: field-grounded science without paywalls, committed to territorial sovereignty."
            </p>
        </section>

        <!-- DISPATCH TABLE OF CONTENTS -->
        <section class="newsletter-toc-box">
            <div class="newsletter-toc-title">
                <i class="fa-solid fa-compass text-yellow"></i> IN THIS ISSUE (TABLE OF CONTENTS)
            </div>
            <ul class="newsletter-toc-list">
                <li><a href="#sec-dittmar-en"><i class="fa-solid fa-arrow-right text-cyan"></i> <strong>1. Frontier Science:</strong> The mystery of nanoplastics at 8,000 meters with Stefan Dittmar (GEOMAR Kiel)</a></li>
                <li><a href="#sec-aravena-en"><i class="fa-solid fa-arrow-right text-green"></i> <strong>2. Applied R&D & Innovation:</strong> Decentralized water treatment in minutes with Patrick Aravena (Binario Tech)</a></li>
                <li><a href="#sec-parra-en"><i class="fa-solid fa-arrow-right text-red"></i> <strong>3. Territorial Activism:</strong> Physics against waste incineration with Ale Parra (RADA)</a></li>
                <li><a href="#sec-pautas-en"><i class="fa-solid fa-arrow-right text-yellow"></i> <strong>4. In Preparation:</strong> Chilean oceanography interview series (Interview Blueprint)</a></li>
            </ul>
        </section>

        <!-- SECTION 1: STEFAN DITTMAR -->
        <section id="sec-dittmar-en" class="newsletter-section-card">
            <span class="badge-tag cyan-tag" style="margin-bottom:0.6rem; display:inline-block;">1. FRONTIER SCIENCE • EXACT SCIENCES</span>
            <h2 style="font-family:var(--font-heading); font-size:1.85rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                The mystery of deep-sea nanoplastics: Stefan Dittmar and the PLASTRAC project
            </h2>
            <img src="assets/interview_ocean.jpg" alt="Stefan Dittmar" style="width:100%; height:320px; object-fit:cover; border-radius:6px; margin-bottom:1.25rem;">
            
            <p>
                From the <em>GEOMAR Helmholtz Centre for Ocean Research in Kiel (Germany)</em>, researcher <strong>Stefan Dittmar</strong> spearheads field sampling methods for the international PLASTRAC project. The scientific consensus is definitive: research no longer questions whether microplastics exist in marine habitats; the true methodological barrier is <strong>isolating and quantifying nanoplastics (&lt;1 μm)</strong> across vertical water columns before they traverse biological membranes.
            </p>

            <blockquote class="natgeo-quote" style="margin:1.5rem 0; padding:1.2rem 1.5rem; border-left:4px solid #0284c7; background:#f0f9ff; border-radius:4px;">
                <em>"For larger particles you need to filter massive volumes of water; for nanoplastics, the challenge is avoiding cross-contamination from lab plastic apparatuses. Surface cleanup skimmers are merely cosmetic: the real answer is stopping virgin polymer production at the source."</em>
                <strong style="display:block; margin-top:0.4rem; color:#0369a1; font-size:0.85rem;">— Stefan Dittmar (GEOMAR)</strong>
            </blockquote>

            <div class="newsletter-card-cta-row">
                <span style="font-size:0.9rem; color:#475569;"><i class="fa-solid fa-book-open text-cyan"></i> <strong>Full interview available:</strong> 4 modules with complete transcribed Q&A.</span>
                <button type="button" class="btn-primary-natgeo" onclick="openArticleModal('art-microplasticos-geomar')">
                    Read Full Feature & Interview &rarr;
                </button>
            </div>
        </section>

        <!-- SECTION 2: PATRICK ARAVENA -->
        <section id="sec-aravena-en" class="newsletter-section-card">
            <span class="badge-tag green-tag" style="margin-bottom:0.6rem; display:inline-block;">2. APPLIED R&D & INNOVATION • ENTERPRISE</span>
            <h2 style="font-family:var(--font-heading); font-size:1.85rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                Decentralizing water: Patrick Aravena and clean technology to recover effluents in minutes
            </h2>
            <img src="assets/interview_water.jpg" alt="Patrick Aravena" style="width:100%; height:320px; object-fit:cover; border-radius:6px; margin-bottom:1.25rem;">

            <p>
                A vast proportion of synthetic microfibers reaching oceans stem from untreated or poorly filtered wastewater processed through obsolete 1950s centralized structures. Environmental engineer <strong>Patrick Aravena</strong> (Binario Tech, IDB-Femsa Ambassador) built <em>Reiniger</em>: a modular system pairing <strong>electrocoagulation and ozone</strong> to treat effluents in minutes instead of 10 hours in conventional civil engineering lagoons.
            </p>

            <blockquote class="natgeo-quote" style="margin:1.5rem 0; padding:1.2rem 1.5rem; border-left:4px solid #10b981; background:#f0fdf4; border-radius:4px;">
                <em>"Water is never consumed; it simply gets dirty. We must stop evaluating science merely by how many papers are published abroad and incentivize 'Problems Solved in the Territory' via Public Procurement of Innovation (CPI)."</em>
                <strong style="display:block; margin-top:0.4rem; color:#047857; font-size:0.85rem;">— Patrick Aravena (Binario Tech)</strong>
            </blockquote>

            <div class="newsletter-card-cta-row">
                <span style="font-size:0.9rem; color:#475569;"><i class="fa-solid fa-book-open text-green"></i> <strong>Full interview available:</strong> 8 detailed modules on water regeneration.</span>
                <button type="button" class="btn-primary-natgeo" onclick="openArticleModal('art-agua-aravena')">
                    Read Full Feature & Interview &rarr;
                </button>
            </div>
        </section>

        <!-- SECTION 3: ALE PARRA -->
        <section id="sec-parra-en" class="newsletter-section-card">
            <span class="badge-tag red-tag" style="margin-bottom:0.6rem; display:inline-block;">3. TERRITORIAL ACTIVISM & ZERO WASTE</span>
            <h2 style="font-family:var(--font-heading); font-size:1.85rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                Defending the territory against incineration: Ale Parra and the struggle against the waste business
            </h2>
            <img src="assets/ciborg_spectrogram.jpg" alt="Ale Parra RADA" style="width:100%; height:320px; object-fit:cover; border-radius:6px; margin-bottom:1.25rem;">

            <p>
                Confronting plastic pollution, industrial lobbies market waste incinerators and 'chemical recycling' as green remedies. Biologist <strong>Ale Parra</strong> (co-founder of RADA and coordinator of the Zero Waste Chile Alliance) exposes this fallacy using elementary physics: the first law of thermodynamics states matter is never destroyed; burning garbage transforms solid plastic into dioxins, furans and heavy-metal ashes leached into river basins and seas.
            </p>

            <blockquote class="natgeo-quote" style="margin:1.5rem 0; padding:1.2rem 1.5rem; border-left:4px solid #ef4444; background:#fef2f2; border-radius:4px;">
                <em>"Compostable bioplastics are a corporate distraction under current legislation: in cold seawater they fragment exactly like fossil polymers. The genuine answer is Zero Waste, composting 50% organic matter, and community defense against environmental racism."</em>
                <strong style="display:block; margin-top:0.4rem; color:#b91c1c; font-size:0.85rem;">— Ale Parra (RADA / Zero Waste)</strong>
            </blockquote>

            <div class="newsletter-card-cta-row">
                <span style="font-size:0.9rem; color:#475569;"><i class="fa-solid fa-book-open text-red"></i> <strong>Full interview available:</strong> 5 structured modules on thermodynamics and PUSU legislation.</span>
                <button type="button" class="btn-primary-natgeo" onclick="openArticleModal('art-residuos-parra')">
                    Read Full Feature & Interview &rarr;
                </button>
            </div>
        </section>

        <!-- SECTION 4: IN PREPARATION (INTERVIEW BLUEPRINTS) -->
        <section id="sec-pautas-en" class="newsletter-section-card">
            <span class="badge-tag yellow-tag" style="margin-bottom:0.6rem; display:inline-block;">4. IN PREPARATION • TERRITORIAL INTERVIEW BLUEPRINTS</span>
            <h2 style="font-family:var(--font-heading); font-size:1.6rem; color:#0f172a; margin:0.3rem 0 0.85rem 0; line-height:1.25;">
                Upcoming Investigations in the Editorial Pipeline
            </h2>
            <p style="color:#64748b; font-size:0.98rem;">
                Adhering to our strict factual standard, the following series is currently in preliminary outreach and drafting stages (no simulated interview text is published until field interviews are concluded):
            </p>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:1rem; margin-top:1.25rem;">
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #06b6d4; padding:1rem; border-radius:4px;">
                    <strong style="color:#0891b2; font-size:0.95rem;">• Dr. Camila Fernández</strong>
                    <span style="display:block; font-size:0.8rem; color:#64748b;">Director COPAS Coastal</span>
                    <p style="font-size:0.85rem; color:#475569; margin:0.3rem 0 0 0;">Coastal governance, oceans as geopolitical actors and climate treaties.</p>
                </div>
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #10b981; padding:1rem; border-radius:4px;">
                    <strong style="color:#059669; font-size:0.95rem;">• Dr. Renato Quiñones</strong>
                    <span style="display:block; font-size:0.8rem; color:#64748b;">Director INCAR</span>
                    <p style="font-size:0.85rem; color:#475569; margin:0.3rem 0 0 0;">Sustainable aquaculture and benthic floor preservation.</p>
                </div>
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #3b82f6; padding:1rem; border-radius:4px;">
                    <strong style="color:#2563eb; font-size:0.95rem;">• Dr. Osvaldo Ulloa</strong>
                    <span style="display:block; font-size:0.8rem; color:#64748b;">Director IMO</span>
                    <p style="font-size:0.85rem; color:#475569; margin:0.3rem 0 0 0;">Abyssal exploration in the Atacama Trench at 8,000 meters depth.</p>
                </div>
            </div>
        </section>

        <!-- FOOTER SIGNOFF -->
        <div style="margin-top:3rem; padding-top:2rem; border-top:2px dashed #cbd5e1; text-align:center;">
            <p style="font-family:var(--font-heading); font-size:1.15rem; color:#0f172a; margin-bottom:0.5rem;">
                "Free knowledge for territorial emancipation"
            </p>
            <p style="font-size:0.88rem; color:#64748b; margin:0;">
                Ciencia y Territorio • Open Digital Journal • Biobío, Chile • November 2026
            </p>
        </div>
    </div>
</div>
`
        }
    }
];

const pastNewsletters = [
    {
        id: 'news-0',
        edition: { es: 'EDICIÓN #0 • JULIO 2026', en: 'ISSUE #0 • JULY 2026' },
        title: { es: 'Soberanía de Datos e Hidrología Comunitaria en la Patagonia Austral', en: 'Data Sovereignty & Community Hydrology in Patagonia' },
        desc: { es: 'Registro de la primera red de sensores abiertos para medir retroceso glaciar en ríos patagónicos.', en: 'First open sensor network monitoring glacial retreat in Patagonian rivers.' }
    },
    {
        id: 'news-minus-1',
        edition: { es: 'EDICIÓN ESPECIAL • JUNIO 2026', en: 'SPECIAL ISSUE • JUNE 2026' },
        title: { es: 'El Derecho Humano a la Ciencia Libre sin Barreras Comercializadas', en: 'The Human Right to Free Science Without Paywalls' },
        desc: { es: 'Ensayo inaugural sobre la visión de Alexandra Elbakyan y la democratización del saber.', en: 'Inaugural essay on Alexandra Elbakyan vision for open knowledge.' }
    }
];

const resources = [
    // --- 1. DOCUMENTALES & VIDEOS ---
    {
        id: 'doc-1',
        category: 'documental',
        type: 'DOCUMENTAL 4K',
        title: 'Glaciares de la Patagonia: Testigos del Tiempo Austral',
        author: 'Expedición Territorios i Desarrollo & CONAF',
        duration: '42 min',
        year: '2026',
        videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4', // Embed format
        img: 'assets/patagonia_expedition.jpg',
        desc: { 
            es: 'Registro audiovisual en Campo de Hielo Sur documentando el retroceso del Glaciar Grey y testimonios de guardaparques y glaciólogos sobre la crisis climática.', 
            en: 'Audiovisual record in Southern Patagonian Ice Field documenting Grey Glacier retreat and testimonies on climate crisis.' 
        },
        link: 'https://youtube.com'
    },
    {
        id: 'doc-2',
        category: 'documental',
        type: 'SERIE DOCUMENTAL',
        title: 'La Memoria Sísmica: Historia y Física de los Megaterremotos',
        author: 'Depto. de Geofísica & Red Sismológica Territorial',
        duration: '35 min',
        year: '2025',
        videoUrl: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
        img: 'assets/atacama_sky.jpg',
        desc: { 
            es: 'Un viaje por la geodinámica de la subducción chilena desde Valdivia 1960 hasta el presente: ondas elásticas, monitoreo en tiempo real y memoria popular.', 
            en: 'A journey through Chilean subduction geodynamics: elastic waves, real-time monitoring, and oral memory.' 
        },
        link: 'https://youtube.com'
    },
    {
        id: 'doc-3',
        category: 'documental',
        type: 'MICRO-DOCUMENTAL',
        title: 'Turberas de Chiloé: El Gigante Esponja del Carbono',
        author: 'Brigada Archipiélago & Comunidades Huilliche',
        duration: '22 min',
        year: '2026',
        videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
        img: 'assets/valdivian_forest.jpg',
        desc: { 
            es: 'Investigación comunitaria sobre los humedales boscosos y el musgo pompón de Chiloé, su rol retenedor de agua y la defensa frente a la extracción indiscriminada.', 
            en: 'Community investigation into forested peatlands in Chiloé and their essential role in water retention.' 
        },
        link: 'https://youtube.com'
    },
    {
        id: 'doc-4',
        category: 'documental',
        type: 'EXPEDICIÓN MARINA',
        title: 'Abismo de Atacama: Muestreo a 8.000 Metros de Profundidad',
        author: 'Instituto Milenio de Oceanografía & Territorios i Desarrollo',
        duration: '28 min',
        year: '2025',
        videoUrl: 'https://www.youtube.com/embed/kJQP7kiw5Fk',
        img: 'assets/ocean.jpg',
        desc: { 
            es: 'Inmersión batimétrica en la fosa oceánica más profunda del Pacífico suroriental: seres extremófilos, sedimentos milenarios y biodiversidad abisal.', 
            en: 'Bathymetric dive in the Atacama Trench exploring extremophiles and deep-sea benthic biodiversity.' 
        },
        link: 'https://youtube.com'
    },

    // --- 2. PAPERS CIENTÍFICOS ---
    {
        id: 'pap-1',
        category: 'paper',
        type: 'PAPER REVISADO POR PARES',
        title: 'Sismicidad Intraplaca y Tectónica Activa en la Zona de Falla Liquiñe-Ofqui',
        author: 'Santander, D., & Colaboradores Geofísicos',
        institution: 'Andean Geology / Open Geosciences',
        year: '2025',
        doi: '10.5027/andgeoV52n2-3640',
        img: 'assets/ciborg_spectrogram.jpg',
        desc: { 
            es: 'Relocalización de microsismos con dobles diferencias y tomografía sísmica local a lo largo del arco volcánico de la Patagonia septentrional.', 
            en: 'Microearthquake relocation using double-difference algorithms and seismic tomography along Northern Patagonian volcanic arc.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'pap-2',
        category: 'paper',
        type: 'PAPER OPEN ACCESS',
        title: 'Cuantificación de Microplásticos en Sedimentos Costeros de la Corriente de Humboldt',
        author: 'Equipo Científico UNESCO & Territorios i Desarrollo',
        institution: 'Marine Pollution Bulletin',
        year: '2026',
        doi: '10.1016/j.marpolbul.2026.114820',
        img: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1000',
        desc: { 
            es: 'Evaluación espectrométrica de polímeros sintéticos (PE, PP y PET) a lo largo de 500 km de litoral centro-sur de Chile y su bioacumulación en peces bentónicos.', 
            en: 'Spectrometric evaluation of synthetic polymers along 500 km of Central-South Chilean coast.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'pap-3',
        category: 'paper',
        type: 'PREPRINT CIENTÍFICO',
        title: 'Retroceso Superficial y Adelgazamiento Glaciar en Campos de Hielo (2015-2025)',
        author: 'Arraño, N., Santander, D. & Red Glaciológica',
        institution: 'Earth Surface Processes & Landforms (Preprint)',
        year: '2026',
        doi: '10.1002/esp.5920',
        img: 'assets/patagonia.jpg',
        desc: { 
            es: 'Cálculo de balances de masa geodésicos a partir de modelos digitales de elevación satelitales Sentinel y Copernicus DEM en cuencas de fiordos.', 
            en: 'Geodetic mass balance calculation from satellite DEMs across Patagonian fjord basins.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },

    // --- 3. TESIS PASADAS ---
    {
        id: 'tes-1',
        category: 'tesis',
        type: 'TESIS DE GEOFÍSICA',
        title: 'Modelación Gravimétrica 3D y Estructura de la Cuenca Central de Santiago',
        author: 'Ignacio Morales Vidal (Prof. Guía: Dr. R. Charrier)',
        institution: 'Universidad de Chile — Fac. de Ciencias Físicas y Matemáticas',
        year: '2024',
        grade: 'Tesis de Pregrado (Nota 7.0 con Distinción Máxima)',
        img: 'assets/ciborg_satellite.jpg',
        desc: { 
            es: 'Inversión 3D de datos gravimétricos terrestres para delimitar la geometría del basamento rocoso y su influencia en la amplificación sísmica en la Región Metropolitana.', 
            en: '3D gravity inversion constraining bedrock geometry and seismic amplification in Santiago Basin.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'tes-2',
        category: 'tesis',
        type: 'TESIS DE MAGÍSTER',
        title: 'Detección de Deformación del Terreno e Inundaciones Mediante Radar InSAR en la Araucanía',
        author: 'Valentina Soto Alarcón (Prof. Guía: Dra. C. Valenzuela)',
        institution: 'Universidad de Concepción — Postgrado en Geociencias',
        year: '2024',
        grade: 'Tesis de Magíster en Geofísica y Teledetección',
        img: 'assets/atacama_sky.jpg',
        desc: { 
            es: 'Aplicación de series temporales de interferometría radar Sentinel-1 para mapear subsidencia en cuencas aluviales y calibrar modelos de evacuación comunitaria.', 
            en: 'Sentinel-1 InSAR time series for alluvial basin subsidence mapping and community risk models.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },
    {
        id: 'tes-3',
        category: 'tesis',
        type: 'TESIS DE GEOGRAFÍA',
        title: 'Cartografía Social de Conflictos por el Agua en la Cuenca del Río Choapa',
        author: 'Camila Sanhueza Lagos',
        institution: 'Universidad de Playa Ancha — Depto. de Geografía',
        year: '2023',
        grade: 'Tesis de Licenciatura en Geografía Territorial',
        img: 'assets/valdivian_forest.jpg',
        desc: { 
            es: 'Mapeo participativo con comunidades agrícolas y comités de agua potable rural frente al avance de faenas extractivas en valles de cabecera.', 
            en: 'Participatory community mapping of water rights and headwater valley ecosystems.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },

    // --- 4. LIBROS & MANUALES ---
    {
        id: 'lib-1',
        category: 'libro',
        type: 'LIBRO FUNDACIONAL',
        title: 'Pedagogía del Oprimido (Edición con Guía de Estudio)',
        author: 'Paulo Freire',
        institution: 'Ediciones Tierra Abierta',
        year: 'Edición Territorial 2026',
        img: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1000',
        desc: { 
            es: 'Obra indispensable de la educación popular y la emancipación del pensamiento crítico. Incluye guía de lectura para colectivos territoriales.', 
            en: 'Foundational work on critical pedagogy, popular education, and collective emancipation.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },
    {
        id: 'lib-2',
        category: 'libro',
        type: 'MANUAL TÉCNICO ABIERTO',
        title: 'Geofísica de la Tierra Sólida: Procesos Dinámicos y Métodos de Campo',
        author: 'Colectivo Editorial Territorios i Desarrollo',
        institution: 'Manual Abierto CC-BY-NC',
        year: '2025',
        img: 'assets/ciborg_open_ai.jpg',
        desc: { 
            es: 'Manual introductorio que sintetiza sismología, gravimetría, magnetometría y prospección eléctrica con explicaciones sencillas y ejemplos andinos.', 
            en: 'Introductory open manual covering solid earth geophysics, seismology, gravity and field methods.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'lib-3',
        category: 'libro',
        type: 'GUÍA METODOLÓGICA',
        title: 'Manual de Mapeo Comunitario y SIG Libre: QGIS para Territorios',
        author: 'Laboratorio de Cartografía Popular',
        institution: 'Ediciones Comunitarias',
        year: '2026',
        img: 'assets/patagonia_expedition.jpg',
        desc: { 
            es: 'Guía paso a paso desde la descarga de imágenes satelitales Sentinel hasta la impresión de mapas vectoriales participativos sin costo de licencias.', 
            en: 'Step-by-step participatory GIS manual using open source QGIS and open satellite data.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },

    // --- 5. APUNTES UNIVERSITARIOS ---
    {
        id: 'apu-1',
        category: 'apunte',
        type: 'APUNTES DOCENTES',
        title: 'Apuntes de Sismología: Ecuaciones de Onda y Modelo PREM',
        author: 'Cátedra de Sismología Teórica',
        institution: 'Apuntes de Pregrado en Geofísica (110 págs.)',
        year: '2025',
        img: 'assets/ciborg_spectrogram.jpg',
        desc: { 
            es: 'Deducción de ondas P y S, tensor de momento sísmico, discontinuidades de Gutenberg y Mohorovičić con problemas resueltos.', 
            en: 'Elastic wave equations, seismic moment tensors, internal discontinuities, and solved exercises.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'apu-2',
        category: 'apunte',
        type: 'GUÍA DE LABORATORIO',
        title: 'Guía Práctica de Métodos Potenciales: Gravimetría & Magnetometría',
        author: 'Laboratorio de Geofísica Aplicada',
        institution: 'Cuaderno Práctico de Campo (65 págs.)',
        year: '2025',
        img: 'assets/ciborg_satellite.jpg',
        desc: { 
            es: 'Corrección por deriva instrumental, corrección de aire libre y Bouguer, estimación de densidades y filtros de continuación ascendente.', 
            en: 'Instrument drift, free-air, Bouguer corrections, regional-residual filtering, and laboratory routines.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },
    {
        id: 'apu-3',
        category: 'apunte',
        type: 'CUADERNO DE TERRENO',
        title: 'Apuntes de Hidrología de Cuencas: Dinámica de Ríos y Aforos',
        author: 'Seminario de Hidrología de Montaña',
        institution: 'Cuadernillo de Terreno Ilustrado (54 págs.)',
        year: '2026',
        img: 'assets/patagonia.jpg',
        desc: { 
            es: 'Conceptos de cuenca vertiente, cálculo de caudales con molinete y trazadores salinos, y curvas de variación estacional en ríos cordilleranos.', 
            en: 'Watershed dynamics, streamflow gauging methods, and discharge hydrographs in mountain rivers.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'doc-5',
        category: 'documental',
        type: 'MICRO-DOCUMENTAL',
        title: 'Fiordos Silenciosos: La Vida Oculta en el Bentos Austral',
        author: 'Expedición Costera & Dra. Sofía Alarcón',
        duration: '19 min',
        year: '2026',
        videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
        img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
        desc: { 
            es: 'Inmersiones fotográficas en los canales patagónicos descubriendo corales de agua fría y bosques de macroalgas amenazados por la industria acuícola.', 
            en: 'Photographic dives in Patagonian channels discovering cold-water corals and kelp forests.' 
        },
        link: 'https://youtube.com'
    },
    {
        id: 'pap-4',
        category: 'paper',
        type: 'PAPER REVISADO POR PARES',
        title: 'Vulnerabilidad Hidrogeológica y Balances Hídricos en el Salar de Atacama',
        author: 'Santander, D., & Red de Geociencias del Norte',
        institution: 'Journal of South American Earth Sciences',
        year: '2026',
        doi: '10.1016/j.jsames.2026.104921',
        img: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
        desc: { 
            es: 'Modelación numérica acoplada de salmueras densas y recarga subterránea frente a tasas intensivas de bombeo minero de litio.', 
            en: 'Coupled numerical modeling of dense brines and groundwater recharge in Atacama Salt Flat.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    },
    {
        id: 'tes-4',
        category: 'tesis',
        type: 'TESIS DE GEOQUÍMICA',
        title: 'Evaluación Geoquímica de Relaves Mineros y Dispersión Fluvial en el Choapa',
        author: 'Biol. Camila Sanhueza Lagos',
        institution: 'Universidad de Chile — Fac. de Ciencias Físicas y Matemáticas',
        year: '2025',
        grade: 'Tesis de Magíster (Distinción Máxima)',
        img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        desc: { 
            es: 'Muestreo de metales pesados en sedimentos fluviales y bioacumulación en macroinvertebrados bentónicos a lo largo del Río Choapa.', 
            en: 'Heavy metal dispersion from tailing deposits into river sediments and benthic organisms.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },
    {
        id: 'lib-4',
        category: 'libro',
        type: 'ENSAYO & CRÍTICA',
        title: 'Ecología Política del Extractivismo y Soberanía Territorial en América Latina',
        author: 'Colectivo Sur Crítico & Arraño, N.',
        institution: 'Ediciones Territorio Abierto (240 págs.)',
        year: '2026',
        img: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80',
        desc: { 
            es: 'Compilación de ensayos históricos sobre la transformación del paisaje andino, ciclos mineros y la construcción comunitaria de la ciencia propia.', 
            en: 'Critical essays on historical transformations of Andean landscape and community science.' 
        },
        link: 'assets/docs/pedagogia_oprimido_resumen.pdf'
    },
    {
        id: 'apu-4',
        category: 'apunte',
        type: 'APUNTES PRÁCTICOS',
        title: 'Teledetección Satelital y Manejo de Datos Ráster con Python y GDAL',
        author: 'Daniel Santander Urrutia',
        institution: 'Guía de Programación para Geociencias (88 págs.)',
        year: '2026',
        img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
        desc: { 
            es: 'Código práctico con Jupyter Notebooks para cortar escenas satelitales, calcular NDVI/NDWI y generar mapas de pendientes con datos SRTM.', 
            en: 'Practical Python code for satellite scene processing, NDVI/NDWI indices and terrain slope calculations.' 
        },
        link: 'assets/docs/informe_microplasticos_unesco.pdf'
    }
];


const initialBlogPosts = [
    {
        id: 'art-microplasticos-geomar',
        slug: 'stefan-dittmar-nanoplasticos-geomar',
        fullInterviewHtml: {
            es: `
<div class="qa-section-header">
    <i class="fa-solid fa-microscope text-cyan" style="font-size:1.4rem;"></i>
    <h4>Módulo 1: Contexto de Investigación en GEOMAR y Proyecto PLASTRAC</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cómo surge tu vinculación con el centro GEOMAR en Kiel y cuál es el objetivo central del proyecto PLASTRAC?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> Mi formación es en ingeniería ambiental con especialización en el transporte y comportamiento de contaminantes. Más tarde, me trasladé a Kiel y me incorporé al Centro GEOMAR Helmholtz de Investigación Oceánica, donde actualmente trabajo en el proyecto PLASTRAC.</p>
        <p>Dentro del proyecto, nuestro rol principal en GEOMAR se centra en el muestreo. Puede sonar simple, pero es el paso fundamental: sin un muestreo representativo y libre de contaminación, cualquier análisis toxicológico posterior carece de validez. La meta es mapear la presencia, transporte vertical y acumulación de partículas sintéticas en diferentes columnas de agua y sedimentos marinos.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-ruler-horizontal text-yellow" style="font-size:1.4rem;"></i>
    <h4>Módulo 2: El Desafío Metodológico — Microplásticos vs. Nanoplásticos</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Por qué la distinción histórica de si los microplásticos comienzan en 5 milímetros o 1 milímetro ya no es suficiente para la ciencia actual?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> La distinción histórica de si los microplásticos comienzan en 5 milímetros o en 1 milímetro no es tan relevante en la práctica de laboratorio. En la comunidad científica somos muy conscientes de esta complejidad: los microplásticos están prácticamente en todas partes. Dondequiera que se busque en el medio ambiente, se encuentran.</p>
        <p>Pero el tamaño es solo una parte del problema: las partículas también difieren en densidad (algunas flotan y otras se hunden), en composición química y en su estado de degradación. La frontera crítica hoy son los <strong>nanoplásticos (<1 μm)</strong>. Mientras que una partícula mayor a 1 mm puede ser retenida por redes convencionales, las partículas submicrométricas tienen la capacidad potencial de atravesar barreras celulares, acumularse en tejidos orgánicos y actuar como esponjas químicas que adsorben metales pesados y contaminantes orgánicos persistentes.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-filter text-cyan" style="font-size:1.4rem;"></i>
    <h4>Módulo 3: Métodos de Muestreo y Retención en Alta Mar</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cuáles son los mayores desafíos técnicos al tomar muestras de agua y aislar partículas nanométricas?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> La clave es que siempre trabajamos con fracciones de diferente tamaño. Para detectar partículas más grandes necesitas filtrar volúmenes inmensos de agua para obtener una señal estadística confiable. Pero cuando se trata de partículas diminutas, y especialmente de nanoplásticos, la retención se vuelve el desafío mayúsculo.</p>
        <p>El reto es doble: desarrollar métodos de enriquecimiento que capturen estas partículas sin romperlas, y al mismo tiempo evitar la 'contaminación blanca' de la muestra, es decir, partículas desprendidas de la propia ropa sintética de los investigadores o de los tubos y filtros plásticos del laboratorio. Requiere protocolos analíticos ultrasensibles y salas limpias para asegurar que lo que medimos proviene realmente del océano profundo.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-earth-americas text-green" style="font-size:1.4rem;"></i>
    <h4>Módulo 4: Perspectivas Globales y Urgencia Regulatoria</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>Frente a la magnitud de este fenómeno, ¿qué medidas deberían priorizar la ciencia y la política pública internacional?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> Personalmente, considero que el cambio climático y la pérdida de biodiversidad son desafíos sistémicos mayores y urgentes, y la contaminación plástica interactúa directamente con ellos al alterar la química marina y la salud trófica.</p>
        <p>Otro gran desafío es que resulta extremadamente difícil aplicar medidas que reviertan la presencia de plásticos una vez que han entrado al océano. Las tecnologías de recolección en superficie solo capturan una fracción mínima y visible. Por eso, el punto crítico no es inventar redes milagrosas de limpieza en el mar, sino detener la fuente: políticas regulatorias estrictas que reduzcan la producción primaria de polímeros vírgenes y regulen el diseño de materiales a nivel global.</p>
    </div>
</div>
`,
            en: `
<div class="qa-section-header">
    <i class="fa-solid fa-microscope text-cyan" style="font-size:1.4rem;"></i>
    <h4>Module 1: Research Context at GEOMAR & the PLASTRAC Project</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>How did your work at GEOMAR in Kiel originate and what is the central goal of the PLASTRAC project?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> My background is in environmental engineering with a focus on contaminant transport. Later, I moved to Kiel and joined the GEOMAR Helmholtz Centre for Ocean Research, where I now work on the PLASTRAC project.</p>
        <p>Inside the project, our primary role at GEOMAR is focused on sampling. It sounds simple, but it is the foundational step: without rigorous, representative and contamination-free field sampling, any subsequent ecotoxicological analysis is flawed. We aim to understand particle transport, vertical sedimentation, and marine accumulation.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-ruler-horizontal text-yellow" style="font-size:1.4rem;"></i>
    <h4>Module 2: Methodological Challenges — Microplastics vs. Nanoplastics</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>Why is the historical cutoff of 5 mm vs 1 mm no longer sufficient in contemporary ocean science?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> The historical distinction of whether microplastics start at 5 millimeters or 1 millimeter is not the decisive point in everyday research. Within the scientific community, we know microplastics are essentially everywhere. Wherever you look in the marine environment, you find them.</p>
        <p>Size is only one factor: density, chemical polymer composition, and weathering state matter immensely. Today's true frontier is <strong>nanoplastics (<1 μm)</strong>. While larger particles (>1 mm) can be skimmed or ingested by macrofauna, submicrometer particles can potentially cross cellular membranes, adsorb heavy metals via high surface-area ratios, and settle into deep marine snow aggregates.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-filter text-cyan" style="font-size:1.4rem;"></i>
    <h4>Module 3: Open-Sea Sampling and Contamination Avoidance</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>What are the key technical hurdles when sampling water columns and isolating nanoplastics?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> The key idea is that we always work with different size fractions. To detect larger particles, you need to filter massive volumes of water. When it comes to very small particles, retention becomes a major challenge.</p>
        <p>We face a double challenge: developing enrichment methods that retain submicrometer particles without fragmenting them, while strictly preventing procedural contamination from synthetic clothing or lab filtration apparatuses. It demands clean-room standards and meticulous analytical verification.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-earth-americas text-green" style="font-size:1.4rem;"></i>
    <h4>Module 4: Global Perspectives and Urgent Policy Priorities</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>Given the scale of plastic pollution, what priorities must international science and governance embrace?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Stefan Dittmar:</strong> Personally, climate change and ecosystem collapse represent even larger systemic crises, and plastic pollution directly exacerbates marine chemical imbalances.</p>
        <p>Furthermore, taking countermeasures to reverse plastic once it has entered the open ocean is nearly impossible. Surface skimmers only collect a visible fraction. The critical answer lies at the source: binding international policies reducing primary virgin polymer production and mandating circular material design.</p>
    </div>
</div>
`
        },
        editorialNature: 'ciencia_exacta',
        editorialNatureLabel: { 
            es: 'CIENCIA DE FRONTERA • CIENCIAS EXACTAS', 
            en: 'FRONTIER SCIENCE • EXACT SCIENCES' 
        },
        tagClass: 'cyan-tag',
        category: 'oceanos',
        categoryName: { es: 'OCÉANOS & NANOPLÁSTICOS', en: 'OCEANS & NANOPLASTICS' },
        title: { 
            es: 'El misterio de los nanoplásticos en el mar profundo: Stefan Dittmar y el proyecto PLASTRAC', 
            en: 'The Mystery of Deep-Sea Nanoplastics: Stefan Dittmar and the PLASTRAC Project' 
        },
        author: 'Stefan Dittmar & Equipo Territorios i Desarrollo',
        authorAvatar: 'assets/nicolas_clean.jpg',
        date: '20 Nov 2026',
        readTime: '10 min lectura',
        img: 'assets/interview_ocean.jpg',
        quote: 'Wherever you look in the environment, you find microplastics. The real challenge is developing sampling and enrichment methods that allow us to collect and quantify nanoplastics under 1 micrometer before they cross cellular barriers.',
        excerpt: { 
            es: 'Stefan Dittmar (Centro GEOMAR Helmholtz de Investigación Oceánica Kiel, proyecto PLASTRAC) analiza los métodos de muestreo fraccionado, el transporte vertical hacia el fondo marino y por qué el cambio climático amplifica la persistencia de polímeros sintéticos.', 
            en: 'Stefan Dittmar (GEOMAR Helmholtz Centre for Ocean Research Kiel, PLASTRAC project) analyzes fractionated sampling methods, vertical transport into the seabed, and why climate change amplifies synthetic polymer persistence.' 
        },
        content: { 
            es: `<p class="lead-text">La presencia de partículas plásticas en los ecosistemas marinos ha superado con creces la imagen de las islas de basura superficiales. Hoy la ciencia oceánica de frontera enfrenta una amenaza mucho más insidiosa: la fragmentación de polímeros en microplásticos (&lt;5 mm) y nanoplásticos (&lt;1 μm), capaces de viajar miles de kilómetros y descender hacia las fosas oceánicas más profundas del planeta.</p>
            
            <div class="natgeo-quote" style="background:#f8fafc; border-left:4px solid #0284c7; padding:1.2rem; margin:1.5rem 0;">
                <strong style="color:#0f172a; display:block; margin-bottom:0.4rem;">Diálogo con Stefan Dittmar (GEOMAR Helmholtz, Kiel):</strong>
                <em>"En la comunidad científica somos muy conscientes de la complejidad. Los microplásticos están prácticamente en todas partes. El problema técnico fundamental hoy es el muestreo: para partículas grandes necesitas filtrar volúmenes inmensos de agua; para partículas nanométricas, el desafío es retenerlas sin destruirlas ni contaminar la muestra con el propio instrumental plástico de laboratorio."</em>
            </div>

            <h3 style="font-family:var(--font-heading); margin-top:1.8rem;">Muestreo Fraccionado: El Proyecto PLASTRAC</h3>
            <p>Dentro del proyecto PLASTRAC en GEOMAR, el foco central está puesto en la metodología de toma de muestras. Trabajar con fracciones de distinto tamaño es indispensable porque la física del transporte marino opera a escalas dispares: las partículas mayores de 1 milímetro flotan o son consumidas por macrofauna; las partículas submicrométricas interactúan con la microbiota marina, adsorben metales pesados y son transportadas mediante agregados orgánicos ('nieve marina') hacia el lecho abisal.</p>

            <div style="background:rgba(14,165,233,0.08); border:1px solid #0ea5e9; border-radius:8px; padding:1.2rem; margin:1.5rem 0;">
                <h4 style="color:#0284c7; margin-bottom:0.5rem;"><i class="fa-solid fa-microscope"></i> Cajas de Conceptos Clave</h4>
                <ul style="margin:0; padding-left:1.2rem; line-height:1.7; color:#334155;">
                    <li><strong>Microplásticos (1 μm – 5 mm):</strong> Procedentes de fibras sintéticas textiles, desgaste de neumáticos y degradación de envases primarios.</li>
                    <li><strong>Nanoplásticos (&lt; 1 μm):</strong> Invisibles al microscopio óptico convencional, con capacidad de permear membranas biológicas y acumularse en tejidos orgánicos.</li>
                    <li><strong>Efecto Vector:</strong> Su gran área superficial por unidad de masa convierte a los nanoplásticos en esponjas químicas que concentran hidrocarburos y pesticidas marinos.</li>
                </ul>
            </div>

            <p>Para Dittmar, existe además una correlación directa con la crisis climática: el calentamiento de las columnas de agua altera la estratificación oceánica y la velocidad de decantación. Sin normativas internacionales que obliguen a la reducción drástica de la producción de plásticos vírgenes, las tecnologías de limpieza superficial resultan meros paliativos cosméticos frente a un volumen que se acumula en las profundidades por siglos.</p>
            
            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem; display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                <span style="font-size:0.8rem; font-weight:700; color:#475569;"><i class="fa-solid fa-tags text-cyan"></i> Descriptores temáticos:</span>
                <span style="color:#0284c7; font-size:0.85rem; font-weight:600;">#MarYMicroplásticos #PLASTRAC #GEOMAR #Nanoplásticos #OcéanoPacífico #CienciaYTerritorio #CienciaAbierta</span>
            </div>`, 
            en: `<p class="lead-text">Plastic pollution in marine ecosystems has evolved far beyond surface garbage patches. Today, cutting-edge ocean science confronts a much more insidious threat: the fragmentation of polymers into microplastics (&lt;5 mm) and nanoplastics (&lt;1 μm), capable of traversing thousands of nautical miles and descending into the deepest ocean trenches on Earth.</p>
            <div class="natgeo-quote" style="background:#f8fafc; border-left:4px solid #0284c7; padding:1.2rem; margin:1.5rem 0;">
                <strong style="color:#0f172a; display:block; margin-bottom:0.4rem;">Dialogue with Stefan Dittmar (GEOMAR Helmholtz, Kiel):</strong>
                <em>"Wherever you look in the environment, you find microplastics. The critical challenge is sampling: detecting large particles requires filtering immense volumes of water; for nanoplastics, retention and contamination prevention during collection is the true barrier."</em>
            </div>
            <p>Within the PLASTRAC project at GEOMAR, our efforts center on fractionated sampling across vertical water columns to understand deep-sea sedimentation and toxicological vectors in food webs.</p>
            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem;">
                <span style="color:#0284c7; font-size:0.85rem; font-weight:600;">#MarYMicroplastics #PLASTRAC #GEOMAR #Nanoplastics #PacificOcean #OpenScience</span>
            </div>` 
        }
    },
    {
        id: 'art-agua-aravena',
        slug: 'patrick-aravena-descentralizar-agua',
        fullInterviewHtml: {
            es: `
<div class="qa-section-header">
    <i class="fa-solid fa-user-gear text-green" style="font-size:1.4rem;"></i>
    <h4>1. Presentación y Trayectoria</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Quién eres y cómo fue tu camino desde la ingeniería ambiental hacia el desarrollo de soluciones tecnológicas para el agua?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Comencé en la ingeniería ambiental y durante una década me sumergí en el mundo corporativo, liderando proyectos en gestión de residuos sólidos, consultoría para el Estado y soluciones hídricas. Sin embargo, tras diez años de ver los mismos desafíos repetirse, sentí que la consultoría tradicional a veces solo 'administra' los problemas en lugar de resolverlos de raíz. Ese fue mi punto de inflexión hacia el emprendimiento y la innovación.</p>
        <p>Gracias a una beca en Innovation Management, comprendí que la I+D+i no es solo un concepto académico, sino la llave maestra para crear soluciones tecnológicas que realmente aborden problemas que el mercado ya daba por 'resignados'. Hoy mi enfoque no es solo diagnosticar, sino desarrollar tecnología que transforme la relación que tenemos con el agua.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-flask-vial text-green" style="font-size:1.4rem;"></i>
    <h4>2. Ciencia Aplicada a Problemas Reales: La Tecnología Reiniger</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cuál fue el problema específico que quisieron resolver y cómo funciona el sistema para recuperar agua residual?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> El problema de fondo es que seguimos intentando resolver los desafíos del siglo XXI con la mentalidad de ingeniería de 1950. Actualmente, el saneamiento depende de un modelo centralizado: grandes plantas con piscinas bioquímicas gigantes que tardan en promedio 10 horas en tratar un efluente. Esto deja desamparadas a las comunidades rurales y periurbanas.</p>
        <p>Nuestra tecnología, <em>Reiniger</em>, rompe con este esquema mediante un tratamiento electroquímico integrado que ocurre en un solo paso. Imaginemos que el agua residual es una 'sopa desordenada' de contaminantes: primero, mediante un 'ataque' oxidante con ozono u oxígeno atómico, desarmamos las moléculas complejas y patógenos; segundo, aplicamos un 'imán' eléctrico (electrocoagulación) que atrae las partículas invisibles hasta darles peso para ser filtradas. El salto disruptivo es el factor tiempo: logramos la pureza en cuestión de minutos, eliminando la necesidad de hectáreas de piscinas de decantación.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-cloud-sun-rain text-cyan" style="font-size:1.4rem;"></i>
    <h4>3. Cambio Climático y Territorio</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cómo se conecta la crisis hídrica con el cambio climático en Chile y qué rol juega la ingeniería modular?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> El agua no es solo un recurso ambiental, es el motor de la civilización: los 17 ODS dependen de ella y cerca del 45% del PIB global está vinculado a su disponibilidad. El cambio climático para los territorios no es una estadística lejana, es la pérdida de medios de vida.</p>
        <p>El error histórico ha sido buscar agua cada vez más lejos (tuberías kilométricas o camiones aljibe). La ingeniería modular y descentralizada permite tratar y regenerar el agua en el mismo punto donde se produce la descarga, creando seguridad hídrica local inmediata.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-eye-slash text-yellow" style="font-size:1.4rem;"></i>
    <h4>4. Lo que la Sociedad no Está Viendo</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Qué errores comunes ves en cómo abordamos el agua en Chile?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Veo cuatro sesgos críticos:
        <br>1. <em>El sesgo de la gran obra:</em> Creer que solo las megaobras de hormigón sirven.
        <br>2. <em>El agua de descarte como residuo y no como activo:</em> El agua no se 'gasta', se ensucia. Con la tecnología adecuada, cada descarga es una fuente de agua pura.
        <br>3. <em>La desconexión entre ciencia y mercado:</em> Tenemos científicos brillantes pero falta transferencia tecnológica al terreno.
        <br>4. <em>El estigma del agua recuperada:</em> La sociedad aún tiene el prejuicio de que el agua de reúso es 'de segunda clase', cuando los análisis demuestran que puede tener mayor pureza que aguas de pozo contaminadas con arsénico o pesticidas.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-handshake-simple text-green" style="font-size:1.4rem;"></i>
    <h4>5. Ciencia, Innovación y Compra Pública (CPI)</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cómo podemos conectar mejor la ciencia, la tecnología y las decisiones públicas?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Hoy los fondos públicos en Chile evalúan a los investigadores por cuántos papers publicaron en revistas extranjeras. La evolución ineludible es evaluar los proyectos por <strong>'Problemas Resueltos en el Territorio'</strong>.</p>
        <p>Deben existir criterios de Compra Pública de Innovación (CPI), donde el Estado chileno sea el primer comprador y validador de tecnologías creadas por científicos y emprendedores locales para solucionar la escasez hídrica en municipios y servicios sanitarios rurales (APR).</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-infinity text-cyan" style="font-size:1.4rem;"></i>
    <h4>6. Relación entre Tecnología, Medio Ambiente y Regeneración</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Crees que tendremos que normalizar la reutilización del agua en nuestra vida diaria?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Sin ninguna duda. Estamos entrando en la era de la regeneración. Históricamente operamos bajo el modelo lineal: extraer, usar y descartar. Ante la escasez, ese modelo colapsó. La tecnología hoy nos permite cerrar el ciclo y pasar de la extracción continua a la custodia perpetua del agua.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-satellite-dish text-yellow" style="font-size:1.4rem;"></i>
    <h4>7. Mirada a Futuro: El Escenario Hídrico a 20 o 30 Años</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cómo imaginas el escenario del agua en Chile en las próximas décadas?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Visualizo un territorio cubierto por una red de infraestructura hídrica inteligente y descentralizada. Células de tratamiento operadas con energías renovables en cada comunidad, escuela rural y polo industrial, monitoreadas por sensores abiertos y devolviendo agua limpia a los acuíferos y cuencas.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-seedling text-green" style="font-size:1.4rem;"></i>
    <h4>8. Cierre Reflexivo y Mensaje a Nuevas Generaciones</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Qué mensaje dejarías a las nuevas generaciones de investigadoras e ingenieros?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Que no se resignen a los problemas heredados. Las soluciones convencionales ya dieron lo que tenían que dar. El rol de la ciencia y la tecnología no es contemplar la crisis, sino tener la valentía ética y técnica de construir soluciones que devuelvan la dignidad a las personas en sus territorios.</p>
    </div>
</div>
`,
            en: `
<div class="qa-section-header">
    <i class="fa-solid fa-user-gear text-green" style="font-size:1.4rem;"></i>
    <h4>1. Presentation & Career Trajectory</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>Who are you and how was your journey from environmental engineering to applied water tech?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> I began in environmental engineering and spent a decade in corporate consulting, leading projects in solid waste, government consulting, and water solutions. Seeing the same challenges repeat year after year convinced me that conventional consulting often merely manages problems rather than solving them at the root. That was my turning point toward technological innovation.</p>
        <p>Through an Innovation Management scholarship, I realized R&D&I is not just an academic catchphrase, but the master key to build solutions that democratize water access. Today my purpose is developing clean technology that transforms our relationship with water.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-flask-vial text-green" style="font-size:1.4rem;"></i>
    <h4>2. Applied Science: Reiniger Technology</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>What specific challenge did you tackle and how does your wastewater treatment system operate?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> We are trying to solve 21st-century water emergencies with 1950s engineering paradigms. Conventional sanitation depends on centralized megaplant structures requiring hectares of slow biochemical lagoons that take an average of 10 hours per cubic meter. Rural and peri-urban communities are left abandoned.</p>
        <p>Our technology, <em>Reiniger</em>, changes this through integrated single-step electrochemistry: ozone oxidation dismantles complex pollutants and pathogens at the molecular level, while electrocoagulation acts as an electrical magnet attracting microscopic particles until they can be filtered. The breakthrough is time: we achieve potable purity in minutes, rendering sprawling civil lagoons obsolete.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-cloud-sun-rain text-cyan" style="font-size:1.4rem;"></i>
    <h4>3. Climate Emergency & Territorial Impact</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>How does water scarcity connect with climate impacts in Chilean territories?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Water is the engine of civilization: all 17 SDGs rely on it and roughly 45% of global GDP is tied to its availability. Climate disruption in local basins is not an abstract graph; it is the immediate loss of rural livelihoods. Modular, decentralized engineering allows communities to regenerate water right where it is consumed.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-eye-slash text-yellow" style="font-size:1.4rem;"></i>
    <h4>4. Overcoming Societal Biases</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>What systemic misconceptions must we dismantle?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Four crucial biases:
        <br>1. <em>The mega-civil engineering bias:</em> Believing only gigantic centralized concrete projects work.
        <br>2. <em>Treating discharged water as waste instead of an asset:</em> Water is never destroyed; it simply gets dirty.
        <br>3. <em>The disconnection between academic research and commercial deployment.</em>
        <br>4. <em>Cultural stigma against recovered water:</em> Laboratory metrics prove regenerated water often exhibits higher chemical purity than untreated wells contaminated with arsenic or pesticides.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-handshake-simple text-green" style="font-size:1.4rem;"></i>
    <h4>5. Science, Innovation & Public Procurement (CPI)</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>How can we bridge research, technology, and public governance?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Public funding currently ranks scientists by how many papers they publish in foreign journals. We must evolve to evaluate projects based on <strong>'Problems Solved in the Territory'</strong>. The State must become the primary buyer of local clean tech through Public Procurement of Innovation (CPI).</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-infinity text-cyan" style="font-size:1.4rem;"></i>
    <h4>6. The Era of Regeneration</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>Are we entering a stage where recycled water becomes normal everyday reality?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Absolutely. We are transitioning from the extractive linear model (take, make, discard) to an era of regeneration, treating water as a perpetual circular asset.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-seedling text-green" style="font-size:1.4rem;"></i>
    <h4>7. Message to Future Generations</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>What is your message for emerging engineers and scientists?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Patrick Aravena:</strong> Do not surrender to inherited paradigms. The duty of technology is not merely to document crises, but to possess the ethical courage to build tools that restore territorial sovereignty and dignity.</p>
    </div>
</div>
`
        },
        editorialNature: 'empresa_innovacion',
        editorialNatureLabel: { 
            es: 'INNOVACIÓN & I+D APLICADA • EMPRESAS', 
            en: 'APPLIED R&D & INNOVATION • ENTERPRISE' 
        },
        tagClass: 'green-tag',
        category: 'territorios',
        categoryName: { es: 'TECNOLOGÍA & AGUA', en: 'TECH & WATER' },
        title: { 
            es: 'Descentralizar el agua: Patrick Aravena y la tecnología para recuperar efluentes en minutos', 
            en: 'Decentralizing Water: Patrick Aravena and Clean Technology to Recover Effluents in Minutes' 
        },
        author: 'Patrick Aravena P. & Daniel Santander',
        authorAvatar: 'assets/daniel_clean.jpg',
        date: '18 Nov 2026',
        readTime: '12 min lectura',
        img: 'assets/interview_water.jpg',
        quote: 'Seguimos intentando resolver los desafíos del siglo XXI con la mentalidad de ingeniería de 1950: megaplantas centralizadas que solo sirven si atienden a cientos de miles. El futuro es descentralizado, modular y de impacto territorial inmediato.',
        excerpt: { 
            es: 'Patrick Aravena (Binario Tech, Embajador BID-Femsa) explica cómo la electrocoagulación y el ozono reducen el tratamiento de descargas de 10 horas a minutos, evitando que contaminantes y microplásticos alcancen ríos y cuencas costeras.', 
            en: 'Patrick Aravena (Binario Tech, IDB-Femsa Ambassador) explains how electrocoagulation and ozone reduce wastewater treatment from 10 hours to minutes, preventing pollutants from reaching coastal basins.' 
        },
        content: { 
            es: `<p class="lead-text">La escasez hídrica en Chile no es solo un fenómeno de sequía meteorológica; es el resultado de un modelo de infraestructura obsoleto. Durante décadas, el saneamiento ha descansado en megaobras civiles centralizadas con enormes lagunas de estabilización bioquímica que tardan un promedio de 10 horas en tratar un metro cúbico de agua, dejando a las zonas periurbanas y rurales desamparadas y permitiendo que miles de toneladas de efluentes sin tratar lleguen a estuarios y costas.</p>

            <div class="natgeo-quote" style="background:#f8fafc; border-left:4px solid #10b981; padding:1.2rem; margin:1.5rem 0;">
                <strong style="color:#0f172a; display:block; margin-bottom:0.4rem;">Patrick Aravena (Binario Tech / Embajador Premios BID-Femsa):</strong>
                <em>"En Binario Tech desarrollamos Reiniger para transformar una planta de tratamiento desde una 'obra de construcción perpetua' a un 'producto tecnológico plug-and-play'. Mediante electrocoagulación integrada y oxidación avanzada con ozono, desarmamos los contaminantes a nivel molecular y los aglomeramos eléctricamente en minutos. Lo que antes demandaba piscinas de hectáreas enteras, hoy ocurre en una celda compacta."</em>
            </div>

            <h3 style="font-family:var(--font-heading); margin-top:1.8rem;">La Conexión con los Océanos y Microfibras</h3>
            <p>Gran parte de los microplásticos y microfibras sintéticas que contaminan el mar provienen de descargas de aguas servidas no tratadas o deficientemente filtradas por plantas convencionales. Al acelerar y compactar el proceso electroquímico, la floculación eléctrica permite atrapar micropartículas y fibras textiles que los decantadores de gravedad dejan escapar hacia los ríos y el mar.</p>

            <div style="background:rgba(16,185,129,0.08); border:1px solid #10b981; border-radius:8px; padding:1.2rem; margin:1.5rem 0;">
                <h4 style="color:#059669; margin-bottom:0.5rem;"><i class="fa-solid fa-handshake-angle"></i> Compra Pública de Innovación (CPI) y Soberanía</h4>
                <p style="margin:0; color:#334155; line-height:1.6;">Hoy los fondos de ciencia en Chile evalúan a los investigadores por la cantidad de papers publicados en revistas extranjeras. La evolución ineludible es medir el éxito por <strong>'Problemas Resueltos en el Territorio'</strong>. El Estado chileno debe convertirse en el primer comprador de tecnologías limpias locales a través de la Compra Pública de Innovación, resolviendo la emergencia hídrica comunal sin depender de corporaciones foráneas.</p>
            </div>

            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem; display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                <span style="font-size:0.8rem; font-weight:700; color:#475569;"><i class="fa-solid fa-tags text-green"></i> Descriptores temáticos:</span>
                <span style="color:#059669; font-size:0.85rem; font-weight:600;">#MarYMicroplásticos #AguasResiduales #InnovaciónHídrica #SaneamientoDescentralizado #BinarioTech #CienciaYTerritorio</span>
            </div>`, 
            en: `<p class="lead-text">Water scarcity in Chile is intimately tied to outdated sanitation paradigms. Conventional treatment plants require 10 hours of biological retention and massive civil engineering, leaving rural basins vulnerable and discharging microplastics and untreated runoffs directly into coastal rivers.</p>
            <p>Patrick Aravena and Binario Tech created Reiniger: a plug-and-play electrochemical system combining electrocoagulation and ozone, reducing retention times to minutes while capturing microfibers and industrial pollutants before they enter the marine ecosystem.</p>
            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem;">
                <span style="color:#059669; font-size:0.85rem; font-weight:600;">#MarYMicroplastics #Wastewater #DecentralizedSanitation #CleanTech #TerritorialImpact</span>
            </div>` 
        }
    },
    {
        id: 'art-residuos-parra',
        slug: 'ale-parra-defensa-territorial-residuos',
        fullInterviewHtml: {
            es: `
<div class="qa-section-header">
    <i class="fa-solid fa-users-rays text-red" style="font-size:1.4rem;"></i>
    <h4>1. Trayectoria en RADA y Defensa Ambiental en La Araucanía</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cómo nace tu compromiso con la defensa ambiental en La Araucanía y el trabajo de RADA?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> Soy bióloga de formación, especializada en gestión de recursos naturales. Cofundé la Red de Acción por los Derechos Ambientales (RADA) hace más de dos décadas porque vimos cómo se instalaban vertederos municipales de manera abusiva en comunidades campesinas y mapuche.</p>
        <p>Desde el principio comprendimos que la defensa territorial requiere combinar el rigor científico con el trabajo comunitario e intercultural: saber leer un estudio de impacto ambiental, desenmascarar las trampas técnicas de las empresas y organizar a las comunidades para defender su salud y su tierra.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-fire text-yellow" style="font-size:1.4rem;"></i>
    <h4>2. Incineración de Basura y Leyes de la Termodinámica</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>En el caso del proyecto incinerador WTE Araucanía, ¿por qué afirmas que quemar basura viola los principios de la física?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> Es algo muy básico que se enseña en la física elemental: las leyes de la termodinámica. La primera ley establece que la materia y la energía no se crean ni se destruyen, únicamente se transforman. Cuando una empresa incineradora te dice que 'hace desaparecer la basura para generar energía', te está mintiendo.</p>
        <p>Al quemar un kilo de residuos plásticos, no eliminas nada: transformas ese sólido en toneladas de gases de efecto invernadero, furanos, dioxinas y cenizas volantes cargadas de metales pesados. Los filtros magnéticos pueden retener una parte de las partículas gruesas, pero esas cenizas tóxicas deben ser depositadas en algún vertedero, donde la lluvia las lava y terminan filtrándose a las napas subterráneas y a los ríos que desembocan en el océano.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-triangle-exclamation text-red" style="font-size:1.4rem;"></i>
    <h4>3. Racismo Ambiental y Zonas de Sacrificio</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cómo opera el racismo ambiental en la instalación de vertederos e incineradores?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> En La Araucanía lo hemos documentado con claridad: los vertederos e incineradores nunca se proyectan en los barrios de altos ingresos de las ciudades. Se instalan deliberadamente en territorios rurales empobrecidos, con alta población mapuche, donde las empresas suponen que existirá menor capacidad de resistencia legal y mediática.</p>
        <p>Esto no es casualidad: documentos de la industria de incineradores en California ya señalaban en los años 80 que la ubicación óptima para estas plantas eran comunidades con bajo nivel de ingresos y menor capital político. La incineración es una herramienta de desplazamiento de la contaminación hacia las poblaciones más vulnerabilizadas.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-recycle text-green" style="font-size:1.4rem;"></i>
    <h4>4. La Trampa de los Bioplásticos y la Ley PUSU</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Qué ocurre con los llamados 'bioplásticos' y plásticos 'compostables' amparados bajo la Ley de Plásticos de un Solo Uso?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> Los bioplásticos y plásticos 'compostables' son falsas soluciones que generan una tremenda desinformación. Para que un plástico etiquetado como 'compostable' se degrade, necesita estar en una planta de compostaje industrial con temperaturas continuas superiores a 60 °C y humedad controlada.</p>
        <p>Si ese bioplástico termina en un río, en la orilla de una playa o en el agua fría del mar chileno, se comporta exactamente igual que un plástico derivado del petróleo: no se biodegrada, se fragmenta en microplásticos y asfixia a la fauna marina. Es el 'remedio peor que la enfermedad', una coartada de la industria para seguir produciendo envases desechables.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-hand-holding-heart text-red" style="font-size:1.4rem;"></i>
    <h4>5. La Alternativa: Estrategia de Basura Cero</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>¿Cuál es el camino real que propone la Alianza Basura Cero para los municipios y comunidades?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> La solución real es la estrategia de Basura Cero: más del 50% de los residuos domiciliarios son materia orgánica que jamás debería llegar a un vertedero; debe compostarse en origen para regenerar los suelos agrícolas. El resto debe gestionarse mediante rediseño de envases, sistemas de depósito y retorno de botellas de vidrio, y la prohibición efectiva de plásticos innecesarios.</p>
        <p>El reciclaje corporativo y la incineración son distracciones para evadir la responsabilidad del productor. La verdadera soberanía territorial consiste en producir menos descartes y recuperar la autonomía de nuestras cuencas.</p>
    </div>
</div>
`,
            en: `
<div class="qa-section-header">
    <i class="fa-solid fa-users-rays text-red" style="font-size:1.4rem;"></i>
    <h4>1. Trajectory in RADA & Environmental Defense in La Araucanía</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>How did your commitment to territorial defense in La Araucanía and the work of RADA begin?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> I am a biologist specialized in natural resource management. I co-founded the Environmental Rights Action Network (RADA) over twenty years ago when municipal dumps were systematically forced upon rural campesino and Mapuche communities.</p>
        <p>From day one, we understood that territorial defense requires fusing rigorous environmental science with intercultural grassroots mobilization: analyzing environmental impact assessments, exposing industry fallacies, and organizing communities to defend their ecosystems.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-fire text-yellow" style="font-size:1.4rem;"></i>
    <h4>2. Waste Incineration and Thermodynamic Laws</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>In the struggle against the WTE Araucanía incinerator, why do you state that incineration violates physical laws?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> It is foundational physics: the first law of thermodynamics. Matter and energy are neither created nor destroyed; they only change form. When an incineration company promises to 'make waste disappear while generating clean energy', they are lying.</p>
        <p>Burning a kilogram of plastic does not eliminate it: it transforms solid matter into greenhouse gases, dioxins, furans and heavy-metal fly ash. Magnetic baghouse filters capture a portion of particulate matter, but those hazardous ashes must be dumped somewhere, where rain leaches toxins into groundwater and rivers that empty into the ocean.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-triangle-exclamation text-red" style="font-size:1.4rem;"></i>
    <h4>3. Environmental Racism & Sacrifice Zones</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>How does environmental racism manifest in landfill and incinerator sitings?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> In La Araucanía the pattern is undeniable: waste incinerators are never proposed in affluent city districts. They are deliberately placed in impoverished rural areas with high Mapuche populations, where companies anticipate minimal legal pushback.</p>
        <p>This follows historic industrial tactics: California incineration manuals from the 1980s explicitly advised locating incinerators in lower-income communities with low political capital. Incineration displaces toxic pollution onto vulnerable populations.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-recycle text-green" style="font-size:1.4rem;"></i>
    <h4>4. The Myth of Bioplastics and Single-Use Plastic Legislation</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>What is the reality behind 'compostable' bioplastics promoted under single-use plastic laws?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> Compostable bioplastics are false solutions causing profound public disorientation. A bioplastic requires commercial composting conditions with sustained temperatures over 60 °C and managed aeration to break down.</p>
        <p>If that bioplastic enters a cold river or seawater, it behaves exactly like petroleum-based plastic: it fragments into microplastics and chokes marine life. It is corporate greenwashing to sustain throwaway packaging.</p>
    </div>
</div>

<div class="qa-section-header">
    <i class="fa-solid fa-hand-holding-heart text-red" style="font-size:1.4rem;"></i>
    <h4>5. The Real Pathway: Zero Waste Strategy</h4>
</div>
<div class="qa-dialogue-block">
    <div class="qa-question-box">
        <p>What is the concrete alternative advocated by the Zero Waste Alliance?</p>
    </div>
    <div class="qa-answer-box">
        <p><strong>Ale Parra:</strong> The genuine solution is Zero Waste: over 50% of municipal solid waste is organic matter that should never reach landfills, but rather undergo decentralized composting to regenerate agricultural soils. The rest must be addressed through packaging redesign, refillable deposit-return glass networks, and banning single-use plastics.</p>
    </div>
</div>
`
        },
        editorialNature: 'activismo_territorial',
        editorialNatureLabel: { 
            es: 'ACTIVISMO & DEFENSA TERRITORIAL', 
            en: 'ACTIVISM & TERRITORIAL DEFENSE' 
        },
        tagClass: 'red-tag',
        category: 'comunidad',
        categoryName: { es: 'DEFENSA TERRITORIAL & BASURA CERO', en: 'TERRITORIAL DEFENSE & ZERO WASTE' },
        title: { 
            es: 'Defender el territorio frente a la incineración: Ale Parra y la lucha contra el negocio de la basura', 
            en: 'Defending the Territory Against Incineration: Ale Parra and the Struggle Against the Waste Business' 
        },
        author: 'Ale Parra & Equipo Territorios i Desarrollo',
        authorAvatar: 'assets/rienzi_clean.jpg',
        date: '15 Nov 2026',
        readTime: '11 min lectura',
        img: 'assets/ciborg_spectrogram.jpg',
        quote: 'La primera ley de la termodinámica es implacable: la materia no se destruye, solo se transforma. Quemar basura en una planta incineradora no elimina el plástico: lo convierte en gases de efecto invernadero, dioxinas y cenizas cargadas de metales pesados que envenenan las cuencas y el mar.',
        excerpt: { 
            es: 'Ale Parra (co-fundadora de la Red de Acción por los Derechos Ambientales - RADA y coordinadora de la Alianza Basura Cero Chile) analiza la oposición al proyecto de incineración WTE Araucanía, el racismo ambiental y las leyes físicas que desmontan las falsas soluciones corporativas.', 
            en: 'Ale Parra (co-founder of RADA and coordinator of the Zero Waste Chile Alliance) discusses the opposition to the WTE Araucanía waste incineration project, environmental racism, and the physical laws debunking industrial false solutions.' 
        },
        content: { 
            es: `<p class="lead-text">En el debate ambiental contemporáneo, la industria del plástico y los promotores de la incineración de basura intentan presentar la combustión masiva y el llamado 'reciclaje químico' como alternativas ecológicas de vanguardia. Sin embargo, confrontadas con las leyes más elementales de la física y con la realidad de las comunidades de sacrificio, estas tecnologías revelan su verdadera función: perpetuar la extracción de hidrocarburos trasladando la contaminación sólida hacia la atmósfera, las aguas subterráneas y los océanos.</p>

            <div class="natgeo-quote" style="background:#f8fafc; border-left:4px solid #ef4444; padding:1.2rem; margin:1.5rem 0;">
                <strong style="color:#0f172a; display:block; margin-bottom:0.4rem;">Diálogo con Ale Parra (Bióloga, Co-fundadora de RADA / Alianza Basura Cero Chile):</strong>
                <em>"La primera ley de la termodinámica nos enseña que nada se crea ni desaparece en el universo; todo se transforma. Cuando incineras un kilo de plástico o basura, no lo haces desaparecer: lo conviertes en gases de efecto invernadero, furanos, dioxinas y cenizas cargadas de metales pesados. Los filtros magnéticos capturan parte de las partículas, pero generan un residuo altamente peligroso que termina en vertederos de zonas de sacrificio, filtrándose inexorablemente a las napas y llegando al mar a través de los ríos."</em>
            </div>

            <h3 style="font-family:var(--font-heading); margin-top:1.8rem;">La Lucha contra WTE Araucanía y el Racismo Ambiental</h3>
            <p>Parra expone cómo el proyecto de incineración WTE en La Araucanía replica patrones históricos de racismo ambiental: la instalación sistemática de basurales, vertederos e incineradores en comunidades rurales, campesinas y comunidades mapuche con menor capital político y capacidad de defensa legal. Documentos de la propia industria de incineración en California evidencian que las empresas eligen deliberadamente territorios vulnerabilizados para evitar la resistencia ciudadana.</p>

            <h3 style="font-family:var(--font-heading); margin-top:1.8rem;">La Trampa de los Bioplásticos y la Ley PUSU</h3>
            <p>Asimismo, la activista desmitifica la trampa de los 'bioplásticos' y plásticos 'compostables' amparados bajo reglamentos permisivos: estas materias requieren condiciones industriales controladas de temperatura y presión (más de 60 °C constantes) para degradarse. En el agua salada del océano o en el suelo frío del sur de Chile, un bioplástico se comporta exactamente como un plástico convencional derivado del petróleo, fragmentándose en microplásticos que asfixian la vida marina.</p>

            <div style="background:rgba(239,68,68,0.08); border:1px solid #ef4444; border-radius:8px; padding:1.2rem; margin:1.5rem 0;">
                <h4 style="color:#dc2626; margin-bottom:0.5rem;"><i class="fa-solid fa-recycle"></i> Basura Cero como Alternativa Real</h4>
                <p style="margin:0; color:#334155; line-height:1.6;">La verdadera solución no es buscar nuevas formas de quemar residuos, sino implementar la estrategia de <strong>Basura Cero</strong>: rediseño de envases, prohibición efectiva de plásticos innecesarios, compostaje comunitario descentralizado de la fracción orgánica (que representa más del 50% de la basura) y respeto irrestricto a los derechos humanos y ambientales de los territorios.</p>
            </div>

            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem; display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                <span style="font-size:0.8rem; font-weight:700; color:#475569;"><i class="fa-solid fa-tags text-red"></i> Descriptores temáticos:</span>
                <span style="color:#dc2626; font-size:0.85rem; font-weight:600;">#ActivismoTerritorial #BasuraCero #RADA #NoALaIncineración #JusticiaAmbiental #Termodinámica #MarYMicroplásticos</span>
            </div>`, 
            en: `<p class="lead-text">Waste incineration and chemical recycling are frequently marketed as green solutions. Yet under the first law of thermodynamics, matter is never destroyed: burning municipal waste and plastics merely converts solid mass into toxic dioxins, furans and heavy metal ashes that settle into coastal watersheds and marine environments.</p>
            <p>Biologist Ale Parra (co-founder of RADA and coordinator of the Zero Waste Chile Alliance) details the community struggle against the WTE Araucanía incinerator, exposing environmental racism in waste site selection and dismantling the corporate myth of compostable bioplastics.</p>
            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem;">
                <span style="color:#dc2626; font-size:0.85rem; font-weight:600;">#TerritorialActivism #ZeroWaste #RADA #NoIncineration #EnvironmentalJustice #Thermodynamics</span>
            </div>` 
        }
    }
];

// Sincronización de artículos con LocalStorage para el Panel de Administrador
const CIT_POSTS_VERSION = 'v6_in_depth_interviews';
const currentSavedVersion = localStorage.getItem('cit_posts_version');
let storedBlogPosts = localStorage.getItem('cit_blog_posts');

if (currentSavedVersion !== CIT_POSTS_VERSION || !storedBlogPosts) {
    localStorage.setItem('cit_blog_posts', JSON.stringify(initialBlogPosts));
    localStorage.setItem('cit_posts_version', CIT_POSTS_VERSION);
    storedBlogPosts = JSON.stringify(initialBlogPosts);
}

let blogPosts = storedBlogPosts ? JSON.parse(storedBlogPosts) : initialBlogPosts;
window.blogPosts = blogPosts;

window.addEventListener('cit:contentUpdated', function(e) {
    const fresh = localStorage.getItem('cit_blog_posts');
    if (fresh) {
        blogPosts = JSON.parse(fresh);
        window.blogPosts = blogPosts;
        if (typeof renderHomeBlogGrid === 'function') renderHomeBlogGrid();
        if (typeof renderBlogPostsGrid === 'function') renderBlogPostsGrid('todos');
    }
});

// --- SVG DEL PLANETA TIERRA REALÍSTICO ---
const realisticEarthSVG = `
    <svg viewBox="0 0 100 100" class="svg-earth-globe">
        <defs>
            <radialGradient id="natgeoOcean" cx="45%" cy="40%" r="60%">
                <stop offset="0%" stop-color="#00b4d8"/>
                <stop offset="50%" stop-color="#0077b6"/>
                <stop offset="85%" stop-color="#023e8a"/>
                <stop offset="100%" stop-color="#03045e"/>
            </radialGradient>
            <radialGradient id="natgeoAtmosphere" cx="50%" cy="50%" r="50%">
                <stop offset="82%" stop-color="#38bdf8" stop-opacity="0"/>
                <stop offset="96%" stop-color="#38bdf8" stop-opacity="0.75"/>
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="landGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#2a9d8f"/>
                <stop offset="50%" stop-color="#52b788"/>
                <stop offset="100%" stop-color="#e9c46a"/>
            </linearGradient>
            <linearGradient id="landDesert" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#e9c46a"/>
                <stop offset="100%" stop-color="#2a9d8f"/>
            </linearGradient>
        </defs>

        <circle cx="50" cy="50" r="48" fill="url(#natgeoAtmosphere)" />
        <circle cx="50" cy="50" r="42" fill="url(#natgeoOcean)" stroke="#38bdf8" stroke-width="1.2" />

        <path d="M 31,44 C 33,43 38,44 42,46 C 45,49 46,54 44,59 C 42,64 40,69 38,74 C 36,79 34,84 32,86 C 30,85 30,80 30,76 Z" fill="url(#landGreen)" stroke="rgba(255,255,255,0.75)" stroke-width="0.75"/>
        <path d="M 31,44 Q 29,60 32,84" fill="none" stroke="#e9c46a" stroke-width="1.2" stroke-linecap="round"/>

        <path d="M 14,19 C 16,14 24,12 36,11 C 42,12 45,15 44,20 Z" fill="url(#landGreen)" stroke="rgba(255,255,255,0.75)" stroke-width="0.75"/>
        <path d="M 62,33 C 68,32 78,33 82,40 C 85,45 84,52 79,58 Z" fill="url(#landDesert)" stroke="rgba(255,255,255,0.75)" stroke-width="0.75"/>

        <ellipse cx="50" cy="50" rx="42" ry="18" fill="none" stroke="rgba(56, 189, 248, 0.6)" stroke-dasharray="3,3" />
        <ellipse cx="50" cy="50" rx="20" ry="42" fill="none" stroke="rgba(255, 183, 3, 0.6)" stroke-dasharray="3,3" />

        <circle cx="31" cy="74" r="3.2" fill="#ffb703" class="node-pulse" />
        <circle cx="36" cy="52" r="3.2" fill="#38bdf8" class="node-pulse" />
        <circle cx="72" cy="48" r="3.2" fill="#10b981" />

        <line x1="31" y1="74" x2="36" y2="52" stroke="#ffb703" stroke-width="1.5"/>
        <line x1="36" y1="52" x2="72" y2="48" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="2,2"/>
    </svg>
`;

// --- FUNCIÓN GLOBAL DE CAMBIO DE IDIOMA ---
function setLanguage(lang) {
    console.log("setLanguage executed with:", lang);
    if (lang !== 'es' && lang !== 'en') return;
    
    window.state.lang = lang;
    localStorage.setItem('cit_lang', lang);

    // 1. Actualizar botones del selector de idioma (ES / EN)
    const btnES = document.getElementById('btnLangES');
    const btnEN = document.getElementById('btnLangEN');
    if (btnES && btnEN) {
        if (lang === 'es') {
            btnES.classList.add('active');
            btnEN.classList.remove('active');
        } else {
            btnEN.classList.add('active');
            btnES.classList.remove('active');
        }
    }

    // 2. Traducir todos los elementos estáticos marcados con data-i18n
    const dict = uiTranslations[lang];
    if (dict) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.innerText = dict[key];
            }
        });
    }

    // 3. Re-renderizar todos los componentes dinámicos
    renderAllViews();
}

// Exponer en window y scope global
window.setLanguage = setLanguage;

function renderAllViews() {
    renderHomeTeamGrid();
    renderTeamMembersGrid();
    renderHomeBlogGrid();
    renderBlogPostsGrid('todos');
    renderInterviewsGrid();
    renderCiborgArticlesGrid();
    renderLibraryGrid();
    renderNewsletterPage(window.state.currentNewsletterPage);
    renderPastNewslettersGrid();
    renderServicesPublicGrid();
    renderCoursesPublicGrid('todos');
    renderCommunityWallGrid('todos');
    updateNavigationLabels();
}
window.renderAllViews = renderAllViews;

function switchTab(tabId, updateHash = true) {
    window.state.currentTab = tabId;
    if (updateHash) {
        try { history.replaceState(null, '', '#' + tabId); } catch(e) { window.location.hash = tabId; }
    }

    document.querySelectorAll('.nav-link').forEach(btn => {
        if (btn.dataset.tab === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Gestión de estado activo para el botón dropdown de Publicaciones
    const publicationTabs = ['blog', 'entrevistas', 'ciborg', 'newsletter'];
    const dropdownToggle = document.getElementById('dropdownPublicacionesToggle');
    if (dropdownToggle) {
        if (publicationTabs.includes(tabId)) {
            dropdownToggle.classList.add('active');
        } else {
            dropdownToggle.classList.remove('active');
        }
    }

    document.querySelectorAll('.tab-pane').forEach(pane => {
        if (pane.id === `tab-${tabId}`) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });

    // Theme Switcher for "La Mente del Cíborg" Cyberpunk / Chillwave theme
    if (tabId === 'ciborg') {
        document.body.classList.add('ciborg-theme-active');
    } else {
        document.body.classList.remove('ciborg-theme-active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.switchTab = switchTab;

function renderInterviewsGrid() {
    const container = document.getElementById('interviewsGrid');
    if (!container) return;
    const l = window.state.lang;

    container.innerHTML = interviews.map(item => `
        <div class="interview-card" onclick="openInterviewModal('${item.id}')">
            <div class="interview-profile-header">
                <img src="${item.img}" alt="${item.name}" class="interview-avatar-img" loading="lazy">
                <div class="interview-profile-overlay">
                    <h3 class="interviewee-name">${item.name}</h3>
                    <span class="interviewee-title">${item.role[l]}</span>
                </div>
            </div>
            <div class="interview-body">
                <p class="interview-bio-summary">${item.bio[l]}</p>
                <h4 class="interview-headline">${item.headline[l]}</h4>
                <div class="blog-card-footer mt-2">
                    <span class="text-cyan"><i class="fa-solid fa-microphone-lines"></i> ${l === 'es' ? 'Leer Entrevista Completa' : 'Read Full Interview'}</span>
                    <i class="fa-solid fa-arrow-right text-yellow"></i>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderInterviewsGrid = renderInterviewsGrid;

function openInterviewModal(interviewId) {
    const item = interviews.find(i => i.id === interviewId);
    if (!item) return;
    const l = window.state.lang;

    const modal = document.getElementById('interviewModal');
    const modalBody = document.getElementById('interviewModalBody');

    modalBody.innerHTML = `
        <div class="interview-profile-modal-header">
            <div class="interview-modal-photo-wrap">
                <img src="${item.img}" alt="${item.name}" class="interview-modal-photo-img">
            </div>
            <div class="team-modal-info">
                <span class="badge-tag yellow-tag" style="width:fit-content; margin-bottom:0.75rem;">${l === 'es' ? 'ENTREVISTA EN PROFUNDIDAD' : 'IN-DEPTH INTERVIEW'}</span>
                <h1 style="font-family:var(--font-heading); font-size:2.2rem; color:#ffffff; margin-bottom:0.4rem; line-height:1.2;">${item.name}</h1>
                <p style="font-size:1.05rem; color:var(--natgeo-yellow); font-weight:700; margin-bottom:0.6rem;">${item.role[l]}</p>
                <p style="font-size:0.95rem; color:#38bdf8; font-weight:600;"><i class="fa-solid fa-building-columns"></i> ${item.institution}</p>
            </div>
        </div>
        
        <div class="mb-4" style="background:#f8fafc; border-left:4px solid var(--natgeo-yellow); padding:1.25rem; border-radius:4px;">
            <h3 class="section-heading mb-1" style="font-size:1.2rem; color:#0f172a;"><i class="fa-solid fa-id-card text-yellow"></i> ${l === 'es' ? 'Reseña Biográfica & Contexto Territorial' : 'Biographical Review & Regional Context'}</h3>
            <p style="font-size:1.02rem; color:#334155; line-height:1.65; font-family:var(--font-editorial);">${item.bio[l]}</p>
        </div>

        <blockquote class="natgeo-quote" style="margin-bottom:2rem;">"${item.headline[l]}"</blockquote>

        <div class="interview-dialogue-box">
            ${item.qa.map(q => `
                <div class="qa-item mb-4" style="border-bottom:1px solid #e2e8f0; padding-bottom:1.5rem;">
                    <h4 style="font-family:var(--font-heading); font-size:1.15rem; color:#0f172a; margin-bottom:0.6rem;">
                        <i class="fa-solid fa-circle-question text-cyan"></i> ${q.q[l]}
                    </h4>
                    <div style="font-family:var(--font-editorial); font-size:1.05rem; line-height:1.75; color:#1e293b; padding-left:1.5rem; border-left:3px solid #cbd5e1;">
                        ${q.a[l]}
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="mt-4" style="padding-top:2rem; border-top:2px solid #e2e8f0;">
            <h3 class="comments-heading" style="color:#0f172a; margin-bottom:1rem;">
                <i class="fa-solid fa-comments text-cyan"></i> ${l === 'es' ? 'Preguntas & Comentarios sobre la Entrevista' : 'Questions & Comments on the Interview'}
            </h3>
            <div class="comment-box-component" id="interviewCommentBox_${item.id}"></div>
        </div>
    `;

    modal.classList.add('active');
    renderCommentBoxComponent('interviewCommentBox_' + item.id, 'interview-' + item.id);
}
window.openInterviewModal = openInterviewModal;

function closeInterviewModal() {
    document.getElementById('interviewModal').classList.remove('active');
}
window.closeInterviewModal = closeInterviewModal;

function renderCiborgArticlesGrid() {
    const container = document.getElementById('ciborgArticlesGrid');
    if (!container) return;
    const l = window.state.lang;

    container.innerHTML = ciborgArticles.map(art => `
        <div class="ciborg-card" onclick="openCiborgArticleModal('${art.id}')">
            <div class="ciborg-card-img">
                <img src="${art.img}" alt="${art.title[l]}" class="ciborg-card-image" loading="lazy">
                <span class="ciborg-tag"><i class="fa-solid fa-microchip"></i> ${art.tag}</span>
            </div>
            <div class="ciborg-card-body">
                <div class="blog-meta">
                    <span><i class="fa-regular fa-calendar"></i> ${art.date}</span> • 
                    <span><i class="fa-solid fa-clock"></i> ${art.readTime}</span>
                </div>
                <h3 class="ciborg-title">${art.title[l]}</h3>
                <p class="ciborg-excerpt">${art.excerpt[l]}</p>
                <div class="blog-card-footer mt-2">
                    <span class="text-cyan"><i class="fa-solid fa-brain-circuit"></i> ${l === 'es' ? 'Leer Artículo Cíborg' : 'Read Cyborg Article'}</span>
                    <i class="fa-solid fa-arrow-right text-green"></i>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderCiborgArticlesGrid = renderCiborgArticlesGrid;

function openCiborgArticleModal(artId) {
    const art = ciborgArticles.find(a => a.id === artId);
    if (!art) return;
    const l = window.state.lang;

    const modal = document.getElementById('articleModal');
    document.getElementById('articleModalBody').innerHTML = `
        <div class="article-modal-header mb-2">
            <span class="badge-tag green-tag"><i class="fa-solid fa-microchip"></i> ${l === 'es' ? 'LA MENTE DEL CÍBORG' : 'THE CYBORG MIND'}</span>
            <h1 class="page-header-title mt-1">${art.title[l]}</h1>
            <p class="text-muted mb-2">${art.author} • ${art.date}</p>
        </div>
        <div class="article-inline-figure" style="margin-top:1rem; margin-bottom:1.5rem;">
            <img src="${art.img}" alt="${art.title[l]}" style="width:100%; max-height:420px; object-fit:cover; border-radius:6px;">
        </div>
        <div class="newsletter-content-preview">${art.content[l]}</div>
        
        <div class="mt-4" style="padding-top:2rem; border-top:1px solid rgba(0,243,255,0.3);">
            <h3 class="comments-heading" style="color:#00f3ff; margin-bottom:1rem;">
                <i class="fa-solid fa-microchip text-cyan"></i> ${l === 'es' ? 'Debate Cíborg &amp; Inteligencia Artificial' : 'Cyborg & AI Debate'}
            </h3>
            <div class="comment-box-component" id="ciborgCommentBox_${art.id}"></div>
        </div>
    `;
    modal.classList.add('active');
    renderCommentBoxComponent('ciborgCommentBox_' + art.id, 'ciborg-' + art.id);
}
window.openCiborgArticleModal = openCiborgArticleModal;

function renderNewsletterPage(pageIndex) {
    if (pageIndex < 0) pageIndex = 0;
    if (pageIndex >= newsletterPages.length) pageIndex = newsletterPages.length - 1;

    window.state.currentNewsletterPage = pageIndex;
    const l = window.state.lang;
    const pageData = newsletterPages[pageIndex];

    const container = document.getElementById('newsletterPageContainer');
    if (container) container.innerHTML = pageData.content[l];

    const indicator = document.getElementById('newsletterPageIndicator');
    if (indicator) indicator.innerText = l === 'es' ? `Página ${pageData.pageNumber} de ${newsletterPages.length}` : `Page ${pageData.pageNumber} of ${newsletterPages.length}`;

    const prevBtn = document.getElementById('btnPrevNewsletterPage');
    if (prevBtn) prevBtn.disabled = (pageIndex === 0);

    const nextBtn = document.getElementById('btnNextNewsletterPage');
    if (nextBtn) nextBtn.disabled = (pageIndex === newsletterPages.length - 1);
}
window.renderNewsletterPage = renderNewsletterPage;

function prevNewsletterPage() {
    renderNewsletterPage(window.state.currentNewsletterPage - 1);
}
window.prevNewsletterPage = prevNewsletterPage;

function nextNewsletterPage() {
    renderNewsletterPage(window.state.currentNewsletterPage + 1);
}
window.nextNewsletterPage = nextNewsletterPage;

function downloadNewsletterPDF() {
    const link = document.createElement('a');
    link.href = 'assets/docs/newsletter_edicion_1_microplasticos.pdf';
    link.download = 'newsletter_edicion_1_microplasticos.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
window.downloadNewsletterPDF = downloadNewsletterPDF;

function renderPastNewslettersGrid() {
    const container = document.getElementById('pastNewslettersGrid');
    if (!container) return;
    const l = window.state.lang;

    const pastImages = [
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000'
    ];

    container.innerHTML = pastNewsletters.map((n, idx) => `
        <div class="natgeo-card">
            <div class="natgeo-card-img-wrap" style="height:160px;">
                <img src="${pastImages[idx % pastImages.length]}" alt="${n.title[l]}" loading="lazy">
                <div class="natgeo-card-overlay-badge" style="font-size:0.68rem; padding:0.25rem 0.6rem;">
                    ${n.edition[l]}
                </div>
            </div>
            <div class="natgeo-card-body" style="padding:1.25rem;">
                <h4 class="natgeo-card-title" style="font-size:1.15rem; margin-bottom:0.5rem;">${n.title[l]}</h4>
                <p class="natgeo-card-excerpt" style="font-size:0.88rem; margin-bottom:1rem;">${n.desc[l]}</p>
                <button class="btn-primary-natgeo" style="width:100%; justify-content:center; padding:0.6rem;" onclick="alert('${l === 'es' ? 'Abriendo archivo histórico' : 'Opening archive'} ${n.edition[l]}')">
                    <i class="fa-solid fa-file-pdf"></i> ${l === 'es' ? 'Ver Edición Archivo' : 'View Past Edition'}
                </button>
            </div>
        </div>
    `).join('');
}
window.renderPastNewslettersGrid = renderPastNewslettersGrid;

let currentLibraryCategory = 'todos';

function filterLibraryCategory(category, btn) {
    currentLibraryCategory = category;
    const container = document.getElementById('libraryFilterPills');
    if (container) {
        container.querySelectorAll('.toolbar-pill-btn').forEach(b => b.classList.remove('active'));
    }
    if (btn) {
        const buttonEl = (btn.nodeType === 1 && btn.classList.contains('toolbar-pill-btn'))
            ? btn
            : (btn.closest ? btn.closest('.toolbar-pill-btn') : null);
        if (buttonEl) {
            buttonEl.classList.add('active');
        }
    } else if (container) {
        const match = Array.from(container.querySelectorAll('.toolbar-pill-btn')).find(b => b.getAttribute('onclick')?.includes(`'${category}'`));
        if (match) match.classList.add('active');
    }
    filterLibrary();
}
window.filterLibraryCategory = filterLibraryCategory;

function filterLibrary() {
    const query = document.getElementById('librarySearchInput')?.value.toLowerCase().trim() || '';
    
    const filtered = resources.filter(res => {
        const matchesCategory = (currentLibraryCategory === 'todos') || (res.category === currentLibraryCategory);
        const matchesQuery = !query || 
            res.title.toLowerCase().includes(query) ||
            res.author.toLowerCase().includes(query) ||
            (res.institution && res.institution.toLowerCase().includes(query)) ||
            res.type.toLowerCase().includes(query) ||
            (res.desc.es && res.desc.es.toLowerCase().includes(query));
        return matchesCategory && matchesQuery;
    });

    renderLibraryGrid(filtered);
}
window.filterLibrary = filterLibrary;

function renderLibraryGrid(filteredList = resources) {
    const container = document.getElementById('libraryGrid');
    if (!container) return;
    const l = window.state.lang || 'es';

    if (filteredList.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; padding:3.5rem 1rem; text-align:center; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:12px;">
                <i class="fa-solid fa-folder-open" style="font-size:2.8rem; color:var(--natgeo-yellow); margin-bottom:1rem; display:block;"></i>
                <h3 style="color:#0f172a; margin-bottom:0.5rem;">No se encontraron recursos en esta categoría.</h3>
                <p style="color:#64748b; margin-bottom:1.5rem;">Intenta con otro término de búsqueda o selecciona otra categoría temática.</p>
                <button class="btn-primary-natgeo" onclick="filterLibraryCategory('todos', document.querySelector('#libraryFilterPills .toolbar-pill-btn'))">
                    <i class="fa-solid fa-layer-group"></i> Ver Todos los Recursos
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredList.map((res) => {
        const isVideo = res.category === 'documental';
        const isPaper = res.category === 'paper';
        const isTesis = res.category === 'tesis';
        const isLibro = res.category === 'libro';
        const isApunte = res.category === 'apunte';

        let badgeClass = 'tag-badge-libro';
        let badgeIcon = 'fa-book';
        if (isVideo) { badgeClass = 'tag-badge-video'; badgeIcon = 'fa-film'; }
        else if (isPaper) { badgeClass = 'tag-badge-paper'; badgeIcon = 'fa-newspaper'; }
        else if (isTesis) { badgeClass = 'tag-badge-tesis'; badgeIcon = 'fa-graduation-cap'; }
        else if (isApunte) { badgeClass = 'tag-badge-apunte'; badgeIcon = 'fa-file-lines'; }

        return `
            <div class="natgeo-card" style="display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                    ${isVideo ? `
                        <div class="video-thumb-container" onclick="openVideoDocumentalModal('${res.id}')">
                            <img src="${res.img}" alt="${res.title}" loading="lazy">
                            <div class="video-play-btn-circle"><i class="fa-solid fa-play" style="margin-left:3px;"></i></div>
                            <span class="video-duration-badge"><i class="fa-solid fa-clock"></i> ${res.duration || 'Video'}</span>
                        </div>
                    ` : `
                        <div class="natgeo-card-img-wrap" style="height:200px;">
                            <img src="${res.img}" alt="${res.title}" loading="lazy">
                            <div class="natgeo-card-overlay-badge" style="font-size:0.68rem; padding:0.25rem 0.6rem;">
                                ${res.year || res.type}
                            </div>
                        </div>
                    `}

                    <div class="natgeo-card-body" style="padding:1.35rem 1.4rem 0.75rem 1.4rem;">
                        <span class="natgeo-tag ${badgeClass}" style="display:inline-flex; align-items:center; gap:0.4rem; padding:0.25rem 0.6rem; border-radius:4px; font-weight:700; font-size:0.75rem; margin-bottom:0.75rem;">
                            <i class="fa-solid ${badgeIcon}"></i> ${res.type}
                        </span>

                        <h3 class="natgeo-card-title" style="font-size:1.15rem; line-height:1.4; margin-bottom:0.4rem;">${res.title}</h3>
                        
                        <p class="resource-author" style="font-size:0.85rem; color:#475569; font-weight:700; margin-bottom:0.4rem;">
                            <i class="fa-solid fa-user-pen text-cyan"></i> ${res.author}
                        </p>

                        ${res.institution ? `
                            <p style="font-size:0.8rem; color:#64748b; margin-bottom:0.4rem;">
                                <i class="fa-solid fa-building-columns text-yellow"></i> ${res.institution}
                            </p>
                        ` : ''}

                        ${res.doi ? `
                            <p style="font-size:0.76rem; color:#0284c7; font-family:monospace; margin-bottom:0.5rem;">
                                <i class="fa-solid fa-barcode"></i> DOI: ${res.doi}
                            </p>
                        ` : ''}

                        <p class="natgeo-card-excerpt" style="font-size:0.88rem; line-height:1.55; color:#334155; margin-top:0.35rem;">
                            ${res.desc[l] || res.desc.es}
                        </p>
                    </div>
                </div>

                <div style="padding:0.75rem 1.4rem 1.4rem 1.4rem;">
                    ${isVideo ? `
                        <button class="btn-primary-natgeo w-100" style="justify-content:center; padding:0.7rem;" onclick="openVideoDocumentalModal('${res.id}')">
                            <i class="fa-solid fa-play"></i> ${l === 'es' ? 'Ver Documental Completo' : 'Watch Full Documentary'}
                        </button>
                    ` : `
                        <a href="${res.link}" target="_blank" download rel="noopener" class="btn-primary-natgeo w-100" style="text-align:center; justify-content:center; padding:0.7rem; text-decoration:none;">
                            <i class="fa-solid fa-file-pdf"></i> ${
                                isPaper ? (l === 'es' ? 'Descargar Paper (PDF)' : 'Download Paper (PDF)') :
                                isTesis ? (l === 'es' ? 'Descargar Tesis (PDF)' : 'Download Thesis (PDF)') :
                                isApunte ? (l === 'es' ? 'Descargar Apuntes (PDF)' : 'Download Lecture Notes (PDF)') :
                                (l === 'es' ? 'Descargar Libro / Manual (PDF)' : 'Download Book (PDF)')
                            }
                        </a>
                    `}
                </div>
            </div>
        `;
    }).join('');
}
window.renderLibraryGrid = renderLibraryGrid;

function openVideoDocumentalModal(docId) {
    const item = resources.find(r => r.id === docId);
    if (!item) return;

    const modal = document.getElementById('videoDocumentalModal');
    if (!modal) return;

    document.getElementById('videoModalTitle').innerText = item.title;
    document.getElementById('videoModalDuration').innerText = `${item.duration || '30 min'} • ${item.year || '2026'}`;
    document.getElementById('videoModalSynopsis').innerText = item.desc[window.state.lang] || item.desc.es;
    
    document.getElementById('videoModalCredits').innerHTML = `
        <span><i class="fa-solid fa-clapperboard text-yellow"></i> <strong>Producción:</strong> ${item.author}</span>
        ${item.institution ? `<span><i class="fa-solid fa-landmark text-cyan"></i> <strong>Institución:</strong> ${item.institution}</span>` : ''}
        <span><i class="fa-solid fa-globe text-green"></i> <strong>Licencia:</strong> Acceso Libre CC-BY-NC</span>
    `;

    // Embed Video Iframe
    const frameContainer = document.getElementById('videoFrameContainer');
    if (frameContainer) {
        frameContainer.innerHTML = `
            <iframe 
                src="${item.videoUrl}?autoplay=1&rel=0" 
                title="${item.title}" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
    }

    modal.classList.add('active');
}
window.openVideoDocumentalModal = openVideoDocumentalModal;

function closeVideoDocumentalModal() {
    const modal = document.getElementById('videoDocumentalModal');
    if (modal) {
        modal.classList.remove('active');
        const frameContainer = document.getElementById('videoFrameContainer');
        if (frameContainer) frameContainer.innerHTML = ''; // Stop video playback
    }
}
window.closeVideoDocumentalModal = closeVideoDocumentalModal;


function renderTeamCard(member, l, isHome) {
    const mediaHtml = member.img
        ? `<img src="${member.img}" alt="${member.name}" class="team-avatar-img" loading="lazy">`
        : `<div class="team-initials-placeholder">${member.initials || member.name.slice(0, 2).toUpperCase()}</div>`;
    const footerLabel = isHome
        ? (member.linkedin ? (l === 'es' ? 'Perfil LinkedIn & Trabajos' : 'LinkedIn Profile & Works') : (l === 'es' ? 'Ver ficha propuesta' : 'View proposed profile'))
        : (l === 'es' ? 'Ver ficha & rol' : 'View profile & role');
    const footerIcon = member.linkedin ? 'fa-brands fa-linkedin' : 'fa-solid fa-circle-info';

    return `
        <div class="team-card" onclick="openTeamModal('${member.id}')">
            <div class="team-avatar-wrap">
                ${mediaHtml}
                <div class="team-avatar-overlay">
                    <h3 class="team-name">${member.name}</h3>
                    <span class="team-role">${member.role[l]}</span>
                </div>
            </div>
            <div class="team-card-body">
                <span class="team-location"><i class="fa-solid fa-location-dot"></i> ${member.location}</span>
                <p class="team-bio-short">${member.shortBio[l]}</p>
                <div class="blog-card-footer mt-1">
                    <span class="text-cyan"><i class="${footerIcon}"></i> ${footerLabel}</span>
                    <i class="fa-solid fa-arrow-right text-yellow"></i>
                </div>
            </div>
        </div>
    `;
}

function renderHomeTeamGrid() {
    const container = document.getElementById('homeTeamGrid');
    if (!container) return;
    const l = window.state.lang;
    container.innerHTML = teamMembers.map(member => renderTeamCard(member, l, true)).join('');
}
window.renderHomeTeamGrid = renderHomeTeamGrid;

function renderTeamMembersGrid() {
    const container = document.getElementById('teamMembersGrid');
    if (!container) return;
    const l = window.state.lang;
    container.innerHTML = teamMembers.map(member => renderTeamCard(member, l, false)).join('');
}
window.renderTeamMembersGrid = renderTeamMembersGrid;

function openTeamModal(memberId) {
    const member = teamMembers.find(m => m.id === memberId);
    if (!member) return;
    const l = window.state.lang;

    const modal = document.getElementById('teamModal');
    const modalBody = document.getElementById('teamModalBody');
    const photoHtml = member.img
        ? `<img src="${member.img}" alt="${member.name}" class="team-modal-photo-img">`
        : `<div class="team-initials-placeholder" style="min-height:160px;">${member.initials || member.name.slice(0, 2).toUpperCase()}</div>`;
    const worksHtml = (member.works && member.works.length > 0)
        ? `<div class="mt-4">
            <h3 class="section-heading mb-2" style="font-size:1.35rem; color:#0f172a;"><i class="fa-brands fa-linkedin text-cyan"></i> ${l === 'es' ? 'Perfil Verificado & Trabajos Relevantes' : 'Verified Profile & Relevant Works'}</h3>
            <div class="work-links-list">
                ${member.works.map(w => `
                    <a href="${w.link}" target="_blank" rel="noopener" class="work-link-item">
                        <div>
                            <strong>${w.title}</strong>
                            <span>${w.date}</span>
                        </div>
                        <i class="fa-solid fa-arrow-up-right-from-square text-cyan"></i>
                    </a>
                `).join('')}
            </div>
        </div>`
        : '';

    modalBody.innerHTML = `
        <div class="team-profile-modal-header">
            <div class="team-modal-photo-wrap">
                ${photoHtml}
            </div>
            <div class="team-modal-info">
                <span class="badge-tag yellow-tag" style="width:fit-content; margin-bottom:0.75rem;">${l === 'es' ? 'PROPUESTA EQUIPO' : 'PROPOSED TEAM'}</span>
                <h1 style="font-family:var(--font-heading); font-size:2.2rem; color:#ffffff; margin-bottom:0.4rem; line-height:1.2;">${member.name}</h1>
                <p style="font-size:1.05rem; color:var(--natgeo-yellow); font-weight:700; margin-bottom:0.6rem;">${member.role[l]}</p>
                <p style="font-size:0.95rem; color:#38bdf8; font-weight:600;"><i class="fa-solid fa-location-dot"></i> ${member.location}</p>
            </div>
        </div>

        <div class="newsletter-content-preview" style="font-family:var(--font-editorial); font-size:1.05rem; line-height:1.75; color:#334155;">
            ${member.fullBio[l]}
        </div>

        ${worksHtml}
    `;

    modal.classList.add('active');
}
window.openTeamModal = openTeamModal;

function closeTeamModal() {
    document.getElementById('teamModal').classList.remove('active');
}
window.closeTeamModal = closeTeamModal;


function renderHomeBlogGrid() {
    const container = document.getElementById('homeBlogGrid');
    if (!container) return;
    const l = window.state.lang;

    if (blogPosts.length === 0) return;

    // Primer artículo: Tarjeta Gran Destacada (Columna Izquierda 1.8fr)
    const featured = blogPosts[0];
    const secondaryPosts = blogPosts.slice(1, 3);

    const featuredHtml = `
        <div class="natgeo-card natgeo-card-large" onclick="openArticleModal('${featured.id}')">
            <div class="natgeo-card-img-wrap">
                <img src="${featured.img}" alt="${featured.title[l]}" loading="lazy">
                <div class="natgeo-card-overlay-badge">
                    <span class="yellow-box" style="width:8px; height:12px;"></span> ${featured.categoryName[l]}
                </div>
            </div>
            <div class="natgeo-card-body">
                <span class="natgeo-tag"><i class="fa-solid fa-compass text-yellow"></i> ${(featured.editorialNatureLabel && featured.editorialNatureLabel[l]) || (l === 'es' ? 'HISTORIA DE PORTADA' : 'COVER STORY')}</span>
                <h3 class="natgeo-card-title">${featured.title[l]}</h3>
                <p class="natgeo-card-excerpt">${featured.excerpt[l]}</p>
                <div class="natgeo-author-strip">
                    <div class="natgeo-author-info">
                        <img src="${featured.authorAvatar || 'assets/daniel.jpg'}" alt="${featured.author}" class="natgeo-author-avatar">
                        <span class="natgeo-author-name">${featured.author}</span>
                    </div>
                    <span class="natgeo-read-time"><i class="fa-solid fa-clock"></i> ${featured.readTime}</span>
                </div>
            </div>
        </div>
    `;

    // Artículos Secundarios Stacked (Columna Derecha 1fr)
    const secondaryHtml = `
        <div class="natgeo-featured-stack">
            ${secondaryPosts.map(post => `
                <div class="natgeo-card" onclick="openArticleModal('${post.id}')">
                    <div class="natgeo-card-img-wrap" style="height: 180px;">
                        <img src="${post.img}" alt="${post.title[l]}" loading="lazy">
                        <div class="natgeo-card-overlay-badge" style="font-size:0.68rem; padding:0.25rem 0.6rem;">
                            ${post.categoryName[l]}
                        </div>
                    </div>
                    <div class="natgeo-card-body" style="padding: 1.25rem;">
                        <h4 class="natgeo-card-title" style="font-size: 1.15rem; margin-bottom: 0.5rem;">${post.title[l]}</h4>
                        <div class="natgeo-author-strip" style="padding-top: 0.6rem;">
                            <span class="natgeo-author-name" style="font-size: 0.78rem;">${post.author}</span>
                            <span class="natgeo-read-time" style="font-size: 0.72rem;">${post.readTime}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    container.innerHTML = featuredHtml + secondaryHtml;
}
window.renderHomeBlogGrid = renderHomeBlogGrid;

function renderBlogPostsGrid(category) {
    const container = document.getElementById('blogPostsGrid');
    if (!container) return;
    const l = window.state.lang;

    const filtered = category === 'todos' ? blogPosts : blogPosts.filter(p => p.category === category);
    container.innerHTML = filtered.map(post => `
        <div class="natgeo-card" onclick="openArticleModal('${post.id}')">
            <div class="natgeo-card-img-wrap">
                <img src="${post.img}" alt="${post.title[l]}" loading="lazy">
                <div class="natgeo-card-overlay-badge">
                    ${post.categoryName[l]}
                </div>
            </div>
            <div class="natgeo-card-body">
                <span class="natgeo-tag">${(post.editorialNatureLabel && post.editorialNatureLabel[l]) || post.categoryName[l]}</span>
                <h3 class="natgeo-card-title">${post.title[l]}</h3>
                <p class="natgeo-card-excerpt">${post.excerpt[l]}</p>
                <div class="natgeo-author-strip">
                    <div class="natgeo-author-info">
                        <img src="${post.authorAvatar || 'assets/daniel.jpg'}" alt="${post.author}" class="natgeo-author-avatar">
                        <span class="natgeo-author-name">${post.author}</span>
                    </div>
                    <span class="natgeo-read-time"><i class="fa-solid fa-clock"></i> ${post.readTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderBlogPostsGrid = renderBlogPostsGrid;

function openArticleModal(postId, updateHash = true) {
    const post = blogPosts.find(p => p.id === postId || p.slug === postId);
    if (!post) return;
    const l = window.state.lang;
    if (updateHash) {
        const slug = post.slug || post.id;
        try { history.replaceState(null, '', '#articulo/' + slug); } catch(e) { window.location.hash = 'articulo/' + slug; }
    }

    const modal = document.getElementById('articleModal');
    const modalBody = document.getElementById('articleModalBody');

    // Reproductor de Audio / Podcast si existe
    const audioHtml = post.audioUrl ? `
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid var(--natgeo-yellow); border-radius:8px; padding:1.2rem; margin-bottom:1.5rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
            <div style="display:flex; align-items:center; gap:0.85rem;">
                <div style="width:44px; height:44px; border-radius:50%; background:var(--natgeo-yellow); color:#111; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
                    <i class="fa-solid fa-podcast"></i>
                </div>
                <div>
                    <strong style="display:block; color:#0f172a; font-size:1rem;">Episodio de Audio / Podcast</strong>
                    <span style="font-size:0.82rem; color:#64748b;">Escucha la versión narrada o entrevista complementaria</span>
                </div>
            </div>
            <a href="${post.audioUrl}" target="_blank" rel="noopener" class="btn-primary-natgeo" style="padding:0.5rem 1rem; font-size:0.85rem;">
                <i class="fa-solid fa-play"></i> Escuchar Audio
            </a>
        </div>
    ` : '';

    // Cita destacada si existe
    const quoteHtml = post.quote ? `
        <blockquote class="natgeo-quote" style="margin:2rem 0; font-size:1.2rem; line-height:1.7;">
            "${post.quote}"
        </blockquote>
    ` : '';

    // Galería complementaria de fotos si existe
    const galleryHtml = (post.gallery && post.gallery.length > 0) ? `
        <div style="margin:2.5rem 0; padding-top:1.5rem; border-top:1px solid #e2e8f0;">
            <h3 style="font-family:var(--font-heading); font-size:1.3rem; color:#0f172a; margin-bottom:1rem;">
                <i class="fa-solid fa-camera-retro text-yellow"></i> Galería de Campo Territorial
            </h3>
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:1rem;">
                ${post.gallery.map(img => `
                    <div style="border-radius:6px; overflow:hidden; border:1px solid #e2e8f0; background:#f8fafc; cursor:pointer;" onclick="openPhotoLightbox('${img.url}', '${img.caption || 'Foto territorial'}', 'Patagonia & Territorios', '${post.author}')">
                        <img src="${img.url}" alt="${img.caption || 'Foto'}" style="width:100%; height:140px; object-fit:cover; display:block;">
                        <div style="padding:0.5rem 0.75rem; font-size:0.8rem; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                            ${img.caption || 'Registro de campo'}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    // Mini CTA de participación al pie del artículo
    const ctaArticleHtml = `
        <div style="background:linear-gradient(135deg, #090d16, #1e293b); border-radius:8px; border:1px solid var(--natgeo-yellow); padding:1.75rem; margin:2.5rem 0; color:#fff; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1.25rem;">
            <div>
                <span class="badge-tag yellow-tag" style="margin-bottom:0.5rem; display:inline-block;">INVESTIGACIÓN POPULAR</span>
                <h4 style="font-family:var(--font-heading); font-size:1.2rem; color:#fff; margin-bottom:0.3rem;">¿Tienes observaciones o datos de este territorio?</h4>
                <p style="font-size:0.9rem; color:#cbd5e1; margin:0;">Publica tu tesis o comparte tu registro en nuestra Comunidad Virtual.</p>
            </div>
            <button class="btn-primary-natgeo" onclick="switchTab('comunidad'); closeArticleModal();">
                <i class="fa-solid fa-plus"></i> Publicar en Comunidad
            </button>
        </div>
    `;

    // Caja Universal de Comentarios
    const commentsBoxHtml = `
        <div style="margin-top:2.5rem; padding-top:2rem; border-top:2px solid #e2e8f0;">
            <h3 class="comments-heading" style="color:#0f172a; margin-bottom:1.25rem;">
                <i class="fa-solid fa-comments text-cyan"></i> Debate & Comentarios del Artículo
            </h3>
            <div class="comment-box-component" id="articleCommentBox_${post.id}"></div>
        </div>
    `;

    modalBody.innerHTML = `
        <div style="margin-bottom:1.5rem;">
            <span class="badge-tag ${(post.tagClass || 'yellow-tag')}" style="margin-right:0.5rem; display:inline-block;">${(post.editorialNatureLabel && post.editorialNatureLabel[l]) || (post.categoryName && post.categoryName[l]) || post.category}</span>
            <span class="badge-tag" style="background:rgba(15,23,42,0.06); color:#475569; border:1px solid #cbd5e1; display:inline-block;">${(post.categoryName && post.categoryName[l])}</span>
            <h1 class="page-header-title mt-1" style="font-size:2.2rem; line-height:1.25; margin-bottom:0.6rem;">${post.title[l]}</h1>
            <div style="display:flex; align-items:center; gap:1rem; color:#64748b; font-size:0.9rem;">
                <span><i class="fa-solid fa-feather text-yellow"></i> <strong>${post.author}</strong></span>
                <span>•</span>
                <span><i class="fa-regular fa-calendar"></i> ${post.date}</span>
                <span>•</span>
                <span><i class="fa-solid fa-clock"></i> ${post.readTime}</span>
            </div>
        </div>

        ${audioHtml}

        <div style="position:relative; margin-bottom:1.75rem; border-radius:8px; overflow:hidden;">
            <img src="${post.img}" style="width:100%; max-height:460px; object-fit:cover; display:block;">
        </div>

        ${quoteHtml}

        <div style="font-size:1.08rem; line-height:1.8; color:#1e293b; font-family:var(--font-editorial);">
            ${post.content[l]}
        </div>

        ${galleryHtml}
        ${ctaArticleHtml}
        ${commentsBoxHtml}
    `;

    modal.classList.add('active');
    renderCommentBoxComponent('articleCommentBox_' + post.id, 'article-' + post.id);
}

function toggleFullInterview(postId) {
    const drawer = document.getElementById('qaDrawer_' + postId);
    const btn = document.getElementById('btnToggleQa_' + postId);
    if (!drawer || !btn) return;

    if (drawer.style.display === 'none' || drawer.style.display === '') {
        drawer.style.display = 'block';
        btn.classList.add('active');
        const span = btn.querySelector('span');
        if (span) {
            span.innerHTML = `<i class="fa-solid fa-book-open-reader text-yellow"></i> ${window.state.lang === 'es' ? 'Ocultar Transcripción Completa' : 'Hide Full Transcript'}`;
        }
    } else {
        drawer.style.display = 'none';
        btn.classList.remove('active');
        const span = btn.querySelector('span');
        if (span) {
            span.innerHTML = `<i class="fa-solid fa-book-open text-yellow"></i> ${window.state.lang === 'es' ? 'Leer Entrevista Completa en Profundidad (Transcripción Q&A)' : 'Read Full In-Depth Interview (Transcribed Q&A)'}`;
        }
    }
}
window.toggleFullInterview = toggleFullInterview;

window.openArticleModal = openArticleModal;
window.closeArticleModal = function() {
    const modal = document.getElementById('articleModal');
    if (modal) modal.classList.remove('active');
    try {
        history.replaceState(null, '', '#' + (window.state.currentTab || 'blog'));
    } catch(e) {
        window.location.hash = window.state.currentTab || 'blog';
    }
};

function renderNewsletterCommentBox() { renderCommentBoxComponent('newsletterCommentBox', 'newsletter-1'); }
window.renderNewsletterCommentBox = renderNewsletterCommentBox;

// --- SISTEMA UNIVERSAL DE COMENTARIOS (CON LIKES Y PERSISTENCIA) ---
function renderCommentBoxComponent(containerId, contentId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!window.state.comments) window.state.comments = {};
    const commentsList = window.state.comments[contentId] || [];
    const l = window.state.lang;

    container.innerHTML = `
        <div class="comment-input-area" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:1.25rem; margin-bottom:1.5rem;">
            <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.75rem;">
                <img src="${window.state.currentUser.avatar || 'assets/daniel.jpg'}" style="width:36px; height:36px; border-radius:50%; object-fit:cover;">
                <div>
                    <strong style="color:#0f172a; font-size:0.92rem; display:block;">${window.state.currentUser.name}</strong>
                    <span style="font-size:0.75rem; color:#64748b;">${l === 'es' ? 'Comentar como lector territorial' : 'Comment as verified contributor'}</span>
                </div>
            </div>
            <textarea id="inputComment_${contentId}" class="comment-textarea" placeholder="${l === 'es' ? 'Escribe tu aporte o comentario para la comunidad...' : 'Write your contribution or comment for the community...'}" style="width:100%; min-height:80px; padding:0.75rem; border:1px solid #cbd5e1; border-radius:6px; font-family:var(--font-ui); font-size:0.92rem; margin-bottom:0.75rem; outline:none;"></textarea>
            <div style="display:flex; justify-content:flex-end;">
                <button class="btn-primary-natgeo" onclick="submitComment('${contentId}', '${containerId}')" style="padding:0.6rem 1.4rem; font-size:0.88rem;">
                    <i class="fa-solid fa-paper-plane"></i> ${l === 'es' ? 'Publicar Comentario' : 'Post Comment'}
                </button>
            </div>
        </div>

        <div class="comments-list">
            ${commentsList.length === 0 ? `
                <p style="color:#94a3b8; font-size:0.9rem; font-style:italic; padding:0.5rem 0;">
                    ${l === 'es' ? 'Sé el primero en iniciar la conversación sobre este tema.' : 'Be the first to start the conversation on this topic.'}
                </p>
            ` : commentsList.map(c => `
                <div class="comment-item" style="background:#ffffff; border:1px solid #e2e8f0; border-radius:8px; padding:1rem 1.25rem; margin-bottom:0.85rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <div style="display:flex; align-items:center; gap:0.65rem;">
                            <img src="${c.avatar || 'assets/daniel.jpg'}" style="width:30px; height:30px; border-radius:50%; object-fit:cover;">
                            <strong style="color:#0f172a; font-size:0.9rem;">${c.author}</strong>
                            <span class="comment-date" style="font-size:0.78rem; color:#94a3b8;">• ${c.date}</span>
                        </div>
                        <button class="btn-comment-like ${c.liked ? 'liked' : ''}" onclick="likeComment('${contentId}', '${c.id}', '${containerId}')" title="Me gusta">
                            <i class="fa-${c.liked ? 'solid' : 'regular'} fa-heart"></i> <span>${c.likes || 0}</span>
                        </button>
                    </div>
                    <p style="color:#334155; font-size:0.95rem; line-height:1.6; margin:0;">${c.text}</p>
                </div>
            `).join('')}
        </div>
    `;
}
window.renderCommentBoxComponent = renderCommentBoxComponent;

function submitComment(contentId, containerId) {
    const textarea = document.getElementById(`inputComment_${contentId}`);
    if (!textarea || !textarea.value.trim()) return;
    if (!window.state.comments[contentId]) window.state.comments[contentId] = [];

    const newComment = {
        id: 'c_' + Date.now(),
        author: window.state.currentUser.name || 'Lector Comunitario',
        avatar: window.state.currentUser.avatar || 'assets/daniel.jpg',
        date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        text: textarea.value.trim(),
        likes: 0,
        liked: false
    };

    window.state.comments[contentId].unshift(newComment);
    localStorage.setItem('cit_comments', JSON.stringify(window.state.comments));
    textarea.value = '';

    if (containerId) {
        renderCommentBoxComponent(containerId, contentId);
    } else {
        renderNewsletterCommentBox();
    }
}
window.submitComment = submitComment;

function likeComment(contentId, commentId, containerId) {
    if (!window.state.comments[contentId]) return;
    const c = window.state.comments[contentId].find(item => item.id === commentId);
    if (!c) return;
    c.liked = !c.liked;
    c.likes = (c.likes || 0) + (c.liked ? 1 : -1);
    localStorage.setItem('cit_comments', JSON.stringify(window.state.comments));
    if (containerId) {
        renderCommentBoxComponent(containerId, contentId);
    }
}
window.likeComment = likeComment;

// --- RENDER DE SERVICIOS EN BANNERS MODO GRILLA 3X2 & PLANES ---
function renderServicesPublicGrid() {
    const container = document.getElementById('servicesPublicGrid');
    if (!container) return;
    const services = window.adminSanctuary ? window.adminSanctuary.getStoredServices() : [];

    const iconsMap = {
        'serv-1': 'fa-bullhorn',
        'serv-2': 'fa-chalkboard-user',
        'serv-3': 'fa-pen-nib',
        'serv-4': 'fa-laptop-code',
        'serv-5': 'fa-video',
        'serv-6': 'fa-hands-holding-circle'
    };

    container.innerHTML = services.map((s, idx) => {
        const iconClass = iconsMap[s.id] || (idx % 2 === 0 ? 'fa-chart-pie' : 'fa-lightbulb');
        return `
            <div class="service-banner-card">
                <span class="service-banner-tag">${s.tag}</span>
                <div class="service-banner-icon">
                    <i class="fa-solid ${iconClass}"></i>
                </div>
                <h3 class="service-banner-title">${s.title}</h3>
                <p class="service-banner-desc">${s.desc}</p>
                <ul class="service-banner-features">
                    ${s.features.map(f => `<li><i class="fa-solid fa-check"></i> <span>${f}</span></li>`).join('')}
                </ul>
                <div class="service-banner-footer">
                    <span class="service-banner-price">${s.price}</span>
                    <button type="button" class="btn-service-quote" onclick="selectServiceToQuote('${s.title.replace(/'/g, "\\'")}')">
                        <i class="fa-solid fa-paper-plane"></i> Cotizar
                    </button>
                </div>
            </div>
        `;
    }).join('');
}
window.renderServicesPublicGrid = renderServicesPublicGrid;

function selectPricingPlan(planName) {
    const select = document.getElementById('serviceReqType');
    if (select) {
        select.value = planName;
    }
    const formBox = document.getElementById('serviceRequestFormBox');
    if (formBox) {
        formBox.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            const nameInput = document.getElementById('serviceReqName');
            if (nameInput) nameInput.focus();
        }, 400);
    }
}
window.selectPricingPlan = selectPricingPlan;

function selectServiceToQuote(serviceTitle) {
    const select = document.getElementById('serviceReqType');
    if (select) {
        select.value = serviceTitle;
    }
    const formBox = document.getElementById('serviceRequestFormBox');
    if (formBox) {
        formBox.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            const nameInput = document.getElementById('serviceReqName');
            if (nameInput) nameInput.focus();
        }, 400);
    }
}
window.selectServiceToQuote = selectServiceToQuote;

function toggleMembershipBilling(cycle) {
    const btnM = document.getElementById('btnMemMonthly');
    const btnY = document.getElementById('btnMemYearly');
    const solidarioPrice = document.getElementById('priceMemSolidario');
    const instPrice = document.getElementById('priceMemInst');

    if (cycle === 'yearly') {
        if (btnY) btnY.classList.add('active');
        if (btnM) btnM.classList.remove('active');
        if (solidarioPrice) solidarioPrice.innerHTML = `$45.000 CLP <span style="font-size:0.85rem; color:#64748b; font-weight:normal;">/ año (Ahorra 2 meses)</span>`;
        if (instPrice) instPrice.innerHTML = `$190.000 CLP <span style="font-size:0.85rem; color:#64748b; font-weight:normal;">/ año (Ahorra 2 meses)</span>`;
    } else {
        if (btnM) btnM.classList.add('active');
        if (btnY) btnY.classList.remove('active');
        if (solidarioPrice) solidarioPrice.innerHTML = `$4.500 CLP <span style="font-size:0.85rem; color:#64748b; font-weight:normal;">/ mes</span>`;
        if (instPrice) instPrice.innerHTML = `$190.000 CLP <span style="font-size:0.85rem; color:#64748b; font-weight:normal;">/ mes</span>`;
    }
}
window.toggleMembershipBilling = toggleMembershipBilling;

function joinMembership(tierName) {
    const email = prompt(`¡Gracias por apoyar a Territorios i Desarrollo!\nPor favor ingresa tu correo electrónico para sumarte a la membresía "${tierName}":`);
    if (email && email.includes('@')) {
        let subs = JSON.parse(localStorage.getItem('cit_subscribers')) || [];
        subs.push({ email, tier: tierName, date: new Date().toISOString() });
        localStorage.setItem('cit_subscribers', JSON.stringify(subs));
        alert(`¡Bienvenido a la red de Territorios i Desarrollo!\nHemos registrado tu aporte para "${tierName}". Recibirás un correo de confirmación con las credenciales de acceso a la red.`);
    }
}
window.joinMembership = joinMembership;

function handleServiceRequest(e) {
    if (e) e.preventDefault();
    const name = document.getElementById('serviceReqName').value;
    const email = document.getElementById('serviceReqEmail').value;
    const type = document.getElementById('serviceReqType').value;
    alert(`¡Gracias ${name}!\nHemos recibido tu solicitud para "${type}".\nEl equipo editorial y técnico de Territorios i Desarrollo se comunicará a ${email} en menos de 24 horas con una propuesta personalizada.`);
    e.target.reset();
}
window.handleServiceRequest = handleServiceRequest;

// --- RENDER DE CURSOS, ESPECIALIZACIONES & WEBINARS ---
let currentCourseFilter = 'todos';

function filterCoursesDisplay(filter, btn) {
    currentCourseFilter = filter;
    const container = document.getElementById('courseFilterGroup');
    if (container) {
        container.querySelectorAll('.toolbar-pill-btn').forEach(b => b.classList.remove('active'));
    }
    if (btn) {
        const buttonEl = (btn.nodeType === 1 && btn.classList.contains('toolbar-pill-btn'))
            ? btn
            : (btn.closest ? btn.closest('.toolbar-pill-btn') : null);
        if (buttonEl) buttonEl.classList.add('active');
    }
    renderCoursesPublicGrid(filter);
}
window.filterCoursesDisplay = filterCoursesDisplay;

function renderCoursesPublicGrid(filter = 'todos') {
    const container = document.getElementById('coursesPublicGrid');
    if (!container) return;
    const courses = window.adminSanctuary ? window.adminSanctuary.getStoredCourses() : [];

    const filtered = filter === 'todos' ? courses : courses.filter(c => c.type === filter);

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; padding:3rem 1rem; text-align:center; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:8px;">
                <i class="fa-solid fa-graduation-cap" style="font-size:2.5rem; color:var(--natgeo-yellow); margin-bottom:1rem; display:block;"></i>
                <h3 style="color:#0f172a; margin-bottom:0.5rem;">No se encontraron programas en esta categoría.</h3>
                <p style="color:#64748b;">Selecciona "Todos los Programas" para ver todo el catálogo formativo.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(c => {
        const isWebinar = c.type === 'webinar';
        const isGratis = c.type === 'gratis';
        const pillText = isWebinar ? 'Webinar Abierto en Vivo' : (isGratis ? 'Acceso 100% Libre' : (c.price || 'Especialización'));
        const pillClass = isWebinar ? 'webinar' : (isGratis ? 'gratis' : 'pagado');
        const ctaText = isWebinar ? 'Inscribirme al Streaming' : (isGratis ? 'Ingresar al Curso' : 'Inscribirme al Programa');
        const ctaIcon = isWebinar ? 'fa-video' : (isGratis ? 'fa-arrow-right-to-bracket' : 'fa-certificate');

        return `
            <div class="course-card-editorial">
                <div class="course-card-thumb">
                    <img src="${c.img}" alt="${c.title}" loading="lazy">
                    <span class="course-type-pill ${pillClass}">
                        ${pillText}
                    </span>
                </div>
                <div class="course-card-body">
                    <div class="course-meta-strip">
                        <span><i class="fa-solid fa-clock text-yellow"></i> ${c.duration}</span>
                        <span><i class="fa-solid fa-user-graduate text-cyan"></i> ${c.instructor}</span>
                    </div>
                    <h3 class="course-card-title">${c.title}</h3>
                    <p class="course-card-desc">${c.desc}</p>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:1rem; border-top:1px solid #f1f5f9;">
                        <span style="font-size:0.8rem; color:#64748b; font-weight:600;"><i class="fa-solid fa-layer-group"></i> ${c.level}</span>
                        <button class="btn-primary-natgeo" style="padding:0.5rem 1.2rem; font-size:0.85rem;" onclick="enrollCourse('${c.title.replace(/'/g, "\\'")}', '${c.type}')">
                            <i class="fa-solid ${ctaIcon}"></i> ${ctaText}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}
window.renderCoursesPublicGrid = renderCoursesPublicGrid;

function enrollCourse(title, type) {
    if (type === 'gratis') {
        alert(`¡Bienvenido al curso "${title}"!\nAcceso inmediato concedido. Las clases grabadas y los materiales de lectura se encuentran abiertos sin restricciones.`);
    } else if (type === 'webinar') {
        const email = prompt(`Inscripción a Streaming en Vivo:\n"${title}"\n\nIngresa tu correo para enviarte el enlace de acceso a la sala:`);
        if (email && email.includes('@')) {
            alert(`¡Listo! Te hemos reservado un cupo para el webinar.\nTe enviaremos el recordatorio a ${email} con 1 hora de anticipación.`);
        }
    } else {
        alert(`Has seleccionado la especialización "${title}".\nTe contactaremos para enviarte el programa detallado de contenidos, opciones de arancel solidario y postulación a becas territoriales.`);
    }
}
window.enrollCourse = enrollCourse;

// --- RENDER DE COMUNIDAD VIRTUAL Y FORO TERRITORIAL ---
let currentCommunityFilter = 'todos';

function filterCommunityDisplay(category, btn) {
    currentCommunityFilter = category;
    const container = document.getElementById('communityFilterGroup');
    if (container) {
        container.querySelectorAll('.toolbar-pill-btn').forEach(b => b.classList.remove('active'));
    }
    if (btn) {
        const buttonEl = (btn.nodeType === 1 && btn.classList.contains('toolbar-pill-btn'))
            ? btn
            : (btn.closest ? btn.closest('.toolbar-pill-btn') : null);
        if (buttonEl) buttonEl.classList.add('active');
    }
    renderCommunityWallGrid(category);
}
window.filterCommunityDisplay = filterCommunityDisplay;

function renderCommunityWallGrid(category = 'todos') {
    const container = document.getElementById('communityWallGrid');
    if (!container) return;
    const posts = window.adminSanctuary ? window.adminSanctuary.getStoredCommunityPosts() : [];

    // En el muro público SOLO se muestran los posts con status === 'aprobado'
    const approvedPosts = posts.filter(p => p.status === 'aprobado');
    const filtered = category === 'todos' ? approvedPosts : approvedPosts.filter(p => p.category === category);

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; padding:3rem 1rem; text-align:center; background:#f8fafc; border:1px dashed #cbd5e1; border-radius:8px;">
                <i class="fa-solid fa-folder-open" style="font-size:2.5rem; color:var(--natgeo-yellow); margin-bottom:1rem; display:block;"></i>
                <h3 style="color:#0f172a; margin-bottom:0.5rem;">No hay investigaciones aprobadas en esta categoría todavía.</h3>
                <p style="color:#64748b; margin-bottom:1.25rem;">¡Sé el primero en compartir tu tesis o proyecto territorial!</p>
                <button class="btn-primary-natgeo" onclick="openCommunitySubmissionModal()">
                    <i class="fa-solid fa-plus"></i> Publicar Aporte Ahora
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="community-card">
            <div class="community-card-img-wrap">
                <img src="${item.img || 'assets/patagonia.jpg'}" alt="${item.title}" class="community-card-img" loading="lazy">
                <span class="community-card-badge">${item.category}</span>
            </div>
            <div class="community-card-body">
                <div class="community-card-meta">
                    <span><i class="fa-solid fa-user-circle text-yellow"></i> <strong>${item.author}</strong></span>
                    <span>•</span>
                    <span>${item.date}</span>
                </div>
                <h3 class="community-card-title">${item.title}</h3>
                <p class="community-card-summary">${item.summary}</p>

                <div class="community-card-footer">
                    ${item.docLink ? `
                        <a href="${item.docLink}" target="_blank" rel="noopener" class="btn-thesis-link">
                            <i class="fa-solid fa-file-pdf"></i> Ver Tesis / Archivo <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.72rem;"></i>
                        </a>
                    ` : '<span style="font-size:0.8rem; color:#94a3b8;">Investigación Territorial</span>'}

                    <button class="btn-comment-like" onclick="likeCommunityItem('${item.id}', this)">
                        <i class="fa-regular fa-heart"></i> <span>${item.likes || 0}</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderCommunityWallGrid = renderCommunityWallGrid;

function likeCommunityItem(postId, btn) {
    if (!window.adminSanctuary) return;
    const posts = window.adminSanctuary.getStoredCommunityPosts();
    const item = posts.find(p => p.id === postId);
    if (!item) return;
    item.likes = (item.likes || 0) + 1;
    window.adminSanctuary.saveCommunityPosts(posts);
    if (btn) {
        const span = btn.querySelector('span');
        if (span) span.innerText = item.likes;
        btn.classList.add('liked');
        const icon = btn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-heart';
    }
}
window.likeCommunityItem = likeCommunityItem;

// --- MODAL DE APORTE CIUDADANO (TESIS, LINKS Y MÁX 1 FOTO) ---
function openCommunitySubmissionModal() {
    document.getElementById('communitySubmissionModal').classList.add('active');
}
window.openCommunitySubmissionModal = openCommunitySubmissionModal;

function closeCommunitySubmissionModal() {
    document.getElementById('communitySubmissionModal').classList.remove('active');
}
window.closeCommunitySubmissionModal = closeCommunitySubmissionModal;

function previewCommunityPhoto(url) {
    const box = document.getElementById('commSubPhotoPreviewBox');
    const img = document.getElementById('commSubPhotoPreviewImg');
    if (box && img) {
        if (url) {
            img.src = url;
            box.style.display = 'block';
        } else {
            box.style.display = 'none';
        }
    }
}
window.previewCommunityPhoto = previewCommunityPhoto;

function clearCommunityPhotoPreview() {
    document.getElementById('commSubPhotoUrl').value = '';
    const fileInput = document.getElementById('commSubFileInput');
    if (fileInput) fileInput.value = '';
    previewCommunityPhoto('');
}
window.clearCommunityPhotoPreview = clearCommunityPhotoPreview;

function handleCommunityPhotoUpload(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64 = e.target.result;
        document.getElementById('commSubPhotoUrl').value = base64;
        previewCommunityPhoto(base64);
    };
    reader.readAsDataURL(file);
}
window.handleCommunityPhotoUpload = handleCommunityPhotoUpload;

function handleCommunitySubmission(e) {
    if (e) e.preventDefault();
    const author = document.getElementById('commSubAuthor').value.trim();
    const email = document.getElementById('commSubEmail').value.trim();
    const title = document.getElementById('commSubTitle').value.trim();
    const category = document.getElementById('commSubCategory').value;
    const docLink = document.getElementById('commSubLink').value.trim();
    const summary = document.getElementById('commSubSummary').value.trim();
    const photoUrl = document.getElementById('commSubPhotoUrl').value.trim() || 'assets/patagonia.jpg';

    if (!author || !title || !summary) {
        alert('Por favor completa todos los campos requeridos.');
        return;
    }

    const newPost = {
        id: 'com-' + Date.now(),
        title: title,
        author: author,
        institution: 'Comunidad Territorial',
        email: email,
        category: category,
        date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'pendiente', // Entra a revisión del administrador
        summary: summary,
        docLink: docLink,
        img: photoUrl,
        likes: 0
    };

    if (window.adminSanctuary) {
        const posts = window.adminSanctuary.getStoredCommunityPosts();
        posts.unshift(newPost);
        window.adminSanctuary.saveCommunityPosts(posts);
    }

    closeCommunitySubmissionModal();
    clearCommunityPhotoPreview();
    e.target.reset();

    alert('¡Gracias por tu aporte territorial!\nTu investigación ha sido recibida y se encuentra en estado PENDIENTE DE REVISIÓN.\nSerá publicada en el muro una vez aprobada por el equipo editorial en el Panel de Administrador.');
}
window.handleCommunitySubmission = handleCommunitySubmission;

// --- ACTUALIZADOR DINÁMICO DE ETIQUETAS DE NAVEGACIÓN ---
function updateNavigationLabels() {
    const navLabels = window.adminSanctuary ? window.adminSanctuary.getStoredNavLabels() : null;
    if (!navLabels) return;
    const l = window.state.lang || 'es';

    document.querySelectorAll('.nav-link').forEach(btn => {
        const tab = btn.dataset.tab;
        if (tab && navLabels[tab]) {
            const span = btn.querySelector('span');
            const icon = btn.querySelector('i');
            if (span && navLabels[tab][l]) span.innerText = navLabels[tab][l];
            if (icon && navLabels[tab].icon) icon.className = `fa-solid ${navLabels[tab].icon}`;
        }
    });

    document.querySelectorAll('.footer-col ul li a').forEach(a => {
        const href = a.getAttribute('href');
        if (href && href.startsWith('#')) {
            const tab = href.replace('#', '');
            if (navLabels[tab] && navLabels[tab][l]) {
                a.innerText = navLabels[tab][l];
            }
        }
    });
}
window.updateNavigationLabels = updateNavigationLabels;

window.addEventListener('cit:navUpdated', function() {
    updateNavigationLabels();
});

window.addEventListener('cit:communityUpdated', function() {
    renderCommunityWallGrid(currentCommunityFilter);
});

function handleSubscribeForm(e) {
    if (e) e.preventDefault();
    const emailInput = document.getElementById('subEmailInput');
    if (!emailInput || !emailInput.value.trim()) return;
    const email = emailInput.value.trim();
    
    let subs = JSON.parse(localStorage.getItem('cit_subscribers')) || [];
    subs.push({ email, date: new Date().toISOString() });
    localStorage.setItem('cit_subscribers', JSON.stringify(subs));
    
    emailInput.value = '';
    const msg = window.state.lang === 'es' 
        ? `¡Gracias por suscribirte con el correo ${email}! Recibirás las próximas ediciones en tu casilla.`
        : `Thank you for subscribing with ${email}! You will receive upcoming issues in your inbox.`;
    alert(msg);
}
window.handleSubscribeForm = handleSubscribeForm;

function openGoogleAuthModal() { document.getElementById('googleAuthModal').classList.add('active'); }
function closeGoogleAuthModal() { document.getElementById('googleAuthModal').classList.remove('active'); }
window.openGoogleAuthModal = openGoogleAuthModal;
window.closeGoogleAuthModal = closeGoogleAuthModal;

function loginAsGoogleUser(name, email, avatar) {
    window.state.currentUser = { loggedIn: true, name, email, avatar };
    updateUserUI();
    closeGoogleAuthModal();
}
window.loginAsGoogleUser = loginAsGoogleUser;

function loginCustomUser() {
    const name = document.getElementById('customGoogleName').value.trim() || 'Usuario Google';
    loginAsGoogleUser(name, 'user@gmail.com', 'assets/rienzi.jpg');
}
window.loginCustomUser = loginCustomUser;

function updateUserUI() {
    const statusText = document.getElementById('userStatusText');
    if (statusText) statusText.innerText = window.state.currentUser.name.split(' ')[0];
}
window.updateUserUI = updateUserUI;

function openPhotoLightbox(src, title, location, credits) {
    document.getElementById('lightboxImage').src = src;
    document.getElementById('lightboxTitle').innerText = title;
    document.getElementById('lightboxLocation').innerHTML = `<i class="fa-solid fa-location-dot"></i> ${location}`;
    document.getElementById('lightboxCredits').innerText = credits;
    document.getElementById('photoLightbox').classList.add('active');
}
window.openPhotoLightbox = openPhotoLightbox;
window.closePhotoLightbox = function() { document.getElementById('photoLightbox').classList.remove('active'); };

function openVideoModal(src, title) {
    document.getElementById('videoModalTitle').innerText = title;
    document.getElementById('videoIframe').src = src;
    document.getElementById('videoModal').classList.add('active');
}
window.openVideoModal = openVideoModal;
window.closeVideoModal = function() {
    document.getElementById('videoModal').classList.remove('active');
    document.getElementById('videoIframe').src = '';
};

function openSearchModal() { document.getElementById('searchModal').classList.add('active'); }
function closeSearchModal() { document.getElementById('searchModal').classList.remove('active'); }
window.openSearchModal = openSearchModal;
window.closeSearchModal = closeSearchModal;
window.handleGlobalSearch = function() {};


// --- ENRUTADOR UNIVERSAL DE SLUGS & DEEP-LINKING ---
function handleSlugRoute() {
    let hash = window.location.hash.trim();
    if (!hash || hash === '#') return;

    const cleanHash = hash.replace(/^#\/?/, '');

    // 1. Ruta de Artículo / Reportaje (ej. #articulo/slug o #articulo/id)
    if (cleanHash.startsWith('articulo/')) {
        const targetSlug = cleanHash.replace('articulo/', '').trim();
        openArticleBySlug(targetSlug);
        return;
    }

    // 2. Coincidencia directa con slug o id de artículo
    const matchedPost = blogPosts.find(p => p.id === cleanHash || p.slug === cleanHash);
    if (matchedPost) {
        switchTab('blog', false);
        openArticleModal(matchedPost.id, false);
        return;
    }

    // 3. Coincidencia con pestañas principales
    const validTabs = ['inicio', 'blog', 'entrevistas', 'ciborg', 'biblioteca', 'newsletter', 'somos', 'servicios', 'cursos', 'comunidad'];
    if (validTabs.includes(cleanHash)) {
        switchTab(cleanHash, false);
        return;
    }
}

function openArticleBySlug(slugOrId) {
    const post = blogPosts.find(p => p.slug === slugOrId || p.id === slugOrId);
    if (post) {
        switchTab('blog', false);
        openArticleModal(post.id, false);
    }
}
window.openArticleBySlug = openArticleBySlug;
window.handleSlugRoute = handleSlugRoute;
window.addEventListener('hashchange', handleSlugRoute);

// --- INICIALIZACIÓN AL CARGAR EL DOM ---
document.addEventListener('DOMContentLoaded', () => {
    const headerGlobe = document.getElementById('headerLogoGlobe');
    if (headerGlobe) headerGlobe.innerHTML = realisticEarthSVG;

    const heroGlobe = document.getElementById('heroCentralPlanet');
    if (heroGlobe) heroGlobe.innerHTML = realisticEarthSVG;

    // Aplicar idioma guardado o por defecto
    const currentLang = window.state.lang || 'es';
    setLanguage(currentLang);

    // Aplicar logo personalizado si fue seleccionado en el laboratorio visual
    const customLogo = localStorage.getItem('cit_custom_logo');
    if (customLogo) {
        document.querySelectorAll('.brand-logo-img').forEach(img => {
            img.src = customLogo;
        });
        const heroIso = document.querySelector('.hero-isotype-subtle');
        if (heroIso) heroIso.src = customLogo;
    }

    updateUserUI();
    handleSlugRoute();
});
