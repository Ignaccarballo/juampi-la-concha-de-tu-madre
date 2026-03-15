<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PABLO AI | Demo Environment</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="background-effects">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
    </div>

    <header>
        <div class="container">
            <div class="logo">PABLO <span>AI</span></div>
            <div class="header-actions">
                <span class="status-badge">SISTEMAS ONLINE</span>
                <button class="settings-btn" onclick="toggleSettings()" title="Configurar n8n">
                    ⚙️
                </button>
            </div>
        </div>
    </header>

    <div id="settings-modal" class="modal-overlay">
        <div class="modal">
            <h3>Configuración Maestro</h3>
            <p>Ingresá la URL de tu instancia de n8n para conectar la web:</p>
            <input type="text" id="n8n-url-input" placeholder="http://localhost:5678" value="http://localhost:5678">
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="saveSettings()">Guardar</button>
                <button class="btn btn-secondary" onclick="toggleSettings()">Cerrar</button>
            </div>
        </div>
    </div>

    <main class="container">
        <section class="hero">
            <h1>Ecosistema de <span>Contenido Automatizado</span></h1>
            <p>Pablo, acá tenés la terminal de pruebas para los dos flujos de Focus Gaming News. Ingresá los datos y el sistema procesará todo el contenido en tiempo real.</p>
        </section>

        <section class="demo-grid">
            <!-- FLOW 1: SMART CLIPS -->
            <div class="card" id="card-clips">
                <div class="card-header">
                    <div class="icon">✂️</div>
                    <h3>YouTube Smart Clips</h3>
                </div>
                <p>Extrae hooks virales de entrevistas largas, genera clips 9:16 y subtitula en 3 idiomas automáticamente.</p>
                
                <div class="input-group">
                    <label>URL de YouTube (Video Largo)</label>
                    <input type="text" id="url-clips" placeholder="https://www.youtube.com/watch?v=...">
                </div>

                <button class="btn primary" onclick="runWorkflow('clips')">
                    <span class="btn-text">GENERAR CLIPS</span>
                    <div class="loading-spinner" id="spinner-clips"></div>
                </button>

                <div class="result-area" id="result-clips">
                    <p style="color: var(--accent); font-weight: 600; margin-bottom: 0.5rem;">✅ Procesamiento Iniciado</p>
                    <p style="font-size: 0.85rem;">Podés ver el avance en n8n o esperar el reporte en tu Google Drive.</p>
                </div>
            </div>

            <!-- FLOW 2: NEWS SHORTS -->
            <div class="card" id="card-news">
                <div class="card-header">
                    <div class="icon">📰</div>
                    <h3>Automated News Shorts</h3>
                </div>
                <p>Transforma noticias de tendencias en shorts con voz de IA, imágenes de stock y montaje dinámico.</p>
                
                <div class="input-group">
                    <label>Tema de la Noticia (Ej: Bitcoin, eSports)</label>
                    <input type="text" id="topic-news" placeholder="Gaming trends...">
                </div>

                <button class="btn primary" onclick="runWorkflow('news')">
                    <span class="btn-text">CREAR NEWS SHORT</span>
                    <div class="loading-spinner" id="spinner-news"></div>
                </button>

                <div class="result-area" id="result-news">
                    <p style="color: var(--accent); font-weight: 600; margin-bottom: 0.5rem;">✅ Short en camindo</p>
                    <p style="font-size: 0.85rem;">El video final se guardará directamente en la carpeta de Drive vinculada.</p>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Agencia Eva x Pablo AI. Reservado para Focus Gaming News.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
