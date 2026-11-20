/* ==========================================================================
   CIENCIA i TERRITORIO - ADMIN SANCTUARY CONTROLLER
   Modular Dashboard • Gatekeeper Security • Content & Media • Dynamic Nav • JSON Backup
   ========================================================================== */

(function (window, document) {
    'use strict';

    // --- ESTADO INTERNO DEL PANEL DE ADMINISTRACIÓN ---
    const adminState = {
        authenticated: sessionStorage.getItem('cit_admin_authenticated') === 'true',
        masterPin: localStorage.getItem('cit_admin_pin') || '2026',
        currentSection: 'articulos',
        enteredPin: '',
        articleFilter: 'todos',
        articleSearch: '',
        communityFilter: 'pendientes',
        communitySearch: '',
        editingArticle: null,
        temporaryGallery: []
    };

    // --- ACCESO A DATOS CON FALLBACK Y SINCRONIZACIÓN ---
    function getStoredBlogPosts() {
        const local = localStorage.getItem('cit_blog_posts');
        if (local) {
            try { return JSON.parse(local); } catch (e) { console.error(e); }
        }
        if (typeof window.blogPosts !== 'undefined' && Array.isArray(window.blogPosts)) {
            return window.blogPosts;
        }
        return [];
    }

    function saveBlogPosts(posts) {
        localStorage.setItem('cit_blog_posts', JSON.stringify(posts));
        if (typeof window.blogPosts !== 'undefined') {
            window.blogPosts = posts;
        }
        window.dispatchEvent(new CustomEvent('cit:contentUpdated', { detail: { type: 'blog' } }));
    }

    function getStoredCommunityPosts() {
        const local = localStorage.getItem('cit_community_posts');
        if (local) {
            try { 
                const parsed = JSON.parse(local);
                if (parsed && parsed.length >= 6) {
                    return parsed;
                }
            } catch (e) { console.error(e); }
        }
        // Semilla inicial de la comunidad con tesis, monitoreos y borradores con fotos Unsplash
        const seedCommunity = [
            {
                id: 'com-1',
                title: 'Monitoreo de Microplásticos en Aves Marinas del Golfo de Arauco',
                author: 'Biol. Camila Sanhueza R.',
                institution: 'Universidad de Concepción',
                email: 'camila.sanhueza@comunidad.org',
                category: 'Tesis de Grado',
                date: '02 Sep 2026',
                status: 'aprobado',
                summary: 'Tesis de magíster que cuantifica la ingestión de micropartículas sintéticas en fardelas y gaviotas de la costa del Biobío, documentando bioacumulación trófica.',
                docLink: 'https://zenodo.org',
                img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
                likes: 18
            },
            {
                id: 'com-2',
                title: 'Red de Sensores Libres para Caudal y Turbidez en la Cuenca del Río San Pedro',
                author: 'Colectivo Aguas Libres & Sensores Abiertos',
                institution: 'Organización Comunitaria Los Lagos',
                email: 'contacto@aguaslibres.org',
                category: 'Monitoreo Comunitario',
                date: '05 Sep 2026',
                status: 'aprobado',
                summary: 'Implementación de nodos hidrológicos autónomos con ESP32 y transmisión LoRa para alertar oportunamente a los comités de agua potable rural.',
                docLink: 'https://github.com',
                img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
                likes: 24
            },
            {
                id: 'com-3',
                title: 'Cartografía Social de Fuentes Termales y Vulnerabilidad en Liquiñe',
                author: 'Valentina Morales & Red Cordillerana',
                institution: 'Universidad Austral de Chile',
                email: 'valentina.morales@uach.cl',
                category: 'Tesis de Grado',
                date: '04 Sep 2026',
                status: 'aprobado',
                summary: 'Relevamiento hidrogeológico comunitario que correlaciona surgencias termales con fallas sismogénicas activas y captaciones para riego.',
                docLink: 'https://zenodo.org',
                img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
                likes: 15
            },
            {
                id: 'com-4',
                title: 'Levantamiento Satelital y Catastro de Turberas en Chiloé Central',
                author: 'Martín Paredes & Brigada Archipiélago',
                institution: 'Defensa de las Turberas de Chiloé',
                email: 'martin.turberas@proton.me',
                category: 'Denuncia Ambiental',
                date: '06 Sep 2026',
                status: 'pendiente',
                summary: 'Investigación independiente con imágenes Sentinel-2 que detecta extracción no autorizada de musgo Sphagnum y degradación de humedales boscosos.',
                docLink: 'https://drive.google.com',
                img: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80',
                likes: 7
            },
            {
                id: 'com-5',
                title: 'Borrador: Análisis de Dispersión de Polvo de Concentrado en Bahía de Huasco',
                author: 'Alianza Costera Huasco & Lab Abierto',
                institution: 'Comité Ambiental Comunal Huasco',
                email: 'huasco.limpio@proton.me',
                category: 'Denuncia Ambiental',
                date: '06 Sep 2026',
                status: 'borrador',
                summary: 'Protocolo preliminar de muestreo en techumbres y mediciones anemométricas para correlacionar faenas de acopio minero con sedimentos respirables.',
                docLink: '',
                img: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
                likes: 3
            },
            {
                id: 'com-6',
                title: 'Borrador: Bioacústica de Humedales Urbanos en Valdivia post-Relleno Inmobiliario',
                author: 'Lic. Ignacio Loyola C.',
                institution: 'Centro de Humedales del Sur',
                email: 'ignacio.loyola@surambiental.cl',
                category: 'Monitoreo Comunitario',
                date: '07 Sep 2026',
                status: 'borrador',
                summary: 'Grabaciones nocturnas de anfibios (Batrachyla taeniata) en bordes de humedales impactados para medir pérdida de riqueza sonora.',
                docLink: '',
                img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
                likes: 4
            }
        ];
        localStorage.setItem('cit_community_posts', JSON.stringify(seedCommunity));
        return seedCommunity;
    }

    function saveCommunityPosts(posts) {
        localStorage.setItem('cit_community_posts', JSON.stringify(posts));
        window.dispatchEvent(new CustomEvent('cit:communityUpdated'));
    }

    function getStoredNavLabels() {
        const local = localStorage.getItem('cit_nav_labels');
        let labels = null;
        if (local) {
            try { labels = JSON.parse(local); } catch (e) { console.error(e); }
        }
        if (!labels) {
            labels = {
                inicio: { es: 'Inicio', en: 'Home', icon: 'fa-compass' },
                blog: { es: 'Blog', en: 'Blog', icon: 'fa-newspaper' },
                entrevistas: { es: 'Entrevistas', en: 'Interviews', icon: 'fa-microphone-lines' },
                ciborg: { es: 'La Mente del Cíborg', en: 'The Cyborg Mind', icon: 'fa-microchip' },
                biblioteca: { es: 'Biblioteca', en: 'Library', icon: 'fa-book-bookmark' },
                newsletter: { es: 'Newsletter', en: 'Newsletter', icon: 'fa-paper-plane' },
                somos: { es: 'Editorial', en: 'Editorial', icon: 'fa-feather-pointed' },
                servicios: { es: 'Servicios', en: 'Services', icon: 'fa-briefcase' },
                cursos: { es: 'Cursos', en: 'Courses', icon: 'fa-graduation-cap' },
                comunidad: { es: 'Comunidad', en: 'Community', icon: 'fa-comments' }
            };
        } else {
            // Migración garantizada: Somos -> Editorial y Servicios y tarifas -> Servicios
            if (labels.somos && labels.somos.es === 'Somos') {
                labels.somos = { es: 'Editorial', en: 'Editorial', icon: 'fa-feather-pointed' };
            }
            if (labels.servicios && labels.servicios.es.includes('tarifas')) {
                labels.servicios = { es: 'Servicios', en: 'Services', icon: 'fa-briefcase' };
            }
        }
        localStorage.setItem('cit_nav_labels', JSON.stringify(labels));
        return labels;
    }

    function saveNavLabels(labels) {
        localStorage.setItem('cit_nav_labels', JSON.stringify(labels));
        window.dispatchEvent(new CustomEvent('cit:navUpdated', { detail: labels }));
    }

    // --- CONTROLADOR GATEKEEPER & SEGURIDAD ---
    function initGatekeeper() {
        const pinInput = document.getElementById('gatekeeperPinInput');
        const submitBtn = document.getElementById('gatekeeperSubmitBtn');
        const keypadBtns = document.querySelectorAll('.keypad-btn');

        if (pinInput) {
            pinInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    attemptLogin();
                }
            });
            pinInput.addEventListener('input', function (e) {
                adminState.enteredPin = e.target.value;
                updatePinDots();
            });
        }

        if (submitBtn) {
            submitBtn.addEventListener('click', attemptLogin);
        }

        keypadBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                const val = this.dataset.val;
                if (!val) return;
                if (val === 'clear') {
                    adminState.enteredPin = '';
                } else if (val === 'backspace') {
                    adminState.enteredPin = adminState.enteredPin.slice(0, -1);
                } else {
                    if (adminState.enteredPin.length < 8) {
                        adminState.enteredPin += val;
                    }
                }
                if (pinInput) pinInput.value = adminState.enteredPin;
                updatePinDots();
            });
        });
    }

    function updatePinDots() {
        const dots = document.querySelectorAll('.pin-dot');
        dots.forEach((dot, index) => {
            if (index < adminState.enteredPin.length) {
                dot.classList.add('filled');
            } else {
                dot.classList.remove('filled');
            }
        });
    }

    function attemptLogin() {
        const card = document.querySelector('.gatekeeper-card');
        const errorMsg = document.getElementById('gatekeeperErrorMsg');
        const pin = adminState.enteredPin.trim();

        if (pin === adminState.masterPin) {
            adminState.authenticated = true;
            sessionStorage.setItem('cit_admin_authenticated', 'true');
            if (errorMsg) errorMsg.style.display = 'none';
            showSanctuaryToast('Acceso concedido al Panel de Administrador', 'success');
            renderSanctuaryViews();
        } else {
            if (card) {
                card.classList.remove('shake');
                void card.offsetWidth; // retrigger animation
                card.classList.add('shake');
            }
            if (errorMsg) {
                errorMsg.style.display = 'flex';
                errorMsg.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Clave maestra incorrecta. Inténtalo de nuevo.';
            }
            adminState.enteredPin = '';
            const pinInput = document.getElementById('gatekeeperPinInput');
            if (pinInput) pinInput.value = '';
            updatePinDots();
        }
    }

    function logoutAdmin() {
        adminState.authenticated = false;
        sessionStorage.removeItem('cit_admin_authenticated');
        adminState.enteredPin = '';
        const pinInput = document.getElementById('gatekeeperPinInput');
        if (pinInput) pinInput.value = '';
        updatePinDots();
        renderSanctuaryViews();
        showSanctuaryToast('Sesión de administrador cerrada con éxito', 'info');
    }

    // --- RENDERIZADOR GENERAL DE VISTAS SANCTUARY ---
    function renderSanctuaryViews() {
        const gatekeeperView = document.getElementById('sanctuaryGatekeeperView');
        const dashboardView = document.getElementById('sanctuaryDashboardView');

        if (!adminState.authenticated) {
            if (gatekeeperView) gatekeeperView.style.display = 'flex';
            if (dashboardView) dashboardView.style.display = 'none';
            return;
        }

        if (gatekeeperView) gatekeeperView.style.display = 'none';
        if (dashboardView) dashboardView.style.display = 'flex';

        updateModerationBadges();
        switchSanctuarySection(adminState.currentSection);
    }

    function switchSanctuarySection(sectionId) {
        adminState.currentSection = sectionId;

        // Activar botón del sidebar
        document.querySelectorAll('.sidebar-nav-btn').forEach(btn => {
            if (btn.dataset.section === sectionId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Mostrar sección correspondiente
        document.querySelectorAll('.sanctuary-section').forEach(sec => {
            if (sec.id === `section-${sectionId}`) {
                sec.classList.add('active');
            } else {
                sec.classList.remove('active');
            }
        });

        // Cargar vista específica
        if (sectionId === 'articulos') renderArticlesTable();
        if (sectionId === 'comunidad') renderCommunityTable();
        if (sectionId === 'menu') renderMenuEditor();
        if (sectionId === 'multimedia') renderMultimediaView();
        if (sectionId === 'servicios') renderServicesAdminView();
        if (sectionId === 'cursos') renderCoursesAdminView();
    }

    // --- GESTOR DE ARTÍCULOS / CONTENIDOS ---
    function renderArticlesTable() {
        const tbody = document.getElementById('articlesTableBody');
        if (!tbody) return;

        const posts = getStoredBlogPosts();
        const filter = adminState.articleFilter;
        const search = adminState.articleSearch.toLowerCase();

        const filtered = posts.filter(post => {
            const matchesFilter = (filter === 'todos') ||
                                  (filter === 'publicado' && post.status !== 'borrador') ||
                                  (filter === 'borrador' && post.status === 'borrador') ||
                                  (filter === 'destacado' && post.featured);
            
            const titleEs = (post.title && post.title.es) ? post.title.es.toLowerCase() : '';
            const titleEn = (post.title && post.title.en) ? post.title.en.toLowerCase() : '';
            const author = (post.author || '').toLowerCase();
            const matchesSearch = !search || titleEs.includes(search) || titleEn.includes(search) || author.includes(search);

            return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; padding:3rem 1rem; color:var(--sanctuary-text-muted);">
                        <i class="fa-solid fa-feather" style="font-size:2rem; margin-bottom:0.75rem; color:var(--sanctuary-gold); opacity:0.6; display:block;"></i>
                        No se encontraron artículos con los criterios seleccionados.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = filtered.map(p => {
            const status = p.status || 'publicado';
            const badgeClass = p.featured ? 'destacado' : (status === 'borrador' ? 'borrador' : 'publicado');
            const badgeText = p.featured ? 'Destacado' : (status === 'borrador' ? 'Borrador' : 'Publicado');
            const title = (p.title && p.title.es) ? p.title.es : (typeof p.title === 'string' ? p.title : 'Sin título');
            const cat = (p.categoryName && p.categoryName.es) ? p.categoryName.es : p.category;

            return `
                <tr>
                    <td>
                        <div class="table-article-preview">
                            <img src="${p.img || 'assets/patagonia_expedition.jpg'}" alt="${title}" class="table-thumb-img">
                            <div class="table-article-info">
                                <strong>${title}</strong>
                                <span><i class="fa-solid fa-tag text-yellow"></i> ${cat || 'General'}</span>
                            </div>
                        </div>
                    </td>
                    <td>${p.author || 'Equipo Editorial'}</td>
                    <td>${p.date || '2026'}</td>
                    <td><span class="badge-status ${badgeClass}"><i class="fa-solid fa-circle" style="font-size:0.5rem;"></i> ${badgeText}</span></td>
                    <td>${p.readTime || '8 min'}</td>
                    <td>
                        <div class="table-actions">
                            <button class="btn-icon-action" onclick="window.adminSanctuary.openArticleEditor('${p.id}')" title="Editar Artículo">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button class="btn-icon-action" onclick="window.adminSanctuary.toggleArticleStatus('${p.id}')" title="Cambiar Estado (Publicar / Borrador)">
                                <i class="fa-solid fa-repeat"></i>
                            </button>
                            <button class="btn-icon-action delete" onclick="window.adminSanctuary.deleteArticle('${p.id}')" title="Eliminar">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function openArticleEditor(articleId) {
        const modal = document.getElementById('articleEditModal');
        if (!modal) return;

        const posts = getStoredBlogPosts();
        const article = articleId ? posts.find(p => p.id === articleId) : null;
        adminState.editingArticle = article || null;
        adminState.temporaryGallery = (article && article.gallery) ? [...article.gallery] : [];

        // Llenar campos
        document.getElementById('editModalHeading').innerText = article ? 'Editar Artículo' : 'Nuevo Artículo';
        document.getElementById('editArticleId').value = article ? article.id : '';
        document.getElementById('editTitleEs').value = article && article.title ? (article.title.es || article.title) : '';
        document.getElementById('editTitleEn').value = article && article.title ? (article.title.en || '') : '';
        document.getElementById('editCategory').value = article ? (article.category || 'territorios') : 'territorios';
        document.getElementById('editCategoryNameEs').value = article && article.categoryName ? (article.categoryName.es || '') : 'ECOLOGÍA & TERRITORIOS';
        document.getElementById('editAuthor').value = article ? (article.author || '') : 'Daniel Santander Urrutia';
        document.getElementById('editDate').value = article ? (article.date || '') : new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
        document.getElementById('editReadTime').value = article ? (article.readTime || '') : '10 min lectura';
        document.getElementById('editStatus').value = article ? (article.status || 'publicado') : 'publicado';
        document.getElementById('editFeatured').checked = article ? !!article.featured : false;
        document.getElementById('editAudioUrl').value = article ? (article.audioUrl || '') : '';
        document.getElementById('editAuthorQuote').value = article ? (article.quote || '') : '';
        document.getElementById('editCoverUrl').value = article ? (article.img || '') : 'assets/patagonia_expedition.jpg';

        // Contenidos
        document.getElementById('editExcerptEs').value = article && article.excerpt ? (article.excerpt.es || article.excerpt) : '';
        document.getElementById('editContentEs').value = article && article.content ? (article.content.es || article.content) : '';

        // Actualizar previsualización de portada y galería
        updateCoverPreview(document.getElementById('editCoverUrl').value);
        renderGalleryPreview();

        modal.classList.add('active');
    }

    function saveArticleFromModal() {
        const id = document.getElementById('editArticleId').value || 'blog-' + Date.now();
        const titleEs = document.getElementById('editTitleEs').value.trim();
        const titleEn = document.getElementById('editTitleEn').value.trim() || titleEs;
        const category = document.getElementById('editCategory').value;
        const categoryNameEs = document.getElementById('editCategoryNameEs').value.trim() || 'CIENCIA & TERRITORIO';
        const author = document.getElementById('editAuthor').value.trim() || 'Equipo Ciencia i Territorio';
        const date = document.getElementById('editDate').value.trim();
        const readTime = document.getElementById('editReadTime').value.trim() || '8 min lectura';
        const status = document.getElementById('editStatus').value;
        const featured = document.getElementById('editFeatured').checked;
        const audioUrl = document.getElementById('editAudioUrl').value.trim();
        const authorQuote = document.getElementById('editAuthorQuote').value.trim();
        const coverImg = document.getElementById('editCoverUrl').value.trim() || 'assets/patagonia_expedition.jpg';
        const excerptEs = document.getElementById('editExcerptEs').value.trim();
        const contentEs = document.getElementById('editContentEs').value.trim();

        if (!titleEs) {
            alert('Por favor ingresa al menos el título en español del artículo.');
            return;
        }

        const newPost = {
            id: id,
            category: category,
            categoryName: { es: categoryNameEs, en: categoryNameEs },
            tagClass: 'yellow-tag',
            title: { es: titleEs, en: titleEn },
            author: author,
            authorAvatar: 'assets/daniel.jpg',
            date: date,
            readTime: readTime,
            status: status,
            featured: featured,
            audioUrl: audioUrl,
            quote: authorQuote,
            img: coverImg,
            gallery: adminState.temporaryGallery,
            excerpt: { es: excerptEs, en: excerptEs },
            content: { es: contentEs, en: contentEs }
        };

        const posts = getStoredBlogPosts();
        const existingIndex = posts.findIndex(p => p.id === id);

        if (existingIndex >= 0) {
            posts[existingIndex] = newPost;
            showSanctuaryToast('Artículo actualizado correctamente', 'success');
        } else {
            posts.unshift(newPost);
            showSanctuaryToast('Nuevo artículo publicado con éxito', 'success');
        }

        saveBlogPosts(posts);
        closeArticleEditModal();
        renderArticlesTable();
    }

    function toggleArticleStatus(articleId) {
        const posts = getStoredBlogPosts();
        const post = posts.find(p => p.id === articleId);
        if (!post) return;
        post.status = (post.status === 'borrador') ? 'publicado' : 'borrador';
        saveBlogPosts(posts);
        renderArticlesTable();
        showSanctuaryToast(`Estado cambiado a: ${post.status.toUpperCase()}`, 'info');
    }

    function deleteArticle(articleId) {
        if (!confirm('¿Estás seguro de eliminar este artículo? Esta acción no se puede deshacer.')) return;
        let posts = getStoredBlogPosts();
        posts = posts.filter(p => p.id !== articleId);
        saveBlogPosts(posts);
        renderArticlesTable();
        showSanctuaryToast('Artículo eliminado', 'info');
    }

    function closeArticleEditModal() {
        const modal = document.getElementById('articleEditModal');
        if (modal) modal.classList.remove('active');
        adminState.editingArticle = null;
        adminState.temporaryGallery = [];
    }

    // --- GESTIÓN DE FOTOGRAFÍAS Y MULTIMEDIA (FILEREADER BASE64 + GALERÍA) ---
    function handleCoverFileUpload(fileInput) {
        if (!fileInput.files || !fileInput.files[0]) return;
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const base64 = e.target.result;
            document.getElementById('editCoverUrl').value = base64;
            updateCoverPreview(base64);
            showSanctuaryToast('Imagen cargada localmente y convertida con éxito', 'success');
        };

        reader.readAsDataURL(file);
    }

    function updateCoverPreview(src) {
        const img = document.getElementById('editCoverPreviewImg');
        const box = document.getElementById('editCoverPreviewBox');
        if (img && box) {
            if (src) {
                img.src = src;
                box.style.display = 'block';
            } else {
                box.style.display = 'none';
            }
        }
    }

    function handleGalleryFileUpload(fileInput) {
        if (!fileInput.files || !fileInput.files[0]) return;
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            const base64 = e.target.result;
            const caption = prompt('Ingresa un pie de foto o descripción para esta imagen:') || 'Fotografía de investigación territorial';
            adminState.temporaryGallery.push({
                url: base64,
                caption: caption,
                id: 'gal_' + Date.now()
            });
            renderGalleryPreview();
            showSanctuaryToast('Foto agregada a la galería', 'success');
        };

        reader.readAsDataURL(file);
        fileInput.value = ''; // reset
    }

    function addGalleryPhotoByUrl() {
        const url = prompt('Ingresa la URL de la imagen para la galería:');
        if (!url || !url.trim()) return;
        const caption = prompt('Ingresa un pie de foto o descripción:') || 'Fotografía territorial';
        adminState.temporaryGallery.push({
            url: url.trim(),
            caption: caption,
            id: 'gal_' + Date.now()
        });
        renderGalleryPreview();
        showSanctuaryToast('Foto agregada a la galería', 'success');
    }

    function renderGalleryPreview() {
        const container = document.getElementById('editGalleryGrid');
        if (!container) return;

        if (adminState.temporaryGallery.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; padding: 1.5rem; text-align:center; color:var(--sanctuary-text-dim); border:1px dashed var(--sanctuary-border); border-radius:var(--sanctuary-radius-md);">
                    No hay imágenes complementarias en la galería de este artículo.
                </div>
            `;
            return;
        }

        container.innerHTML = adminState.temporaryGallery.map((img, idx) => `
            <div class="gallery-card">
                <img src="${img.url}" alt="${img.caption}" class="gallery-card-img">
                <div class="gallery-card-caption" title="${img.caption}">${img.caption}</div>
                <div class="gallery-card-actions">
                    <button type="button" class="gallery-action-btn" onclick="window.adminSanctuary.setGalleryAsCover(${idx})" title="Fijar como portada">
                        <i class="fa-solid fa-star"></i>
                    </button>
                    <button type="button" class="gallery-action-btn" onclick="window.adminSanctuary.moveGalleryPhoto(${idx}, -1)" title="Mover a la izquierda">
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>
                    <button type="button" class="gallery-action-btn" onclick="window.adminSanctuary.moveGalleryPhoto(${idx}, 1)" title="Mover a la derecha">
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                    <button type="button" class="gallery-action-btn btn-trash" onclick="window.adminSanctuary.removeGalleryPhoto(${idx})" title="Eliminar">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    function setGalleryAsCover(index) {
        const photo = adminState.temporaryGallery[index];
        if (!photo) return;
        document.getElementById('editCoverUrl').value = photo.url;
        updateCoverPreview(photo.url);
        showSanctuaryToast('Imagen fijada como portada principal', 'info');
    }

    function moveGalleryPhoto(index, direction) {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= adminState.temporaryGallery.length) return;
        const temp = adminState.temporaryGallery[index];
        adminState.temporaryGallery[index] = adminState.temporaryGallery[targetIndex];
        adminState.temporaryGallery[targetIndex] = temp;
        renderGalleryPreview();
    }

    function removeGalleryPhoto(index) {
        adminState.temporaryGallery.splice(index, 1);
        renderGalleryPreview();
    }

    // --- BARRA DE HERRAMIENTAS DE FORMATO (RICH TEXT / MARKDOWN TOOLBAR) ---
    function insertFormatting(prefix, suffix) {
        const textarea = document.getElementById('editContentEs');
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const selected = text.substring(start, end);

        const replacement = prefix + (selected || 'texto') + (suffix || '');
        textarea.value = text.substring(0, start) + replacement + text.substring(end);
        textarea.focus();
        textarea.selectionStart = start + prefix.length;
        textarea.selectionEnd = start + prefix.length + (selected ? selected.length : 5);
    }

    function insertFigureBlock() {
        const url = prompt('Ingresa la URL o ruta de la figura:') || 'assets/patagonia.jpg';
        const caption = prompt('Ingresa el pie de figura:') || 'Figura 1: Muestreo territorial participativo.';
        const block = `\n<div class="article-inline-figure">\n    <img src="${url}" alt="${caption}">\n    <div class="article-inline-caption">\n        <i class="fa-solid fa-circle-info text-cyan"></i> ${caption}\n    </div>\n</div>\n`;
        insertFormatting(block, '');
    }

    // --- MODERACIÓN DE LA COMUNIDAD VIRTUAL ---
    function updateModerationBadges() {
        const community = getStoredCommunityPosts();
        const pendingCount = community.filter(p => p.status === 'pendiente').length;

        const badge = document.getElementById('sidebarCommunityBadge');
        if (badge) {
            badge.innerText = pendingCount;
            badge.style.display = pendingCount > 0 ? 'inline-block' : 'none';
        }
    }

    function renderCommunityTable() {
        const container = document.getElementById('communityModerationContainer');
        if (!container) return;

        const posts = getStoredCommunityPosts();
        const filter = adminState.communityFilter;
        const search = adminState.communitySearch.toLowerCase();

        const filtered = posts.filter(p => {
            const matchesFilter = (filter === 'todos') || (p.status === filter);
            const matchesSearch = !search ||
                                  (p.title || '').toLowerCase().includes(search) ||
                                  (p.author || '').toLowerCase().includes(search) ||
                                  (p.summary || '').toLowerCase().includes(search);
            return matchesFilter && matchesSearch;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="background:var(--sanctuary-surface); border:1px solid var(--sanctuary-border); border-radius:var(--sanctuary-radius-lg); padding:3.5rem 1rem; text-align:center; color:var(--sanctuary-text-muted);">
                    <i class="fa-solid fa-inbox" style="font-size:2.5rem; margin-bottom:1rem; color:var(--sanctuary-gold); opacity:0.6; display:block;"></i>
                    No hay publicaciones de la comunidad en esta bandeja.
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(item => `
            <div class="moderation-card">
                <img src="${item.img || 'assets/patagonia.jpg'}" alt="${item.title}" class="moderation-card-photo">
                <div class="moderation-card-content">
                    <div class="moderation-meta">
                        <span><i class="fa-solid fa-user text-yellow"></i> <strong>${item.author}</strong></span>
                        <span>•</span>
                        <span><i class="fa-solid fa-tag"></i> ${item.category}</span>
                        <span>•</span>
                        <span><i class="fa-regular fa-calendar"></i> ${item.date}</span>
                        <span class="badge-status ${item.status}" style="margin-left:auto;">${item.status.toUpperCase()}</span>
                    </div>
                    <h3 class="moderation-title">${item.title}</h3>
                    <p class="moderation-excerpt">${item.summary}</p>
                    
                    ${item.docLink ? `
                        <div>
                            <a href="${item.docLink}" target="_blank" rel="noopener" class="moderation-link-thesis">
                                <i class="fa-solid fa-file-pdf"></i> Ver Documento / Tesis Adjunta <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.75rem;"></i>
                            </a>
                        </div>
                    ` : ''}

                    <div class="moderation-actions">
                        ${item.status !== 'aprobado' ? `
                            <button class="sanctuary-btn-pill btn-gold" onclick="window.adminSanctuary.setCommunityStatus('${item.id}', 'aprobado')">
                                <i class="fa-solid fa-check"></i> Aprobar y Publicar
                            </button>
                        ` : `
                            <button class="sanctuary-btn-pill" onclick="window.adminSanctuary.setCommunityStatus('${item.id}', 'pendiente')">
                                <i class="fa-solid fa-rotate-left"></i> Volver a Pendiente
                            </button>
                        `}
                        ${item.status !== 'rechazado' ? `
                            <button class="sanctuary-btn-pill btn-red" onclick="window.adminSanctuary.setCommunityStatus('${item.id}', 'rechazado')">
                                <i class="fa-solid fa-xmark"></i> Rechazar
                            </button>
                        ` : ''}
                        <button class="btn-icon-action delete" onclick="window.adminSanctuary.deleteCommunityPost('${item.id}')" title="Eliminar definitivamente" style="margin-left:auto;">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function setCommunityStatus(postId, newStatus) {
        const posts = getStoredCommunityPosts();
        const item = posts.find(p => p.id === postId);
        if (!item) return;
        item.status = newStatus;
        saveCommunityPosts(posts);
        updateModerationBadges();
        renderCommunityTable();
        showSanctuaryToast(`Aporte de comunidad marcado como: ${newStatus.toUpperCase()}`, 'success');
    }

    function deleteCommunityPost(postId) {
        if (!confirm('¿Deseas eliminar este aporte de la comunidad?')) return;
        let posts = getStoredCommunityPosts();
        posts = posts.filter(p => p.id !== postId);
        saveCommunityPosts(posts);
        updateModerationBadges();
        renderCommunityTable();
        showSanctuaryToast('Aporte eliminado', 'info');
    }

    // --- GESTOR DE MENÚS Y ARQUITECTURA DE INFORMACIÓN ---
    function renderMenuEditor() {
        const container = document.getElementById('menuEditorGrid');
        if (!container) return;

        const navLabels = getStoredNavLabels();
        const keys = Object.keys(navLabels);

        container.innerHTML = keys.map(k => {
            const item = navLabels[k];
            return `
                <div class="menu-item-row" data-key="${k}">
                    <span class="menu-item-key">#${k}</span>
                    <div>
                        <label class="form-label">Nombre (Español)</label>
                        <input type="text" class="form-input menu-input-es" value="${item.es || ''}">
                    </div>
                    <div>
                        <label class="form-label">Nombre (Inglés)</label>
                        <input type="text" class="form-input menu-input-en" value="${item.en || ''}">
                    </div>
                    <div>
                        <label class="form-label">Ícono FontAwesome</label>
                        <input type="text" class="form-input menu-input-icon" value="${item.icon || 'fa-compass'}">
                    </div>
                    <div style="text-align:center;">
                        <i class="fa-solid ${item.icon || 'fa-compass'} text-yellow" style="font-size:1.4rem;"></i>
                    </div>
                </div>
            `;
        }).join('');
    }

    function saveMenuLabels() {
        const rows = document.querySelectorAll('.menu-item-row');
        const updated = {};

        rows.forEach(row => {
            const key = row.dataset.key;
            const es = row.querySelector('.menu-input-es').value.trim();
            const en = row.querySelector('.menu-input-en').value.trim();
            const icon = row.querySelector('.menu-input-icon').value.trim();
            updated[key] = { es: es || key, en: en || key, icon: icon || 'fa-compass' };
        });

        saveNavLabels(updated);
        showSanctuaryToast('Nombres de navegación actualizados en toda la app', 'success');
    }

    // --- GESTIÓN DE SERVICIOS (MONETIZACIÓN) Y CURSOS ---
    function getStoredServices() {
        const local = localStorage.getItem('cit_services');
        if (local) {
            try { 
                const parsed = JSON.parse(local);
                if (parsed && parsed.length && parsed[0].title.includes('Storytelling')) {
                    return parsed;
                }
            } catch (e) { console.error(e); }
        }
        const defaultServices = [
            {
                id: 'serv-1',
                title: 'Asesoría Comunicacional Científica & Storytelling',
                tag: 'COMUNICACIÓN ESTRATÉGICA',
                price: 'Planes a medida para Proyectos / Centros',
                desc: 'Acompañamos a facultades, centros de investigación, ONG y colectivos a traducir investigaciones complejas en relatos de alto impacto público, libres de tecnicismos inaccesibles.',
                features: ['Diseño de estrategias de divulgación y vinculación', 'Notas de prensa y relacionamiento con medios', 'Entrenamiento de vocerías y entrevistas para investigadores']
            },
            {
                id: 'serv-2',
                title: 'Talleres Prácticos & Capacitación en Divulgación',
                tag: 'FORMACIÓN & LABORATORIOS',
                price: 'Aranceles solidarios / Colectivos',
                desc: 'Talleres modulares presenciales y online orientados a estudiantes, académicos y activistas territoriales para comunicar la ciencia con impacto.',
                features: ['Taller: "Cómo contar tu paper a la ciudadanía"', 'Taller de Mapeo Territorial y Datos Abiertos', 'Storytelling científico y creación de contenidos para redes']
            },
            {
                id: 'serv-3',
                title: 'Elaboración & Diseño Editorial de Informes Técnicos',
                tag: 'EDICIÓN & DISEÑO GRÁFICO',
                price: 'Cotización según extensión y formato',
                desc: 'Maquetación profesional, redacción amena e infografías científicas para transformar informes densos en publicaciones que cautivan a la comunidad y autoridades.',
                features: ['Diseño editorial de policy briefs y reportes anuales', 'Infografías, mapas temáticos e ilustraciones', 'Corrección de estilo científica y resúmenes ejecutivos']
            },
            {
                id: 'serv-4',
                title: 'Montaje de Portales Web & Sistemas de Divulgación',
                tag: 'PLATAFORMAS DIGITALES',
                price: 'Implementación completa llave en mano',
                desc: 'Desarrollamos y montamos sitios web completos para instituciones, revistas o proyectos (con la misma calidad editorial que Ciencia i Territorio).',
                features: ['Plataformas web rápidas, modernas y autoadministrables', 'Módulos de revistas, bibliotecas de tesis y boletines', 'Sin costos ocultos ni mensualidades de plataformas cerradas']
            },
            {
                id: 'serv-5',
                title: 'Producción Audiovisual, Micro-Documentales & Podcasts',
                tag: 'MULTIMEDIA CIENTÍFICO',
                price: 'Por episodio o cápsula',
                desc: 'Guionización con rigor científico, grabación, edición de sonido y video para proyectar investigaciones en redes sociales, podcasts y ferias científicas.',
                features: ['Guiones divulgativos basados en evidencia', 'Cápsulas de video explicativas para redes sociales', 'Postproducción de audio y diseño sonoro para podcasts']
            },
            {
                id: 'serv-6',
                title: 'Acompañamiento a Colectivos & Ciencia Ciudadana',
                tag: 'VINCULACIÓN TERRITORIAL',
                price: 'Tarifa preferencial / Fondo Pro-Bono',
                desc: 'Metodologías para que juntas de vecinos, colectivos costeros o asambleas puedan sistematizar sus monitoreos de terreno y presentarlos con validez técnica ante municipios.',
                features: ['Protocolos accesibles de levantamiento de datos', 'Elaboración de diagnósticos comunitarios claros', 'Estrategias de visibilización ante prensa y autoridades']
            }
        ];
        localStorage.setItem('cit_services', JSON.stringify(defaultServices));
        return defaultServices;
    }

    function renderServicesAdminView() {
        const container = document.getElementById('servicesAdminContainer');
        if (!container) return;
        const services = getStoredServices();

        container.innerHTML = services.map(s => `
            <div style="background:var(--sanctuary-surface); border:1px solid var(--sanctuary-border); border-radius:var(--sanctuary-radius-md); padding:1.25rem; margin-bottom:1rem;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.5rem;">
                    <div>
                        <span class="badge-status publicado">${s.tag}</span>
                        <h3 style="font-family:var(--sanctuary-font-heading); font-size:1.15rem; color:#ffffff; margin-top:0.4rem;">${s.title}</h3>
                    </div>
                    <span style="color:var(--sanctuary-gold); font-weight:700; font-size:0.95rem;">${s.price}</span>
                </div>
                <p style="font-size:0.9rem; color:var(--sanctuary-text-muted); line-height:1.6; margin-bottom:0.75rem;">${s.desc}</p>
                <ul style="padding-left:1.2rem; font-size:0.85rem; color:var(--sanctuary-text-dim);">
                    ${s.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    }

    function getStoredCourses() {
        const local = localStorage.getItem('cit_courses');
        if (local) {
            try { 
                const parsed = JSON.parse(local);
                if (parsed && parsed.length >= 8) {
                    return parsed;
                }
            } catch (e) { console.error(e); }
        }
        const defaultCourses = [
            // DANIEL SANTANDER URRUTIA (Geofísica, Glaciología, Hidrología)
            {
                id: 'cur-1',
                title: 'Introducción al Monitoreo Comunitario de Aguas y Cuencas Hidrográficas',
                type: 'gratis',
                level: 'Iniciación Comunitaria',
                duration: '4 semanas (16 horas)',
                instructor: 'Daniel Santander Urrutia (Geofísico U. Chile / CAU Kiel)',
                desc: 'Fundamentos de hidrología territorial, toma de muestras participativa y lectura de parámetros físico-químicos sin costo.',
                img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-2',
                title: 'Geofísica Aplicada con Python, Satélites Sentinel y QGIS',
                type: 'pagado',
                price: '$85.000 CLP (Becas disponibles)',
                level: 'Especialización Técnica',
                duration: '8 semanas (40 horas)',
                instructor: 'Daniel Santander Urrutia (Geofísico U. Chile / CAU Kiel)',
                desc: 'Procesamiento de bandas multiespectrales, teledetección de cambios de cobertura vegetal y modelación de retroceso glaciar en Python.',
                img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-web-1',
                title: 'Webinar En Vivo: Sensores Abiertos y Monitoreo Glaciar en la Patagonia',
                type: 'webinar',
                price: '100% Gratuito en Vivo',
                level: 'Clase Abierta & Streaming',
                duration: '2 horas (En Vivo)',
                instructor: 'Daniel Santander Urrutia',
                desc: 'Montaje paso a paso de estaciones hidrométricas de bajo costo con microcontroladores ESP32 y sensores ultrasónicos para cuencas australes.',
                img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
            },

            // NICOLÁS ARRAÑO MORENO (Historia, Archivos Socioambientales, Conflictos)
            {
                id: 'cur-3',
                title: 'Archivos Populares e Historia Socioambiental del Agua en Chile',
                type: 'gratis',
                level: 'Historia & Ciudadanía',
                duration: '3 semanas (12 horas)',
                instructor: 'Nicolás Arraño Moreno (Historiador U. Chile / USACH)',
                desc: 'Reconstrucción de la memoria hídrica popular y archivo comunitario frente a la privatización y despojo de cuencas en Chile central.',
                img: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-4',
                title: 'Metodologías de Investigación Histórica Territorial y Fuentes Orales',
                type: 'pagado',
                price: '$65.000 CLP',
                level: 'Especialización Metodológica',
                duration: '6 semanas (30 horas)',
                instructor: 'Nicolás Arraño Moreno (Historiador U. Chile / USACH)',
                desc: 'Técnicas de historia oral en comunidades campesinas e indígenas, cruce de expedientes agrarios y cartografía histórica en QGIS.',
                img: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-web-2',
                title: 'Webinar Magistral: De la Hacienda al Extractivismo: Trayectoria Histórica del Territorio',
                type: 'webinar',
                price: '100% Gratuito en Vivo',
                level: 'Magistral Abierto',
                duration: '2 horas (En Vivo)',
                instructor: 'Nicolás Arraño Moreno',
                desc: 'Genealogía crítica de la propiedad de la tierra y los bienes comunes naturales en Chile desde el siglo XIX hasta la actualidad.',
                img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80'
            },

            // RIENZI FIGUEROA V. (Periodismo Científico, Epistemologías del Sur, Sci-Hub)
            {
                id: 'cur-5',
                title: 'Periodismo Científico Comunitario y Divulgación sin Dogmas',
                type: 'gratis',
                level: 'Comunicación Crítica',
                duration: '4 semanas (16 horas)',
                instructor: 'Rienzi Figueroa V. (Periodista Científico)',
                desc: 'Herramientas para traducir papers técnicos en relatos divulgativos con pertinencia social, ética y rigor periodístico.',
                img: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-6',
                title: 'Taller Editorial: Cómo Escribir y Publicar Artículos de Alto Impacto',
                type: 'pagado',
                price: '$60.000 CLP',
                level: 'Taller Práctico Intensivo',
                duration: '5 semanas (25 horas)',
                instructor: 'Rienzi Figueroa V. (Periodista Científico)',
                desc: 'Estructuración de textos de divulgación, creación de titulares honestos, storytelling visual y estrategias de inserción en prensa.',
                img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-web-3',
                title: 'Webinar Abierto: Sci-Hub, Conocimiento Libre y Desobediencia Epistémica',
                type: 'webinar',
                price: '100% Gratuito en Vivo',
                level: 'Debate Internacional',
                duration: '1.5 horas (En Vivo)',
                instructor: 'Rienzi Figueroa V.',
                desc: 'El negocio billonario de las editoriales académicas, las licencias abiertas y las vías de reapropiación del conocimiento en América Latina.',
                img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'
            },

            // DRA. SOFÍA ALARCÓN (Oceanografía, Microplásticos, Ecosistemas Costeros)
            {
                id: 'cur-7',
                title: 'Identificación y Espectrometría Abierta de Microplásticos en Costas',
                type: 'pagado',
                price: '$75.000 CLP',
                level: 'Especialización de Laboratorio',
                duration: '6 semanas (30 horas)',
                instructor: 'Dra. Sofía Alarcón (Bióloga Marina)',
                desc: 'Protocolos de aislamiento de polímeros sintéticos en sedimentos intermareales, fluorescencia y bibliotecas espectrales abiertas.',
                img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
            },
            {
                id: 'cur-web-4',
                title: 'Webinar Abierto: Estado del Mar Austral: Acidificación, Plásticos y Biodiversidad',
                type: 'webinar',
                price: '100% Gratuito en Vivo',
                level: 'Divulgación Marina',
                duration: '2 horas (En Vivo)',
                instructor: 'Dra. Sofía Alarcón',
                desc: 'Diagnóstico ecológico actual de los fiordos patagónicos frente al escape de salmónidos y la contaminación marina emergente.',
                img: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80'
            }
        ];
        localStorage.setItem('cit_courses', JSON.stringify(defaultCourses));
        return defaultCourses;
    }

    function renderCoursesAdminView() {
        const container = document.getElementById('coursesAdminContainer');
        if (!container) return;
        const courses = getStoredCourses();

        container.innerHTML = courses.map(c => `
            <div style="background:var(--sanctuary-surface); border:1px solid var(--sanctuary-border); border-radius:var(--sanctuary-radius-md); padding:1.25rem; margin-bottom:1rem; display:flex; gap:1.25rem; align-items:center;">
                <img src="${c.img}" style="width:110px; height:80px; object-fit:cover; border-radius:6px;" alt="${c.title}">
                <div style="flex:1;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span class="badge-status ${c.type === 'gratis' ? 'publicado' : 'destacado'}">${c.type.toUpperCase()}</span>
                        <span style="font-size:0.85rem; color:var(--sanctuary-gold);">${c.duration}</span>
                    </div>
                    <h3 style="font-family:var(--sanctuary-font-heading); font-size:1.1rem; color:#ffffff; margin:0.3rem 0;">${c.title}</h3>
                    <p style="font-size:0.85rem; color:var(--sanctuary-text-muted);">${c.desc}</p>
                </div>
            </div>
        `).join('');
    }

    function renderMultimediaView() {
        const container = document.getElementById('multimediaGalleryContainer');
        if (!container) return;
        const posts = getStoredBlogPosts();
        const allImages = [];

        posts.forEach(p => {
            if (p.img) allImages.push({ url: p.img, title: (p.title && p.title.es) ? p.title.es : 'Portada de artículo' });
            if (p.gallery && Array.isArray(p.gallery)) {
                p.gallery.forEach(g => allImages.push({ url: g.url, title: g.caption || 'Foto de galería' }));
            }
        });

        container.innerHTML = allImages.map(img => `
            <div class="gallery-card">
                <img src="${img.url}" alt="${img.title}" class="gallery-card-img">
                <div class="gallery-card-caption">${img.title}</div>
            </div>
        `).join('');
    }

    // --- PERSISTENCIA Y COPIA DE SEGURIDAD (EXPORT / IMPORT JSON) ---
    function exportBackupJSON() {
        const backupData = {
            metadata: {
                app: 'Ciencia i Territorio',
                version: '2.0.0',
                exportDate: new Date().toISOString(),
                exportReadableDate: new Date().toLocaleString('es-ES')
            },
            blogPosts: getStoredBlogPosts(),
            communityPosts: getStoredCommunityPosts(),
            navLabels: getStoredNavLabels(),
            services: getStoredServices(),
            courses: getStoredCourses(),
            comments: JSON.parse(localStorage.getItem('cit_comments') || '{}')
        };

        const jsonString = JSON.stringify(backupData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        const now = new Date();
        const dateStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
        a.href = url;
        a.download = `ciencia_i_territorio_respaldo_${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showSanctuaryToast('Respaldo JSON descargado con éxito', 'success');
    }

    function importBackupJSON(fileInput) {
        if (!fileInput.files || !fileInput.files[0]) return;
        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function (e) {
            try {
                const data = JSON.parse(e.target.result);
                if (!data.blogPosts && !data.navLabels) {
                    throw new Error('El archivo no tiene el formato de respaldo válido de Ciencia i Territorio');
                }

                const msg = `Se encontraron:\n` +
                            `- ${data.blogPosts ? data.blogPosts.length : 0} artículos\n` +
                            `- ${data.communityPosts ? data.communityPosts.length : 0} aportes de comunidad\n` +
                            `- ${data.services ? data.services.length : 0} servicios\n` +
                            `- ${data.courses ? data.courses.length : 0} cursos\n\n` +
                            `¿Deseas restaurar esta configuración y sobreescribir los datos actuales?`;

                if (!confirm(msg)) return;

                if (data.blogPosts) saveBlogPosts(data.blogPosts);
                if (data.communityPosts) saveCommunityPosts(data.communityPosts);
                if (data.navLabels) saveNavLabels(data.navLabels);
                if (data.services) localStorage.setItem('cit_services', JSON.stringify(data.services));
                if (data.courses) localStorage.setItem('cit_courses', JSON.stringify(data.courses));
                if (data.comments) localStorage.setItem('cit_comments', JSON.stringify(data.comments));

                renderSanctuaryViews();
                showSanctuaryToast('Todos los datos fueron restaurados exitosamente', 'success');
                if (typeof window.renderAllViews === 'function') {
                    window.renderAllViews();
                }
            } catch (err) {
                alert('Error al importar el archivo JSON: ' + err.message);
            }
        };

        reader.readAsText(file);
        fileInput.value = '';
    }

    function resetToSeedData() {
        if (!confirm('ADVERTENCIA: ¿Estás seguro de restablecer todos los datos a la configuración inicial de fábrica? Todos los cambios no respaldados se perderán.')) return;
        localStorage.removeItem('cit_blog_posts');
        localStorage.removeItem('cit_community_posts');
        localStorage.removeItem('cit_nav_labels');
        localStorage.removeItem('cit_services');
        localStorage.removeItem('cit_courses');
        localStorage.removeItem('cit_comments');

        showSanctuaryToast('Datos iniciales restablecidos', 'info');
        setTimeout(() => {
            window.location.reload();
        }, 800);
    }

    function changeMasterPin() {
        const current = prompt('Ingresa tu clave maestra / PIN actual:');
        if (current !== adminState.masterPin) {
            alert('Clave actual incorrecta.');
            return;
        }
        const nuevo = prompt('Ingresa el nuevo PIN de acceso (números o clave alfanumérica):');
        if (!nuevo || nuevo.trim().length < 4) {
            alert('El nuevo PIN debe tener al menos 4 caracteres.');
            return;
        }
        adminState.masterPin = nuevo.trim();
        localStorage.setItem('cit_admin_pin', nuevo.trim());
        showSanctuaryToast('Clave maestra actualizada correctamente', 'success');
    }

    // --- SISTEMA DE TOAST NOTIFICATIONS ---
    function showSanctuaryToast(msg, type = 'info') {
        let toast = document.getElementById('sanctuaryToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'sanctuaryToast';
            toast.className = 'sanctuary-toast';
            document.body.appendChild(toast);
        }

        const iconMap = {
            success: 'fa-solid fa-circle-check text-green',
            error: 'fa-solid fa-circle-xmark text-red',
            info: 'fa-solid fa-circle-info text-yellow'
        };

        toast.className = `sanctuary-toast ${type} active`;
        toast.innerHTML = `<i class="${iconMap[type] || iconMap.info}"></i> <span>${msg}</span>`;

        setTimeout(() => {
            toast.classList.remove('active');
        }, 3200);
    }

    // --- EXPOSICIÓN PÚBLICA EN WINDOW ---
    window.adminSanctuary = {
        init: function () {
            initGatekeeper();
            renderSanctuaryViews();
        },
        openSanctuaryModal: function () {
            const modal = document.getElementById('adminSanctuaryModal');
            if (modal) {
                modal.classList.add('active');
                renderSanctuaryViews();
            }
        },
        closeSanctuaryModal: function () {
            const modal = document.getElementById('adminSanctuaryModal');
            if (modal) modal.classList.remove('active');
        },
        switchSection: switchSanctuarySection,
        logout: logoutAdmin,
        openArticleEditor: openArticleEditor,
        closeArticleEditModal: closeArticleEditModal,
        saveArticleFromModal: saveArticleFromModal,
        toggleArticleStatus: toggleArticleStatus,
        deleteArticle: deleteArticle,
        insertFormatting: insertFormatting,
        insertFigureBlock: insertFigureBlock,
        handleCoverFileUpload: handleCoverFileUpload,
        handleGalleryFileUpload: handleGalleryFileUpload,
        addGalleryPhotoByUrl: addGalleryPhotoByUrl,
        setGalleryAsCover: setGalleryAsCover,
        moveGalleryPhoto: moveGalleryPhoto,
        removeGalleryPhoto: removeGalleryPhoto,
        setCommunityStatus: setCommunityStatus,
        deleteCommunityPost: deleteCommunityPost,
        saveMenuLabels: saveMenuLabels,
        exportBackupJSON: exportBackupJSON,
        importBackupJSON: importBackupJSON,
        resetToSeedData: resetToSeedData,
        changeMasterPin: changeMasterPin,
        getStoredBlogPosts: getStoredBlogPosts,
        getStoredCommunityPosts: getStoredCommunityPosts,
        saveCommunityPosts: saveCommunityPosts,
        getStoredServices: getStoredServices,
        getStoredCourses: getStoredCourses,
        getStoredNavLabels: getStoredNavLabels
    };

    // Inicializar al cargar el DOM
    document.addEventListener('DOMContentLoaded', function () {
        window.adminSanctuary.init();

        // Atajo de teclado: Ctrl+Shift+A o Cmd+Shift+A para abrir el Santuario
        window.addEventListener('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
                e.preventDefault();
                window.adminSanctuary.openSanctuaryModal();
            }
        });
    });

})(window, document);
