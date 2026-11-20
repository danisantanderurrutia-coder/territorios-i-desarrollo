/* ==========================================================================
   CIENCIA i TERRITORIO - JAVASCRIPT APP LOGIC (BILINGUAL ES / EN)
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
        topBannerNotice: 'Acceso libre al conocimiento sin barreras ni paywalls. Inspirados en Paulo Freire & Alexandra Elbakyan.',
        navInicio: 'Inicio',
        navBlog: 'Blog',
        navEntrevistas: 'Entrevistas',
        navCiborg: 'La Mente del Cíborg',
        navBiblioteca: 'Biblioteca',
        navNewsletter: 'Newsletter',
        navSomos: 'Editorial',
        navServicios: 'Servicios',
        navCursos: 'Cursos',
        navComunidad: 'Comunidad',
        heroBadge: 'HISTORIA DE PORTADA • CIENCIA & TERRITORIOS',
        heroTitle: 'Conocimiento Libre para la Emancipación de los Territorios',
        heroSubtitle: 'Investigación científica rigurosa, ecología política y comunicación popular al servicio de las comunidades. Transformamos la información técnica en decisiones transformadoras para la humanidad.',
        btnHeroTeam: 'Conocer al Equipo Editorial',
        btnHeroCiborg: 'Explorar "La Mente del Cíborg"',
        freireQuote: '"La educación no cambia al mundo: cambia a las personas que van a cambiar el mundo. La ciencia debe ser un diálogo popular de saberes."',
        elbakyanQuote: '"El conocimiento científico es un bien común acumulado por la especie humana. No debe existir propiedad ni barreras comerciales sobre él."',
        homeTeamTitle: 'El Equipo Editorial Detrás de Ciencia i Territorio',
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
        somosHeaderTitle: 'Editorial Ciencia i Territorio',
        somosHeaderDesc: 'Un equipo interdisciplinario de comunicadores, historiadores y geofísicos dedicados a la investigación abierta, la justicia ambiental y la popularización del saber.',
        servicesHeaderTitle: 'Servicios Profesionales, Planes & Alianzas',
        servicesHeaderDesc: 'Ciencia aplicada independiente, peritajes socioambientales, asesoría editorial y plataformas de divulgación. Tarifas transparentes con aranceles solidarios y fondo pro-bono.',
        coursesHeaderTitle: 'Cursos Libres, Especializaciones & Webinars',
        coursesHeaderDesc: 'Formación científica crítica para la emancipación de los territorios: programas 100% gratuitos, especializaciones avanzadas con arancel solidario y webinars abiertos en vivo.'
    },
    en: {
        topBannerNotice: 'Free access to knowledge without paywalls. Inspired by Paulo Freire & Alexandra Elbakyan.',
        navInicio: 'Home',
        navBlog: 'Blog',
        navEntrevistas: 'Interviews',
        navCiborg: 'The Cyborg Mind',
        navBiblioteca: 'Library',
        navNewsletter: 'Newsletter',
        navSomos: 'Editorial',
        navServicios: 'Services',
        navCursos: 'Courses',
        navComunidad: 'Community',
        heroBadge: 'COVER STORY • SCIENCE & TERRITORIES',
        heroTitle: 'Free Knowledge for Territorial Emancipation',
        heroSubtitle: 'Rigorous scientific research, political ecology, and popular communication serving local communities. We turn technical data into transformative decisions for humanity.',
        btnHeroTeam: 'Meet the Editorial Team',
        btnHeroCiborg: 'Explore "The Cyborg Mind"',
        freireQuote: '"Education does not change the world: it changes the people who are going to change the world. Science must be a popular dialogue of knowledges."',
        elbakyanQuote: '"Scientific knowledge is a common good accumulated by the human species. There should be no private property or commercial barriers over it."',
        homeTeamTitle: 'The Editorial Team Behind Ciencia i Territorio',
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
        somosHeaderTitle: 'We Are Ciencia i Territorio',
        somosHeaderDesc: 'An interdisciplinary team of journalists, historians, and geophysicists dedicated to open science and environmental justice.',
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
            { title: 'El Bosque Templado Valdiviano: Ecología de Ríos y Resiliencia', link: '#blog-3', date: 'Reportaje Ciencia i Territorio' }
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
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;">Especializado en historia socioambiental, archivos comunitarios e historia social en Chile. Aporta a <em>Ciencia i Territorio</em> una visión histórica y documental indispensable para comprender el desarrollo de los conflictos territoriales y la conservación patrimonial.</p>
            `,
            en: `
                <h3 style="font-family:var(--font-heading); color:#0f172a; margin-bottom:0.75rem;"><i class="fa-solid fa-landmark text-yellow"></i> Historical Research & Environmental Archives</h3>
                <p style="margin-bottom:1rem; font-size:1.02rem; line-height:1.7;"><strong>Nicolás Arraño Moreno</strong> holds a BA in History from University of Chile and an MA in History from USACH. Researcher at the Center for Migration Studies.</p>
            `
        },
        works: [
            { title: 'Perfil Verificado en LinkedIn', link: 'https://www.linkedin.com/in/nicolas-arra%C3%B1o-moreno-334266210/', date: 'LinkedIn' },
            { title: 'Cielos de Atacama: Astronomía Popular y Patrimonio Nocturno', link: '#blog-2', date: 'Investigación Ciencia i Territorio' }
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
            { title: 'Glaciares de la Patagonia: Medición Comunitaria y Soberanía Hídrica', link: '#blog-1', date: 'Expedición Ciencia i Territorio' }
        ]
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
        author: 'Equipo Ciencia i Territorio',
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
                <div class="newsletter-page-slide">
                    <span class="badge-tag yellow-tag mb-1"><span class="yellow-box" style="width:10px; height:14px; display:inline-block; vertical-align:middle;"></span> EDITORIAL & DOSSIER PRINCIPAL • PÁGINA 1 DE 3</span>
                    <h1 class="newsletter-title" style="font-family:var(--font-heading); font-size:2.2rem; color:#111; margin-top:0.5rem; margin-bottom:0.5rem;">Mar y Microplásticos: La Invasión Invisible en el Pacífico Sur #MarYMicroplásticos</h1>
                    <div class="newsletter-meta mb-3" style="font-size:0.88rem; color:#666; font-family:var(--font-ui);">
                        <span><i class="fa-regular fa-calendar"></i> Edición #1 • Noviembre 2026</span> • 
                        <span><i class="fa-solid fa-book-open"></i> Revista Digital Ciencia y Territorio</span> • 
                        <span style="color:#0284c7; font-weight:600;">#MarYMicroplásticos</span>
                    </div>

                    <!-- CARTA EDITORIAL DE LA REVISTA -->
                    <div class="natgeo-quote" style="background:#f4f4f0; border-left:5px solid var(--natgeo-yellow); padding:1.5rem; border-radius:4px; margin-bottom:1.5rem;">
                        <h4 style="font-family:var(--font-heading); font-size:1.1rem; color:#111; margin-bottom:0.4rem;"><i class="fa-solid fa-quote-left text-cyan"></i> Carta del Equipo Editorial</h4>
                        <p style="font-family:var(--font-editorial); font-size:0.98rem; color:#333; line-height:1.6; font-style:italic;">
                            "La basura plástica más devastadora no es la que flota en la superficie, sino las billones de partículas invisibles que se fragmentan, descienden por las columnas de agua e ingresan a las cadenas tróficas de nuestras comunidades costeras. Bienvenidos al primer número oficial de El Eco del Territorio: un esfuerzo por conectar la ciencia oceánica más rigurosa con la defensa territorial, sin muros de pago ni concesiones corporativas."
                        </p>
                    </div>

                    <img src="assets/ocean.jpg" style="width:100%; height:320px; object-fit:cover; border-radius:4px; margin-bottom:1.25rem; border:1px solid #111;">
                    
                    <h3 style="font-family:var(--font-heading); font-size:1.4rem; color:#111; margin-bottom:0.75rem;">1. El Enigma de los Nanoplásticos: Diálogo con GEOMAR (Kiel)</h3>
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        En esta primera entrega conversamos en profundidad con <strong>Stefan Dittmar</strong>, investigador del prestigioso <em>Centro GEOMAR Helmholtz de Investigación Oceánica Kiel (Alemania)</em> y miembro del proyecto internacional <strong>PLASTRAC</strong>. La conclusión de la oceanografía moderna es categórica: el problema técnico fundamental ya no es censar botellas en la orilla, sino aislar y cuantificar los <strong>nanoplásticos (&lt;1 μm)</strong> antes de que atraviesen barreras biológicas celulares.
                    </p>

                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #0284c7; padding:1.2rem; border-radius:4px; margin:1.5rem 0;">
                        <strong style="color:#0f172a; display:block; margin-bottom:0.4rem; font-family:var(--font-heading);">Stefan Dittmar (GEOMAR Helmholtz / PLASTRAC):</strong>
                        <p style="font-size:0.95rem; color:#334155; line-height:1.6; margin:0; font-style:italic;">
                            "At the same time, microplastics are essentially everywhere. Wherever you look in the environment, you find them. Para partículas grandes se necesitan filtrar volúmenes inmensos de agua; pero cuando llegas a nanoplásticos, el reto es evitar la contaminación cruzada del propio instrumental de polímeros. No podemos quedarnos en limpiezas cosméticas mientras la producción industrial virgen continúa desbordando los océanos."
                        </p>
                    </div>

                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:1rem; margin:1.5rem 0;">
                        <div style="background:#fff; border:1px solid #e2e8f0; padding:1rem; border-radius:4px;">
                            <span style="color:#0284c7; font-weight:700; font-size:0.8rem; text-transform:uppercase;">MICROPLÁSTICOS (1 μm – 5 mm)</span>
                            <p style="font-size:0.88rem; color:#64748b; margin:0.3rem 0 0 0; line-height:1.5;">Microfibras textiles y fragmentación de polímeros comerciales. Ingeridos masivamente por el zooplancton y peces costeros.</p>
                        </div>
                        <div style="background:#fff; border:1px solid #e2e8f0; padding:1rem; border-radius:4px;">
                            <span style="color:#f59e0b; font-weight:700; font-size:0.8rem; text-transform:uppercase;">NANOPLÁSTICOS (&lt; 1 μm)</span>
                            <p style="font-size:0.88rem; color:#64748b; margin:0.3rem 0 0 0; line-height:1.5;">Partículas submicrométricas que cruzan epitelios intestinales y adsorben pesticidas y metales pesados en su superficie.</p>
                        </div>
                    </div>

                    <div style="border-top:1px solid #e2e8f0; padding-top:1rem; margin-top:1.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap;">
                        <span style="color:#0284c7; font-weight:600; font-size:0.85rem;">#MarYMicroplásticos #PLASTRAC #GEOMAR #OcéanoPacífico</span>
                        <span style="font-size:0.85rem; color:#64748b;">Continúa en la Página 2 &rarr;</span>
                    </div>
                </div>
            `,
            en: `
                <div class="newsletter-page-slide">
                    <span class="badge-tag yellow-tag mb-1"><span class="yellow-box" style="width:10px; height:14px; display:inline-block; vertical-align:middle;"></span> EDITORIAL & COVER FEATURE • PAGE 1 OF 3</span>
                    <h1 class="newsletter-title" style="font-family:var(--font-heading); font-size:2.2rem; color:#111; margin-top:0.5rem; margin-bottom:0.5rem;">Oceans and Microplastics: The Invisible Invasion in the South Pacific #MarYMicroplastics</h1>
                    <div class="newsletter-meta mb-3" style="font-size:0.88rem; color:#666; font-family:var(--font-ui);">
                        <span><i class="fa-regular fa-calendar"></i> Issue #1 • November 2026</span> • 
                        <span><i class="fa-solid fa-book-open"></i> Ciencia y Territorio Digital Journal</span> • 
                        <span style="color:#0284c7; font-weight:600;">#MarYMicroplastics</span>
                    </div>

                    <div class="natgeo-quote" style="background:#f4f4f0; border-left:5px solid var(--natgeo-yellow); padding:1.5rem; border-radius:4px; margin-bottom:1.5rem;">
                        <h4 style="font-family:var(--font-heading); font-size:1.1rem; color:#111; margin-bottom:0.4rem;"><i class="fa-solid fa-quote-left text-cyan"></i> Editorial Board Letter</h4>
                        <p style="font-family:var(--font-editorial); font-size:0.98rem; color:#333; line-height:1.6; font-style:italic;">
                            "The most lethal plastic pollution is not floating visibly at the surface, but the trillions of invisible synthetic microfibers penetrating marine columns and trophic food webs. Welcome to Issue #1 of El Eco del Territorio: connecting rigorous ocean science with grassroots sovereignty."
                        </p>
                    </div>

                    <img src="assets/ocean.jpg" style="width:100%; height:320px; object-fit:cover; border-radius:4px; margin-bottom:1.25rem; border:1px solid #111;">
                    <h3 style="font-family:var(--font-heading); font-size:1.4rem; color:#111; margin-bottom:0.75rem;">1. The Nanoplastics Challenge: GEOMAR Helmholtz Interview</h3>
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        In dialogue with Stefan Dittmar (GEOMAR, PLASTRAC project), we examine vertical particulate transport, fractionated sampling limitations, and deep-sea persistence in the Pacific.
                    </p>
                    <div style="border-top:1px solid #e2e8f0; padding-top:1rem; margin-top:1.5rem;">
                        <span style="color:#0284c7; font-weight:600; font-size:0.85rem;">#MarYMicroplastics #PLASTRAC #GEOMAR #SouthPacific</span>
                    </div>
                </div>
            `
        }
    },
    {
        pageNumber: 2,
        content: {
            es: `
                <div class="newsletter-page-slide">
                    <span class="badge-tag yellow-tag mb-1"><i class="fa-solid fa-microchip"></i> LA MENTE DEL CÍBORG • PÁGINA 2 DE 3</span>
                    <h1 class="newsletter-title" style="font-family:var(--font-heading); font-size:2.2rem; color:#111; margin-top:0.5rem; margin-bottom:0.5rem;">Termodinámica, Aguas Residuales y Falsas Soluciones #MarYMicroplásticos</h1>
                    <div class="newsletter-meta mb-3" style="font-size:0.88rem; color:#666; font-family:var(--font-ui);">
                        <span><i class="fa-regular fa-calendar"></i> Edición #1 • Sección Tecnología & Ecología Política</span> • 
                        <span style="color:#8b5cf6; font-weight:600;">#LaMenteDelCíborg</span>
                    </div>

                    <img src="assets/interview_water.jpg" style="width:100%; height:300px; object-fit:cover; border-radius:4px; margin-bottom:1.25rem; border:1px solid #111;">

                    <h3 style="font-family:var(--font-heading); font-size:1.4rem; color:#111; margin-bottom:0.75rem;">2. La Física contra la Incineración: Diálogo con Ale Parra (RADA)</h3>
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        En la sección <em>La Mente del Cíborg</em>, desmontamos las falsas soluciones corporativas con <strong>Ale Parra</strong> (Red de Acción por los Derechos Ambientales - RADA). La primera ley de la termodinámica dicta que la materia no desaparece: quemar basura plástica solo la transforma en gases de efecto invernadero, furanos y cenizas tóxicas que la lluvia y el viento devuelven a las cuencas costeras y al mar.
                    </p>

                    <div class="natgeo-quote" style="background:#f4f4f0; border-left:5px solid #8b5cf6; padding:1.25rem; border-radius:4px; margin:1.25rem 0;">
                        <p style="font-family:var(--font-editorial); font-size:0.95rem; color:#333; margin:0; font-style:italic;">
                            "Las plantas incineradoras y el llamado 'reciclaje químico' son mecanismos para perpetuar la extracción de hidrocarburos. Concentran los residuos tóxicos en comunidades empobrecidas mediante racismo ambiental y terminan descargando micropartículas en las costas." — Ale Parra (RADA)
                        </p>
                    </div>

                    <h3 style="font-family:var(--font-heading); font-size:1.4rem; color:#111; margin-top:1.75rem; margin-bottom:0.75rem;">3. Romper el Paradigma Hídrico de 1950: Patrick Aravena (Binario Tech)</h3>
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        ¿Cómo frenamos la llegada de microfibras al mar? Con el ingeniero ambiental <strong>Patrick Aravena</strong> (Embajador Premios BID-Femsa) abordamos la tecnología <em>Reiniger</em>: un sistema de <strong>electrocoagulación y ozono</strong> que procesa efluentes industriales y comunitarios en cuestión de minutos, eliminando las gigantescas piscinas de decantación del siglo pasado y atrapando microfibras sintéticas antes de que toquen los ríos.
                    </p>

                    <div style="background:rgba(16,185,129,0.08); border:1px solid #10b981; border-radius:4px; padding:1rem; margin:1.25rem 0;">
                        <strong style="color:#059669; font-size:0.95rem;"><i class="fa-solid fa-lightbulb"></i> Compra Pública de Innovación (CPI):</strong>
                        <p style="margin:0.25rem 0 0 0; font-size:0.9rem; color:#334155; line-height:1.5;">
                            Aravena plantea una exigencia urgente para Chile: evaluar la ciencia no por la cantidad de papers publicados en el extranjero, sino por <strong>"Problemas Resueltos en el Territorio"</strong>. El Estado debe comprar tecnologías limpias descentralizadas para resolver la sequía y proteger los estuarios locales.
                        </p>
                    </div>

                    <div style="border-top:1px solid #e2e8f0; padding-top:1rem; margin-top:1.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap;">
                        <span style="color:#0284c7; font-weight:600; font-size:0.85rem;">#MarYMicroplásticos #BasuraCero #Termodinámica #InnovaciónHídrica</span>
                        <span style="font-size:0.85rem; color:#64748b;">Continúa en la Página 3 &rarr;</span>
                    </div>
                </div>
            `,
            en: `
                <div class="newsletter-page-slide">
                    <span class="badge-tag yellow-tag mb-1"><i class="fa-solid fa-microchip"></i> CYBORG MIND • PAGE 2 OF 3</span>
                    <h1 class="newsletter-title" style="font-family:var(--font-heading); font-size:2.2rem; color:#111; margin-top:0.5rem; margin-bottom:0.5rem;">Thermodynamics, Wastewater & False Solutions #MarYMicroplastics</h1>
                    <div class="newsletter-meta mb-3" style="font-size:0.88rem; color:#666; font-family:var(--font-ui);">
                        <span><i class="fa-regular fa-calendar"></i> Issue #1 • Tech & Political Ecology</span>
                    </div>

                    <img src="assets/interview_water.jpg" style="width:100%; height:300px; object-fit:cover; border-radius:4px; margin-bottom:1.25rem; border:1px solid #111;">
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        Ale Parra (RADA) debunks waste-to-energy incineration under thermodynamic principles, while Patrick Aravena (Binario Tech) presents decentralized electrochemical wastewater recovery to capture microfibers before reaching coastal basins.
                    </p>
                    <div style="border-top:1px solid #e2e8f0; padding-top:1rem; margin-top:1.5rem;">
                        <span style="color:#0284c7; font-weight:600; font-size:0.85rem;">#MarYMicroplastics #ZeroWaste #Thermodynamics #CleanTech</span>
                    </div>
                </div>
            `
        }
    },
    {
        pageNumber: 3,
        content: {
            es: `
                <div class="newsletter-page-slide">
                    <span class="badge-tag yellow-tag mb-1"><i class="fa-solid fa-users"></i> SOBERANÍA MARINA & EQUIPO • PÁGINA 3 DE 3</span>
                    <h1 class="newsletter-title" style="font-family:var(--font-heading); font-size:2.2rem; color:#111; margin-top:0.5rem; margin-bottom:0.5rem;">El Océano como Soberanía: Tres Voces desde Chile #MarYMicroplásticos</h1>
                    <div class="newsletter-meta mb-3" style="font-size:0.88rem; color:#666; font-family:var(--font-ui);">
                        <span><i class="fa-regular fa-calendar"></i> Edición #1 • Directorio Científico & Llamado de Acción</span>
                    </div>

                    <img src="assets/patagonia.jpg" style="width:100%; height:280px; object-fit:cover; border-radius:4px; margin-bottom:1.25rem; border:1px solid #111;">

                    <h3 style="font-family:var(--font-heading); font-size:1.35rem; color:#111; margin-bottom:0.75rem;">4. La Primera Tanda de Investigación Oceánica Nacional</h3>
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        Chile alberga el laboratorio natural marino más extenso y extremo del hemisferio sur. En nuestro pipeline editorial de esta edición consolidamos los ejes de trabajo de tres líderes científicos clave:
                    </p>

                    <div style="display:grid; grid-template-columns:1fr; gap:0.85rem; margin:1.25rem 0;">
                        <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #06b6d4; padding:0.85rem 1rem;">
                            <strong style="color:#0891b2; font-size:0.95rem;">• Dra. Camila Fernández (Directora COPAS Coastal):</strong>
                            <p style="margin:0.2rem 0 0 0; font-size:0.88rem; color:#475569;">Gobernanza de zonas costeras, el mar como actor geopolítico y la traducción de la biogeoquímica marina a las decisiones de Estado.</p>
                        </div>
                        <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #10b981; padding:0.85rem 1rem;">
                            <strong style="color:#059669; font-size:0.95rem;">• Dr. Renato Quiñones (Director INCAR):</strong>
                            <p style="margin:0.2rem 0 0 0; font-size:0.88rem; color:#475569;">Acuicultura sustentable y producción de alimentos sin destruir los fondos marinos; control de residuos plásticos de la pesca intensiva.</p>
                        </div>
                        <div style="background:#fff; border:1px solid #e2e8f0; border-left:4px solid #3b82f6; padding:0.85rem 1rem;">
                            <strong style="color:#2563eb; font-size:0.95rem;">• Dr. Osvaldo Ulloa (Director Instituto Milenio de Oceanografía - IMO):</strong>
                            <p style="margin:0.2rem 0 0 0; font-size:0.88rem; color:#475569;">Exploración de la Fosa de Atacama a 8.000 metros; cómo lo invisible del mar profundo define la regulación del clima global.</p>
                        </div>
                    </div>

                    <!-- CAJA DE DESCARGA Y DEBATE -->
                    <div style="background:linear-gradient(135deg, rgba(15,23,42,0.95), rgba(6,78,59,0.8)); border:1px solid var(--natgeo-yellow); border-radius:6px; padding:1.5rem; text-align:center; color:#fff; margin:1.5rem 0;">
                        <i class="fa-solid fa-water text-yellow" style="font-size:2rem; margin-bottom:0.5rem; display:block;"></i>
                        <h4 style="font-family:var(--font-heading); font-size:1.25rem; margin-bottom:0.4rem; color:#fff;">Súmate a la Red de Monitoreo Comunitario</h4>
                        <p style="color:#cbd5e1; font-size:0.9rem; max-width:550px; margin:0 auto 1rem auto; line-height:1.5;">
                            Descarga la guía metodológica de muestreo libre de polímeros, comparte tus registros costeros y participa en el debate abierto de este número.
                        </p>
                        <button class="btn-primary-natgeo" onclick="downloadNewsletterPDF()" style="border-radius:30px; padding:0.75rem 1.75rem;">
                            <i class="fa-solid fa-file-pdf"></i> Descargar Edición #1 Completa (PDF)
                        </button>
                    </div>

                    <div style="border-top:1px solid #e2e8f0; padding-top:1rem; margin-top:1.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap;">
                        <span style="color:#0284c7; font-weight:700; font-size:0.85rem;">#MarYMicroplásticos #COPASCoastal #INCAR #IMO #FosaDeAtacama #CienciaYTerritorio</span>
                        <span style="font-size:0.82rem; color:#64748b;">Fin de la Edición #1</span>
                    </div>
                </div>
            `,
            en: `
                <div class="newsletter-page-slide">
                    <span class="badge-tag yellow-tag mb-1"><i class="fa-solid fa-users"></i> MARINE SOVEREIGNTY • PAGE 3 OF 3</span>
                    <h1 class="newsletter-title" style="font-family:var(--font-heading); font-size:2.2rem; color:#111; margin-top:0.5rem; margin-bottom:0.5rem;">Marine Sovereignty: Chilean Ocean Pioneers #MarYMicroplastics</h1>
                    <div class="newsletter-meta mb-3" style="font-size:0.88rem; color:#666; font-family:var(--font-ui);">
                        <span><i class="fa-regular fa-calendar"></i> Issue #1 • Scientific Directory & Action Call</span>
                    </div>

                    <img src="assets/patagonia.jpg" style="width:100%; height:280px; object-fit:cover; border-radius:4px; margin-bottom:1.25rem; border:1px solid #111;">
                    <p style="font-family:var(--font-editorial); font-size:1.02rem; color:#333; line-height:1.7;">
                        Featuring Dr. Camila Fernández (COPAS Coastal), Dr. Renato Quiñones (INCAR), and Dr. Osvaldo Ulloa (Millennium Institute of Oceanography - IMO) on abyssal exploration and marine governance in Chile.
                    </p>
                    <div style="border-top:1px solid #e2e8f0; padding-top:1rem; margin-top:1.5rem;">
                        <span style="color:#0284c7; font-weight:700; font-size:0.85rem;">#MarYMicroplastics #MarineSovereignty #AtacamaTrench #OpenScience</span>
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
        author: 'Expedición Ciencia i Territorio & CONAF',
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
        author: 'Instituto Milenio de Oceanografía & Ciencia i Territorio',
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
        author: 'Equipo Científico UNESCO & Ciencia i Territorio',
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
        author: 'Colectivo Editorial Ciencia i Territorio',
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
        author: 'Stefan Dittmar & Equipo Ciencia i Territorio',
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
        slug: 'ale-parra-violencia-digital-ciborg',
        editorialNature: 'mente_ciborg',
        editorialNatureLabel: { 
            es: 'LA MENTE DEL CÍBORG • ACTIVISMO & TECNOPOLÍTICA', 
            en: 'THE CYBORG MIND • ACTIVISM & TECHNOPOLITICS' 
        },
        tagClass: 'purple-tag',
        category: 'ciborg',
        categoryName: { es: 'TECNOPOLÍTICA & IA', en: 'TECHNOPOLITICS & AI' },
        title: { 
            es: 'Violencia digital, IA y resistencia ambiental: Ale Parra en La Mente del Cíborg', 
            en: 'Digital Violence, AI and Environmental Resistance: Ale Parra on The Cyborg Mind' 
        },
        author: 'Ale Parra & La Mente del Cíborg',
        authorAvatar: 'assets/rienzi_clean.jpg',
        date: '15 Nov 2026',
        readTime: '11 min lectura',
        img: 'assets/ciborg_spectrogram.jpg',
        quote: 'Cuando el debate ambiental amenaza intereses industriales, la disputa se traslada al plano informacional: se usan redes sociales, campañas coordinadas y piezas generadas con IA para erosionar reputaciones y aislar a activistas territoriales.',
        excerpt: { 
            es: 'Ale Parra (Red de Acción por los Derechos Ambientales - RADA) analiza la violencia digital como infraestructura de disciplinamiento, la oposición a la incineración de basura y cómo sostener una organización frente a campañas automatizadas.', 
            en: 'Ale Parra (RADA) examines digital violence as disciplining infrastructure, opposition to waste incineration, and how grassroots movements resist automated disinformation campaigns.' 
        },
        content: { 
            es: `<p class="lead-text">En la intersección entre ecología y tecnología, los conflictos territoriales ya no se libran únicamente en audiencias públicas o cortes ambientales. Cuando los intereses corporativos de la industria del plástico y la incineración se ven amenazados por la evidencia científica y la movilización popular, la ofensiva muta hacia el ecosistema digital: campañas coordinadas de desprestigio, perfiles falsos y piezas audiovisuales manipuladas con Inteligencia Artificial.</p>

            <div class="natgeo-quote" style="background:#f8fafc; border-left:4px solid #8b5cf6; padding:1.2rem; margin:1.5rem 0;">
                <strong style="color:#0f172a; display:block; margin-bottom:0.4rem;">Diálogo con Ale Parra (RADA / La Mente del Cíborg):</strong>
                <em>"La violencia digital opera como una infraestructura invisible que busca expulsarte del debate público. Cuando circularon imágenes y videos alterados con IA para vincularme falsamente a figuras políticas y desacreditar el trabajo de RADA, entendí que las redes sociales no son simples canales neutrales: son el campo de batalla donde el capital extractivo intenta quebrar la salud mental y la credibilidad de los defensores."</em>
            </div>

            <h3 style="font-family:var(--font-heading); margin-top:1.8rem;">La Disputa Informacional y el Negocio de la Basura</h3>
            <p>Parra detalla la larga lucha contra el proyecto de incineración WTE Araucanía y las trampas de la Ley de Plásticos de un Solo Uso (PUSU): bajo la fachada de 'plásticos compostables' o 'reciclaje químico', la industria desplaza la contaminación mientras promueve tecnologías de combustión que violan la primera ley de la termodinámica, transformando desechos sólidos en dioxinas, furanos y cenizas tóxicas.</p>

            <div style="background:rgba(139,92,246,0.08); border:1px solid #8b5cf6; border-radius:8px; padding:1.2rem; margin:1.5rem 0;">
                <h4 style="color:#7c3aed; margin-bottom:0.5rem;"><i class="fa-solid fa-shield-halved"></i> Estrategias de Autocuidado y Resistencia Cíborg</h4>
                <p style="margin:0; color:#334155; line-height:1.6;">Frente a la automatización del acoso, la respuesta de RADA y la Alianza Basura Cero no ha sido el aislamiento, sino la construcción de <strong>redes de cuidado territorial e informacional</strong>: protocolos de verificación colectiva, archivo descentralizado de evidencia, blindaje digital y el retorno a las asambleas comunitarias donde el algoritmo no puede distorsionar la verdad.</p>
            </div>

            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem; display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                <span style="font-size:0.8rem; font-weight:700; color:#475569;"><i class="fa-solid fa-tags text-purple"></i> Descriptores temáticos:</span>
                <span style="color:#7c3aed; font-size:0.85rem; font-weight:600;">#LaMenteDelCíborg #ViolenciaDigital #BasuraCero #RADA #JusticiaAmbiental #MarYMicroplásticos #Tecnopolítica</span>
            </div>`, 
            en: `<p class="lead-text">At the crossroads of ecology and technology, environmental disputes are increasingly weaponized in digital spheres. When corporate interests in plastic production and waste incineration face public scrutiny, pushback transforms into automated harassment campaigns, coordinated trolling and AI-generated disinformation.</p>
            <p>Ale Parra (RADA) discusses surviving digital violence, combating corporate greenwashing in Chile, and building grassroots technopolitical resilience to protect both communities and ecosystems.</p>
            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem;">
                <span style="color:#7c3aed; font-size:0.85rem; font-weight:600;">#CyborgMind #DigitalViolence #ZeroWaste #EnvironmentalJustice #Technopolitics</span>
            </div>` 
        }
    },
    {
        id: 'art-oceanos-chile',
        slug: 'soberania-marina-oceanos-chile',
        editorialNature: 'gobernanza_soberania',
        editorialNatureLabel: { 
            es: 'SOBERANÍA & GOBERNANZA PÚBLICA', 
            en: 'SOVEREIGNTY & PUBLIC GOVERNANCE' 
        },
        tagClass: 'yellow-tag',
        category: 'oceanos',
        categoryName: { es: 'SOBERANÍA MARINA & POLÍTICA', en: 'MARINE SOVEREIGNTY & POLICY' },
        title: { 
            es: 'El océano como soberanía y termómetro del clima: Tres pioneros de la ciencia marina en Chile', 
            en: 'The Ocean as Sovereignty and Climate Thermometer: Three Pioneers of Marine Science in Chile' 
        },
        author: 'Equipo Editorial Ciencia i Territorio',
        authorAvatar: 'assets/daniel_clean.jpg',
        date: '12 Nov 2026',
        readTime: '9 min lectura',
        img: 'assets/ocean.jpg',
        quote: 'Lo que no vemos del océano también define nuestro futuro. Chile tiene más de 4.000 kilómetros de costa y la Fosa de Atacama: es nuestra responsabilidad generar ciencia soberana que proteja los ecosistemas marinos. — Osvaldo Ulloa (IMO)',
        excerpt: { 
            es: 'Primera tanda de investigación: Camila Fernández (COPAS Coastal), Renato Quiñones (INCAR) y Osvaldo Ulloa (IMO/UdeC). Clima, acuicultura sustentable y exploración abisal para proteger el Pacífico sur.', 
            en: 'First research round: Camila Fernández (COPAS Coastal), Renato Quiñones (INCAR) and Osvaldo Ulloa (IMO/UdeC). Climate, sustainable aquaculture and abyssal exploration to safeguard the South Pacific.' 
        },
        content: { 
            es: `<p class="lead-text">Chile no es solo una faja estrecha de tierra; es ante todo un territorio marítimo con una de las zonas económicas exclusivas más extensas del planeta. Desde los fiordos patagónicos hasta las profundidades abisales de la Fosa de Atacama, el Pacífico sur representa el termómetro más sensible de la crisis climática y el sumidero final de contaminantes sintéticos.</p>

            <h3 style="font-family:var(--font-heading); margin-top:1.5rem;">Tres Voces Clave para la Soberanía Oceánica</h3>
            <div style="display:grid; grid-template-columns:1fr; gap:1.2rem; margin:1.5rem 0;">
                <div style="background:#f8fafc; border-left:4px solid #06b6d4; padding:1rem;">
                    <strong style="color:#0891b2;">1. Dra. Camila Fernández (Directora COPAS Coastal):</strong>
                    <p style="margin:0.4rem 0 0 0; color:#334155; font-size:0.95rem;">El mar como actor geopolítico y regulador biogeoquímico. Cómo traducir la ciencia dura de las zonas costeras a políticas públicas y tratados climáticos vinculantes.</p>
                </div>
                <div style="background:#f8fafc; border-left:4px solid #10b981; padding:1rem;">
                    <strong style="color:#059669;">2. Dr. Renato Quiñones (Director INCAR):</strong>
                    <p style="margin:0.4rem 0 0 0; color:#334155; font-size:0.95rem;">¿Cómo producir desde el mar sin destruirlo? Las tensiones estructurales entre industria acuícola intensiva, microplásticos derivados de aparejos de pesca y preservación de ecosistemas bentónicos.</p>
                </div>
                <div style="background:#f8fafc; border-left:4px solid #3b82f6; padding:1rem;">
                    <strong style="color:#2563eb;">3. Dr. Osvaldo Ulloa (Director Instituto Milenio de Oceanografía - IMO):</strong>
                    <p style="margin:0.4rem 0 0 0; color:#334155; font-size:0.95rem;">Exploración a 8.000 metros en la Fosa de Atacama. Ciencia chilena de frontera y por qué lo invisible del océano profundo determina el equilibrio de la biósfera.</p>
                </div>
            </div>

            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem; display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                <span style="font-size:0.8rem; font-weight:700; color:#475569;"><i class="fa-solid fa-tags text-yellow"></i> Descriptores temáticos:</span>
                <span style="color:#0284c7; font-size:0.85rem; font-weight:600;">#MarYMicroplásticos #COPASCoastal #INCAR #IMO #FosaDeAtacama #SoberaníaCientífica #ChileMarítimo</span>
            </div>`, 
            en: `<p class="lead-text">Chile is fundamentally a maritime territory. From Patagonian fjords to the abyssal depth of the Atacama Trench, the South Pacific serves as the global climate thermometer and ultimate sink for human pollutants.</p>
            <p>Our first research series features three pioneers of Chilean oceanography: Dr. Camila Fernández (COPAS Coastal), Dr. Renato Quiñones (INCAR), and Dr. Osvaldo Ulloa (Millennium Institute of Oceanography - IMO), setting the roadmap for marine governance and autonomous scientific exploration.</p>
            <div style="background:#f1f5f9; border-radius:6px; padding:0.8rem 1rem; margin-top:1.5rem;">
                <span style="color:#0284c7; font-size:0.85rem; font-weight:600;">#MarYMicroplastics #COPASCoastal #INCAR #IMO #AtacamaTrench #MarineSovereignty</span>
            </div>` 
        }
    }
];

// Sincronización de artículos con LocalStorage para el Panel de Administrador
const CIT_POSTS_VERSION = 'v4_editorial_taxonomy_methodology';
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


function renderHomeTeamGrid() {
    const container = document.getElementById('homeTeamGrid');
    if (!container) return;
    const l = window.state.lang;

    container.innerHTML = teamMembers.map(member => `
        <div class="team-card" onclick="openTeamModal('${member.id}')">
            <div class="team-avatar-wrap">
                <img src="${member.img}" alt="${member.name}" class="team-avatar-img" loading="lazy">
                <div class="team-avatar-overlay">
                    <h3 class="team-name">${member.name}</h3>
                    <span class="team-role">${member.role[l]}</span>
                </div>
            </div>
            <div class="team-card-body">
                <span class="team-location"><i class="fa-solid fa-location-dot"></i> ${member.location}</span>
                <p class="team-bio-short">${member.shortBio[l]}</p>
                <div class="blog-card-footer mt-1">
                    <span class="text-cyan"><i class="fa-brands fa-linkedin"></i> ${l === 'es' ? 'Perfil LinkedIn & Trabajos' : 'LinkedIn Profile & Works'}</span>
                    <i class="fa-solid fa-arrow-right text-yellow"></i>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderHomeTeamGrid = renderHomeTeamGrid;

function renderTeamMembersGrid() {
    const container = document.getElementById('teamMembersGrid');
    if (!container) return;
    const l = window.state.lang;

    container.innerHTML = teamMembers.map(member => `
        <div class="team-card" onclick="openTeamModal('${member.id}')">
            <div class="team-avatar-wrap">
                <img src="${member.img}" alt="${member.name}" class="team-avatar-img" loading="lazy">
                <div class="team-avatar-overlay">
                    <h3 class="team-name">${member.name}</h3>
                    <span class="team-role">${member.role[l]}</span>
                </div>
            </div>
            <div class="team-card-body">
                <span class="team-location"><i class="fa-solid fa-location-dot"></i> ${member.location}</span>
                <p class="team-bio-short">${member.shortBio[l]}</p>
                <div class="blog-card-footer mt-1">
                    <span class="text-cyan"><i class="fa-solid fa-circle-info"></i> ${l === 'es' ? 'Más información & LinkedIn' : 'More info & LinkedIn'}</span>
                    <i class="fa-solid fa-arrow-right text-yellow"></i>
                </div>
            </div>
        </div>
    `).join('');
}
window.renderTeamMembersGrid = renderTeamMembersGrid;

function openTeamModal(memberId) {
    const member = teamMembers.find(m => m.id === memberId);
    if (!member) return;
    const l = window.state.lang;

    const modal = document.getElementById('teamModal');
    const modalBody = document.getElementById('teamModalBody');

    modalBody.innerHTML = `
        <div class="team-profile-modal-header">
            <div class="team-modal-photo-wrap">
                <img src="${member.img}" alt="${member.name}" class="team-modal-photo-img">
            </div>
            <div class="team-modal-info">
                <span class="badge-tag yellow-tag" style="width:fit-content; margin-bottom:0.75rem;">${l === 'es' ? 'EQUIPO FUNDADOR' : 'FOUNDING TEAM'}</span>
                <h1 style="font-family:var(--font-heading); font-size:2.2rem; color:#ffffff; margin-bottom:0.4rem; line-height:1.2;">${member.name}</h1>
                <p style="font-size:1.05rem; color:var(--natgeo-yellow); font-weight:700; margin-bottom:0.6rem;">${member.role[l]}</p>
                <p style="font-size:0.95rem; color:#38bdf8; font-weight:600;"><i class="fa-solid fa-location-dot"></i> ${member.location}</p>
            </div>
        </div>

        <div class="newsletter-content-preview" style="font-family:var(--font-editorial); font-size:1.05rem; line-height:1.75; color:#334155;">
            ${member.fullBio[l]}
        </div>

        <div class="mt-4">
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
        </div>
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
    const email = prompt(`¡Gracias por apoyar a Ciencia i Territorio!\nPor favor ingresa tu correo electrónico para sumarte a la membresía "${tierName}":`);
    if (email && email.includes('@')) {
        let subs = JSON.parse(localStorage.getItem('cit_subscribers')) || [];
        subs.push({ email, tier: tierName, date: new Date().toISOString() });
        localStorage.setItem('cit_subscribers', JSON.stringify(subs));
        alert(`¡Bienvenido a la red de Ciencia i Territorio!\nHemos registrado tu aporte para "${tierName}". Recibirás un correo de confirmación con las credenciales de acceso a la red.`);
    }
}
window.joinMembership = joinMembership;

function handleServiceRequest(e) {
    if (e) e.preventDefault();
    const name = document.getElementById('serviceReqName').value;
    const email = document.getElementById('serviceReqEmail').value;
    const type = document.getElementById('serviceReqType').value;
    alert(`¡Gracias ${name}!\nHemos recibido tu solicitud para "${type}".\nEl equipo editorial y técnico de Ciencia i Territorio se comunicará a ${email} en menos de 24 horas con una propuesta personalizada.`);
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
