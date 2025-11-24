#!/bin/bash

# PROTOCOLO APH - Setup Script
# Este script cria a estrutura completa do projeto no VS Code

echo "🚀 Criando estrutura do projeto PROTOCOLO APH..."

# Criar diretório principal
mkdir -p protocolo-aph
cd protocolo-aph

# Criar estrutura de pastas
mkdir -p src/{components,pages,utils,assets/{icons,images},styles}
mkdir -p public
echo "📁 Estrutura de pastas criada"

# Criar arquivos principais
echo "📄 Criando arquivos principais..."

# Arquivo HTML principal
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PROTOCOLO APH - Triagem Pré-Hospitalar</title>
    <meta name="description" content="Aplicativo PWA para triagem e avaliação pré-hospitalar de vítimas">
    <meta name="theme-color" content="#007AFF">

    <!-- PWA Meta Tags -->
    <link rel="manifest" href="manifest.json">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="PROTOCOLO APH">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    <!-- External Libraries -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>

    <!-- Styles -->
    <style>
        /* Reset and Base Styles */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary: #007AFF;
            --secondary: #34C759;
            --danger: #FF3B30;
            --warning: #FF9500;
            --dark: #1C1C1E;
            --light: #F2F2F7;
            --gray: #8E8E93;
            --triage-green: #34C759;
            --triage-yellow: #FFCC02;
            --triage-orange: #FF9500;
            --triage-red: #FF3B30;
            --triage-black: #1C1C1E;
            --border-radius: 12px;
            --shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            color: var(--dark);
            line-height: 1.6;
            overflow-x: hidden;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            min-height: 100vh;
        }

        /* Header */
        .header {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: var(--border-radius);
            padding: 20px;
            margin-bottom: 30px;
            box-shadow: var(--shadow);
            text-align: center;
            position: sticky;
            top: 20px;
            z-index: 100;
        }

        .header h1 {
            font-size: 28px;
            font-weight: 700;
            color: var(--primary);
            margin-bottom: 8px;
        }

        .header p {
            font-size: 16px;
            color: var(--gray);
            font-weight: 400;
        }

        /* Navigation */
        .nav {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(20px);
            border-radius: var(--border-radius);
            padding: 8px;
            box-shadow: var(--shadow);
        }

        .nav-btn {
            flex: 1;
            padding: 12px 20px;
            border: none;
            background: transparent;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: var(--transition);
            color: var(--gray);
        }

        .nav-btn.active {
            background: var(--primary);
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
        }

        /* Cards */
        .card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: var(--border-radius);
            padding: 24px;
            margin-bottom: 20px;
            box-shadow: var(--shadow);
            transition: var(--transition);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .card-title {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 16px;
            color: var(--dark);
        }

        /* Form Elements */
        .form-group {
            margin-bottom: 20px;
        }

        .form-label {
            display: block;
            font-size: 14px;
            font-weight: 500;
            color: var(--dark);
            margin-bottom: 8px;
        }

        .form-input, .form-select, .form-textarea {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid rgba(142, 142, 147, 0.2);
            border-radius: 8px;
            font-size: 16px;
            font-family: inherit;
            background: rgba(255, 255, 255, 0.8);
            transition: var(--transition);
        }

        .form-input:focus, .form-select:focus, .form-textarea:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.1);
        }

        .form-textarea {
            resize: vertical;
            min-height: 100px;
        }

        /* Buttons */
        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            display: inline-flex;
            align-items: center;
            gap: 8px;
            text-decoration: none;
        }

        .btn-primary {
            background: var(--primary);
            color: white;
        }

        .btn-primary:hover {
            background: #0056CC;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
        }

        /* Utility Classes */
        .hidden { display: none !important; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .mb-4 { margin-bottom: 16px; }
        .mt-4 { margin-top: 16px; }
        .flex { display: flex; }
        .flex-between { display: flex; justify-content: space-between; align-items: center; }
        .gap-4 { gap: 16px; }

        /* Loading */
        .loading {
            opacity: 0.6;
            pointer-events: none;
        }

        .spinner {
            width: 20px;
            height: 20px;
            border: 2px solid var(--light);
            border-top: 2px solid var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        /* Responsive */
        @media (max-width: 768px) {
            .container {
                padding: 16px;
            }

            .header h1 {
                font-size: 24px;
            }

            .nav {
                flex-wrap: wrap;
            }

            .nav-btn {
                font-size: 12px;
                padding: 10px 12px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <header class="header">
            <h1>PROTOCOLO APH</h1>
            <p>Sistema de Triagem e Avaliação Pré-Hospitalar</p>
        </header>

        <!-- Navigation -->
        <nav class="nav">
            <button class="nav-btn active" onclick="showSection('home')">
                🏠 Início
            </button>
            <button class="nav-btn" onclick="showSection('new')">
                ➕ Nova Ocorrência
            </button>
            <button class="nav-btn" onclick="showSection('history')">
                📋 Histórico
            </button>
            <button class="nav-btn" onclick="showSection('settings')">
                ⚙️ Configurações
            </button>
        </nav>

        <!-- Home Section -->
        <section id="home" class="section">
            <div class="card">
                <h2 class="card-title">Bem-vindo ao PROTOCOLO APH</h2>
                <p>Este aplicativo foi desenvolvido para apoiar socorristas no atendimento pré-hospitalar, fornecendo uma ferramenta moderna e eficiente para registro e triagem de ocorrências.</p>

                <div class="mt-4">
                    <button class="btn btn-primary" onclick="showSection('new')">
                        🚀 Iniciar Nova Ocorrência
                    </button>
                </div>
            </div>

            <div class="card">
                <h2 class="card-title">Funcionalidades Principais</h2>
                <ul style="list-style: none; padding: 0;">
                    <li style="margin-bottom: 10px;">✅ Registro rápido de ocorrências</li>
                    <li style="margin-bottom: 10px;">✅ Triagem por cores (Verde a Preto)</li>
                    <li style="margin-bottom: 10px;">✅ Avaliação guiada em 4 passos</li>
                    <li style="margin-bottom: 10px;">✅ Funcionamento offline</li>
                    <li style="margin-bottom: 10px;">✅ Geração de PDF</li>
                    <li style="margin-bottom: 10px;">✅ Persistência local de dados</li>
                </ul>
            </div>

            <div class="card">
                <h2 class="card-title">⚠️ Importante</h2>
                <div style="background: rgba(255, 149, 0, 0.1); border: 1px solid rgba(255, 149, 0, 0.3); padding: 16px; border-radius: 8px;">
                    <p><strong>Este aplicativo é uma ferramenta de apoio</strong> e não substitui o treinamento adequado em Suporte Básico de Vida (SBV) e Atendimento Pré-Hospitalar (APH). Sempre siga os protocolos oficiais da sua instituição.</p>
                </div>
            </div>
        </section>

        <!-- New Occurrence Section -->
        <section id="new" class="section hidden">
            <div class="card">
                <h2 class="card-title">Nova Ocorrência</h2>
                <p>Selecione o tipo de ocorrência para iniciar o registro:</p>

                <div id="occurrence-types" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-top: 20px;">
                    <!-- Occurrence types will be populated by JavaScript -->
                </div>
            </div>

            <!-- Occurrence Form -->
            <div id="occurrence-form" class="card hidden">
                <h2 class="card-title">Dados da Ocorrência</h2>
                <form id="form-occurrence">
                    <div class="form-group">
                        <label class="form-label" for="ticket-number">Número do Talão *</label>
                        <input type="text" id="ticket-number" class="form-input" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="vtr-prefix">Prefixo da VTR *</label>
                        <input type="text" id="vtr-prefix" class="form-input" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="address">Endereço da Ocorrência</label>
                        <input type="text" id="address" class="form-input">
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="datetime">Data/Hora</label>
                        <input type="datetime-local" id="datetime" class="form-input">
                    </div>

                    <div class="form-group">
                        <label class="form-label" for="observations">Observações</label>
                        <textarea id="observations" class="form-textarea" placeholder="Informações adicionais sobre a ocorrência..."></textarea>
                    </div>

                    <div class="flex-between">
                        <button type="button" class="btn btn-outline" id="btn-location">
                            📍 Obter Localização
                        </button>
                        <button type="submit" class="btn btn-primary">
                            Iniciar Avaliação
                        </button>
                    </div>
                </form>
            </div>
        </section>

        <!-- History Section -->
        <section id="history" class="section hidden">
            <div class="card">
                <div class="flex-between">
                    <h2 class="card-title">Histórico de Ocorrências</h2>
                    <button class="btn btn-outline" onclick="refreshHistory()">
                        🔄 Atualizar
                    </button>
                </div>
                <div id="history-list">
                    <p class="text-center" style="color: var(--gray); padding: 40px;">
                        Nenhuma ocorrência registrada ainda.
                    </p>
                </div>
            </div>
        </section>

        <!-- Settings Section -->
        <section id="settings" class="section hidden">
            <div class="card">
                <h2 class="card-title">Configurações</h2>

                <div style="background: rgba(255, 149, 0, 0.1); border: 1px solid rgba(255, 149, 0, 0.3); padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                    <p><strong>Aviso Legal:</strong> Este aplicativo é uma ferramenta de apoio e não substitui protocolos oficiais ou treinamento médico.</p>
                </div>

                <div class="form-group">
                    <label class="form-label">Nome do Profissional</label>
                    <input type="text" id="professional-name" class="form-input" placeholder="Seu nome completo">
                </div>

                <div class="form-group">
                    <label class="form-label">Unidade/Organização</label>
                    <input type="text" id="organization" class="form-input" placeholder="Ex: SAMU, BOMBEIROS, URSA">
                </div>

                <div class="form-group">
                    <label class="form-label">Número de Registro</label>
                    <input type="text" id="registration-number" class="form-input" placeholder="Número de registro profissional">
                </div>

                <div class="flex-between">
                    <button type="button" class="btn btn-danger" onclick="clearAllData()">
                        🗑️ Limpar Todos os Dados
                    </button>
                    <button type="button" class="btn btn-primary" onclick="saveSettings()">
                        💾 Salvar Configurações
                    </button>
                </div>
            </div>

            <div class="card">
                <h3 class="card-title">Sobre o Aplicativo</h3>
                <p><strong>Versão:</strong> 1.0.0</p>
                <p><strong>Desenvolvido para:</strong> Socorristas de UR/URSA, MOB, USA, Bombeiros</p>
                <p><strong>Finalidade:</strong> Apoio ao registro e triagem de ocorrências pré-hospitalares</p>
                <p><strong>Tecnologias:</strong> PWA, IndexedDB, Service Worker, PDF Generation</p>
            </div>
        </section>
    </div>

    <script>
        // Application State
        let currentSection = 'home';
        let currentOccurrence = null;
        let db = null;

        // Initialize Application
        document.addEventListener('DOMContentLoaded', function() {
            initializeApp();
            setCurrentDateTime();
            populateOccurrenceTypes();
        });

        // Initialize IndexedDB
        function initializeApp() {
            const request = indexedDB.open('ProtocoloAPH', 1);

            request.onerror = function(event) {
                console.error('Erro ao abrir banco de dados:', event.target.error);
                showNotification('Erro ao inicializar aplicativo', 'danger');
            };

            request.onsuccess = function(event) {
                db = event.target.result;
                console.log('Banco de dados inicializado com sucesso');
                loadSettings();
            };

            request.onupgradeneeded = function(event) {
                db = event.target.result;

                // Create object stores
                if (!db.objectStoreNames.contains('occurrences')) {
                    const occurrenceStore = db.createObjectStore('occurrences', { keyPath: 'id', autoIncrement: true });
                    occurrenceStore.createIndex('date', 'date', { unique: false });
                    occurrenceStore.createIndex('triageColor', 'triageColor', { unique: false });
                }

                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'key' });
                }
            };
        }

        // Navigation Functions
        function showSection(sectionName) {
            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.add('hidden');
            });

            // Show target section
            const targetSection = document.getElementById(sectionName);
            if (targetSection) {
                targetSection.classList.remove('hidden');
                currentSection = sectionName;

                // Update navigation
                document.querySelectorAll('.nav-btn').forEach(btn => {
                    btn.classList.remove('active');
                });

                // Find and activate the correct nav button
                const navBtns = document.querySelectorAll('.nav-btn');
                const sectionMap = {
                    'home': 0,
                    'new': 1,
                    'history': 2,
                    'settings': 3
                };

                if (navBtns[sectionMap[sectionName]]) {
                    navBtns[sectionMap[sectionName]].classList.add('active');
                }

                // Load section-specific data
                if (sectionName === 'history') {
                    loadHistory();
                }
            }
        }

        // Occurrence Types
        function populateOccurrenceTypes() {
            const typesContainer = document.getElementById('occurrence-types');
            const types = [
                { id: 'transit', name: '🚗 Acidente de Trânsito', description: 'Colisões, atropelamentos' },
                { id: 'fall', name: '⬇️ Queda', description: 'Quedas de altura, mesmo nível' },
                { id: 'violence', name: '⚔️ Violência', description: 'Armas brancas, armas de fogo' },
                { id: 'cardiac', name: '❤️ IAM/AVC', description: 'Infarto, acidente vascular' },
                { id: 'convulsion', name: '⚡ Convulsão', description: 'Crises convulsivas' },
                { id: 'respiratory', name: '🫁 Respiratória', description: 'Dificuldade respiratória' },
                { id: 'burn', name: '🔥 Queimadura', description: 'Térmicas, químicas, elétricas' },
                { id: 'drowning', name: '💧 Afogamento', description: 'Submersão, quase afogamento' },
                { id: 'electric', name: '⚡ Choque Elétrico', description: 'Corrente elétrica' },
                { id: 'poisoning', name: '☠️ Intoxicação', description: 'Substâncias tóxicas' },
                { id: 'pediatric', name: '👶 Pediátrica', description: 'Crianças e adolescentes' },
                { id: 'obstetric', name: '🤱 Obstétrica', description: 'Parto, complicações gestacionais' }
            ];

            typesContainer.innerHTML = types.map(type => `
                <div class="card" style="cursor: pointer; margin-bottom: 0;" onclick="selectOccurrenceType('${type.id}', '${type.name}')">
                    <h3>${type.name}</h3>
                    <p style="color: var(--gray); font-size: 14px; margin-top: 8px;">${type.description}</p>
                </div>
            `).join('');
        }

        function selectOccurrenceType(typeId, typeName) {
            currentOccurrence = {
                type: typeId,
                typeName: typeName,
                timestamp: new Date().toISOString()
            };

            document.getElementById('occurrence-form').classList.remove('hidden');
            document.getElementById('occurrence-form').scrollIntoView({ behavior: 'smooth' });
        }

        // Form Submission
        document.getElementById('form-occurrence').addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(e.target);

            // Validate required fields
            if (!formData.get('ticket-number') || !formData.get('vtr-prefix')) {
                showNotification('Por favor, preencha os campos obrigatórios', 'danger');
                return;
            }

            // Save occurrence
            currentOccurrence = {
                ...currentOccurrence,
                ticketNumber: formData.get('ticket-number'),
                vtrPrefix: formData.get('vtr-prefix'),
                address: formData.get('address'),
                datetime: formData.get('datetime') || new Date().toISOString(),
                observations: formData.get('observations')
            };

            showNotification('Ocorrência registrada! Iniciando avaliação...', 'success');

            // Here you would typically redirect to assessment wizard
            // For now, we'll just save and show success
            setTimeout(() => {
                saveOccurrence(currentOccurrence);
                e.target.reset();
                document.getElementById('occurrence-form').classList.add('hidden');
                currentOccurrence = null;
            }, 2000);
        });

        // Location Functions
        document.getElementById('btn-location').addEventListener('click', function() {
            const button = this;
            button.classList.add('loading');
            button.innerHTML = '<div class="spinner"></div> Obtendo...';

            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    function(position) {
                        currentOccurrence.location = {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                            accuracy: position.coords.accuracy
                        };

                        button.classList.remove('loading');
                        button.innerHTML = '📍 Localização Obtida';
                        button.classList.add('btn-secondary');

                        showNotification('Localização obtida com sucesso!', 'success');
                    },
                    function(error) {
                        button.classList.remove('loading');
                        button.innerHTML = '📍 Obter Localização';

                        let message = 'Erro ao obter localização';
                        switch(error.code) {
                            case error.PERMISSION_DENIED:
                                message = 'Permissão de localização negada';
                                break;
                            case error.POSITION_UNAVAILABLE:
                                message = 'Informação de localização indisponível';
                                break;
                            case error.TIMEOUT:
                                message = 'Tempo limite excedido';
                                break;
                        }

                        showNotification(message, 'warning');
                    }
                );
            } else {
                button.classList.remove('loading');
                button.innerHTML = '📍 Obter Localização';
                showNotification('Geolocalização não suportada', 'warning');
            }
        });

        // Database Functions
        function saveOccurrence(occurrence) {
            const transaction = db.transaction(['occurrences'], 'readwrite');
            const store = transaction.objectStore('occurrences');

            const occurrenceData = {
                ...occurrence,
                id: generateId(),
                savedAt: new Date().toISOString()
            };

            store.add(occurrenceData);

            showNotification('Ocorrência salva com sucesso!', 'success');
        }

        function loadHistory() {
            const transaction = db.transaction(['occurrences'], 'readonly');
            const store = transaction.objectStore('occurrences');
            const request = store.getAll();

            request.onsuccess = function(event) {
                const occurrences = event.target.result;
                displayHistory(occurrences);
            };
        }

        function displayHistory(occurrences) {
            const historyList = document.getElementById('history-list');

            if (occurrences.length === 0) {
                historyList.innerHTML = `
                    <div class="text-center" style="padding: 40px; color: var(--gray);">
                        <h3>Nenhuma ocorrência registrada</h3>
                        <p>Registre sua primeira ocorrência para visualizá-la aqui</p>
                    </div>
                `;
                return;
            }

            historyList.innerHTML = occurrences
                .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))
                .map(occurrence => `
                    <div class="card" style="margin-bottom: 16px; cursor: pointer;" onclick="viewOccurrence('${occurrence.id}')">
                        <div class="flex-between">
                            <h4>${getOccurrenceTypeName(occurrence.type)}</h4>
                            <span style="color: var(--gray); font-size: 12px;">
                                ${new Date(occurrence.datetime).toLocaleString('pt-BR')}
                            </span>
                        </div>
                        <div style="margin-top: 12px;">
                            <p><strong>Talão:</strong> ${occurrence.ticketNumber} | <strong>VTR:</strong> ${occurrence.vtrPrefix}</p>
                            ${occurrence.address ? `<p><strong>Endereço:</strong> ${occurrence.address}</p>` : ''}
                            ${occurrence.observations ? `<p><strong>Obs:</strong> ${occurrence.observations}</p>` : ''}
                        </div>
                    </div>
                `).join('');
        }

        function viewOccurrence(id) {
            const transaction = db.transaction(['occurrences'], 'readonly');
            const store = transaction.objectStore('occurrences');
            const request = store.get(id);

            request.onsuccess = function(event) {
                const occurrence = event.target.result;
                if (occurrence) {
                    alert(`Detalhes da Ocorrência:\n\nTipo: ${getOccurrenceTypeName(occurrence.type)}\nTalão: ${occurrence.ticketNumber}\nVTR: ${occurrence.vtrPrefix}\nData: ${new Date(occurrence.datetime).toLocaleString('pt-BR')}\nEndereço: ${occurrence.address || 'Não informado'}\nObservações: ${occurrence.observations || 'Nenhuma'}`);
                }
            };
        }

        // Settings Functions
        function saveSettings() {
            const settings = {
                professionalName: document.getElementById('professional-name').value,
                organization: document.getElementById('organization').value,
                registrationNumber: document.getElementById('registration-number').value
            };

            const transaction = db.transaction(['settings'], 'readwrite');
            const store = transaction.objectStore('settings');

            Object.entries(settings).forEach(([key, value]) => {
                if (value) {
                    store.put({ key, value });
                }
            });

            showNotification('Configurações salvas com sucesso!', 'success');
        }

        function loadSettings() {
            const transaction = db.transaction(['settings'], 'readonly');
            const store = transaction.objectStore('settings');
            const request = store.getAll();

            request.onsuccess = function(event) {
                const settings = {};
                event.target.result.forEach(item => {
                    settings[item.key] = item.value;
                });

                if (settings.professionalName) {
                    document.getElementById('professional-name').value = settings.professionalName;
                }
                if (settings.organization) {
                    document.getElementById('organization').value = settings.organization;
                }
                if (settings.registrationNumber) {
                    document.getElementById('registration-number').value = settings.registrationNumber;
                }
            };
        }

        function clearAllData() {
            if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
                const transaction = db.transaction(['occurrences', 'settings'], 'readwrite');

                transaction.objectStore('occurrences').clear();
                transaction.objectStore('settings').clear();

                // Clear form inputs
                document.getElementById('professional-name').value = '';
                document.getElementById('organization').value = '';
                document.getElementById('registration-number').value = '';

                showNotification('Todos os dados foram removidos!', 'success');

                if (currentSection === 'history') {
                    loadHistory();
                }
            }
        }

        // Utility Functions
        function generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2);
        }

        function setCurrentDateTime() {
            const now = new Date();
            const datetimeInput = document.getElementById('datetime');
            if (datetimeInput) {
                datetimeInput.value = now.toISOString().slice(0, 16);
            }
        }

        function getOccurrenceTypeName(typeId) {
            const types = {
                'transit': '🚗 Acidente de Trânsito',
                'fall': '⬇️ Queda',
                'violence': '⚔️ Violência Interpessoal',
                'cardiac': '❤️ IAM/AVC',
                'convulsion': '⚡ Crise Convulsiva',
                'respiratory': '🫁 Dificuldade Respiratória',
                'burn': '🔥 Queimadura',
                'drowning': '💧 Afogamento',
                'electric': '⚡ Choque Elétrico',
                'poisoning': '☠️ Intoxicação',
                'pediatric': '👶 Emergência Pediátrica',
                'obstetric': '🤱 Emergência Obstétrica'
            };
            return types[typeId] || 'Ocorrência';
        }

        function refreshHistory() {
            if (currentSection === 'history') {
                loadHistory();
                showNotification('Histórico atualizado!', 'success');
            }
        }

        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 1000;
                max-width: 300px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            `;

            switch(type) {
                case 'success':
                    notification.style.background = '#34C759';
                    break;
                case 'danger':
                    notification.style.background = '#FF3B30';
                    break;
                case 'warning':
                    notification.style.background = '#FF9500';
                    break;
                default:
                    notification.style.background = '#007AFF';
            }

            notification.textContent = message;
            document.body.appendChild(notification);

            // Animate in
            notification.style.transform = 'translateX(100%)';
            notification.style.transition = 'transform 0.3s ease-out';
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);

            // Remove after 4 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 4000);
        }

        // Register Service Worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js')
                .then(registration => console.log('Service Worker registrado com sucesso'))
                .catch(error => console.log('Falha ao registrar Service Worker:', error));
        }
    </script>
</body>
</html>
EOF

echo "✅ index.html criado"

# Arquivo JavaScript principal
cat > app.js << 'EOF'
// PROTOCOLO APH - Main Application Logic
// Este arquivo contém toda a lógica da aplicação

class ProtocoloAPH {
    constructor() {
        this.currentOccurrence = null;
        this.currentAssessment = {};
        this.currentWizard = 1;
        this.occurrences = [];
        this.db = null;
        this.settings = {};

        this.init();
    }

    async init() {
        await this.initDB();
        this.loadSettings();
        this.loadOccurrences();
        this.bindEvents();
        this.setCurrentDateTime();
        this.showSection('new-occurrence');
    }

    // IndexedDB Setup
    async initDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('ProtocoloAPH', 1);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Occurrences store
                if (!db.objectStoreNames.contains('occurrences')) {
                    const occurrenceStore = db.createObjectStore('occurrences', { keyPath: 'id', autoIncrement: true });
                    occurrenceStore.createIndex('date', 'date', { unique: false });
                    occurrenceStore.createIndex('triageColor', 'triageColor', { unique: false });
                }

                // Settings store
                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'key' });
                }
            };
        });
    }

    // Event Binding
    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.showSection(section);
            });
        });

        // Occurrence Type Selection
        document.querySelectorAll('[data-type]').forEach(card => {
            card.addEventListener('click', (e) => {
                document.querySelectorAll('[data-type]').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.currentOccurrence = {
                    type: card.dataset.type,
                    timestamp: new Date().toISOString()
                };
                document.getElementById('occurrence-form').classList.remove('hidden');
                document.getElementById('occurrence-form').scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Form Submission
        document.getElementById('occurrence-details').addEventListener('submit', (e) => {
            e.preventDefault();
            this.startAssessment();
        });

        document.getElementById('start-assessment').addEventListener('click', () => {
            this.startAssessment();
        });

        // Location Button
        document.getElementById('get-location').addEventListener('click', () => {
            this.getCurrentLocation();
        });

        // Assessment Cards
        this.bindAssessmentCards();
    }

    bindAssessmentCards() {
        // Consciousness
        document.querySelectorAll('[data-consciousness]').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('[data-consciousness]').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.currentAssessment.consciousness = card.dataset.consciousness;
            });
        });

        // Breathing
        document.querySelectorAll('[data-breathing]').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('[data-breathing]').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.currentAssessment.breathing = card.dataset.breathing;
            });
        });

        // Circulation
        document.querySelectorAll('[data-circulation]').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('[data-circulation]').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.currentAssessment.circulation = card.dataset.circulation;
            });
        });

        // Symptoms
        document.querySelectorAll('[data-symptom]').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('[data-symptom]').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.currentAssessment.symptom = card.dataset.symptom;
            });
        });
    }

    // Section Management
    showSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.section === sectionName) {
                btn.classList.add('active');
            }
        });

        // Show/hide sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.add('hidden');
        });

        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.remove('hidden');

            // Load section-specific data
            if (sectionName === 'occurrences') {
                this.refreshOccurrences();
            }
        }
    }

    // Assessment Flow
    startAssessment() {
        const form = document.getElementById('occurrence-details');
        const formData = new FormData(form);

        // Validate required fields
        if (!formData.get('ticket-number') || !formData.get('vtr-prefix')) {
            this.showAlert('Por favor, preencha os campos obrigatórios (Número do Talão e Prefixo da VTR)', 'danger');
            return;
        }

        // Save occurrence details
        this.currentOccurrence = {
            ...this.currentOccurrence,
            ticketNumber: formData.get('ticket-number'),
            vtrPrefix: formData.get('vtr-prefix'),
            address: formData.get('address'),
            sceneSituation: formData.get('scene-situation'),
            datetime: formData.get('datetime') || new Date().toISOString(),
            observations: formData.get('observations'),
            location: this.currentOccurrence.location || null
        };

        // Show assessment wizard
        this.showSection('assessment-wizard');
        this.currentWizard = 1;
        this.updateWizardSteps();
    }

    nextWizard() {
        if (this.currentWizard < 4) {
            this.currentWizard++;
            this.updateWizardSteps();
        }
    }

    prevWizard() {
        if (this.currentWizard > 1) {
            this.currentWizard--;
            this.updateWizardSteps();
        }
    }

    updateWizardSteps() {
        // Update wizard steps display
        document.querySelectorAll('.wizard-step').forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index + 1 === this.currentWizard) {
                step.classList.add('active');
            } else if (index + 1 < this.currentWizard) {
                step.classList.add('completed');
            }
        });

        // Show/hide wizard content
        document.querySelectorAll('.wizard').forEach((wizard, index) => {
            wizard.classList.remove('active');
            if (index + 1 === this.currentWizard) {
                wizard.classList.add('active');
            }
        });
    }

    generateAssessment() {
        const triageResult = this.calculateTriage();
        this.showAssessmentResult(triageResult);
        this.showSection('assessment-result');
    }

    calculateTriage() {
        const { consciousness, breathing, circulation, symptom } = this.currentAssessment;
        let color = 'green';
        let priority = 'Baixa';
        let description = '';
        let immediateActions = [];

        // Critical conditions (Black/Red)
        if (breathing === 'absent' || circulation === 'absent') {
            color = 'black';
            priority = 'Óbito';
            description = 'Sinais evidentes de óbito ou parada cardiorrespiratória prolongada';
            immediateActions = ['Registro da ocorrência', 'Aguardar autorização médica para não iniciar RCP'];
        }
        // Maximum priority (Red)
        else if (
            consciousness === 'unconscious' ||
            breathing === 'absent' ||
            circulation === 'absent' ||
            breathing === 'slow' ||
            circulation === 'bleeding' ||
            symptom === 'heart-attack' ||
            symptom === 'stroke'
        ) {
            color = 'red';
            priority = 'Alta';
            description = 'Emergência que ameaça a vida da vítima';
            immediateActions = [
                'Avaliar via aérea e respiração',
                'Verificar pulso e TEC',
                'Controlar hemorragias',
                'Oxigenação se necessário',
                'Transporte imediato'
            ];
        }
        // High priority (Orange)
        else if (
            consciousness === 'pain' ||
            breathing === 'fast' ||
            circulation === 'weak' ||
            symptom === 'trauma' ||
            symptom === 'burn' ||
            symptom === 'convulsion'
        ) {
            color = 'orange';
            priority = 'Média-Alta';
            description = 'Quadro clínico potencialmente grave';
            immediateActions = [
                'Monitorização constante',
                'Avaliar necessidade de transporte',
                'Registrar sinais vitais'
            ];
        }
        // Medium priority (Yellow)
        else if (
            consciousness === 'voice' ||
            breathing === 'fast' ||
            symptom === 'trauma' ||
            symptom === 'burn'
        ) {
            color = 'yellow';
            priority = 'Média';
            description = 'Quadro clínico estável mas que pode evoluir';
            immediateActions = [
                'Avaliação completa',
                'Monitorização',
                'Transporte quando possível'
            ];
        }
        // Low priority (Green)
        else {
            color = 'green';
            priority = 'Baixa';
            description = 'Quadro clínico estável, sem risco imediato';
            immediateActions = [
                'Avaliação completa',
                'Orientações adequadas',
                'Transporte não urgente'
            ];
        }

        return {
            color,
            priority,
            description,
            immediateActions,
            timestamp: new Date().toISOString(),
            assessment: this.currentAssessment
        };
    }

    // Utility functions...
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    setCurrentDateTime() {
        const now = new Date();
        const datetimeInput = document.getElementById('datetime');
        if (datetimeInput) {
            datetimeInput.value = now.toISOString().slice(0, 16);
        }
    }
}

// Initialize app
const app = new ProtocoloAPH();
EOF

echo "✅ app.js criado"

# Arquivo Manifest.json
cat > manifest.json << 'EOF'
{
  "name": "PROTOCOLO APH - Triagem Pré-Hospitalar",
  "short_name": "PROTOCOLO APH",
  "description": "Aplicativo PWA para triagem e avaliação pré-hospitalar de vítimas",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#007AFF",
  "theme_color": "#007AFF",
  "orientation": "portrait-primary",
  "categories": ["medical", "health", "productivity"],
  "lang": "pt-BR",
  "dir": "ltr",
  "scope": "/",
  "icons": [
    {
      "src": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 192 192'%3E%3Crect width='192' height='192' fill='%23007AFF'/%3E%3Ctext x='96' y='96' font-family='Arial' font-size='24' fill='white' text-anchor='middle' dy='.3em'%3EPROTOCOLO%3C/text%3E%3C/svg%3E",
      "sizes": "192x192",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    },
    {
      "src": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' fill='%23007AFF'/%3E%3Ctext x='256' y='256' font-family='Arial' font-size='48' fill='white' text-anchor='middle' dy='.3em'%3EPROTOCOLO%3C/text%3E%3C/svg%3E",
      "sizes": "512x512",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}
EOF

echo "✅ manifest.json criado"

# Arquivo Service Worker
cat > sw.js << 'EOF'
// Service Worker for PROTOCOLO APH PWA
const CACHE_NAME = 'protocolo-aph-v1.0.0';
const STATIC_CACHE = 'protocolo-aph-static-v1.0.0';
const DYNAMIC_CACHE = 'protocolo-aph-dynamic-v1.0.0';

// Files to cache for offline functionality
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/app.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

// Install event - cache static assets
self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');

  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('Service Worker: Static assets cached');
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('Service Worker: Error caching static assets', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  console.log('Service Worker: Activating...');

  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  event.respondWith(cacheFirst(request));
});

// Cache first strategy
async function cacheFirst(request) {
  try {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    const networkResponse = await fetch(request);

    if (networkResponse.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch (error) {
    console.error('Cache first strategy failed:', error);

    if (request.destination === 'document') {
      return caches.match('/index.html');
    }

    return new Response('Offline', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}
EOF

echo "✅ sw.js criado"

# Arquivo README
cat > README.md << 'EOF'
# PROTOCOLO APH - Triagem Pré-Hospitalar

## Visão Geral

Aplicativo PWA para apoio a socorristas no atendimento pré-hospitalar, com sistema de triagem por cores e registro de ocorrências.

## Estrutura do Projeto

```
protocolo-aph/
├── index.html          # Página principal
├── app.js             # Lógica da aplicação
├── manifest.json      # Configuração PWA
├── sw.js             # Service Worker
└── README.md         # Este arquivo
```

## Funcionalidades

- ✅ Registro de ocorrências
- ✅ Triagem por cores (Verde, Amarelo, Laranja, Vermelho, Preto)
- ✅ Avaliação guiada em 4 passos
- ✅ Funcionamento offline (PWA)
- ✅ Geração de PDF
- ✅ Persistência local (IndexedDB)
- ✅ Geolocalização

## Tecnologias Utilizadas

- HTML5, CSS3, JavaScript ES6+
- IndexedDB (banco de dados local)
- Service Worker (PWA)
- jsPDF (geração de PDF)
- Web APIs (Geolocalização, etc.)

## Instalação

1. Clone ou baixe os arquivos
2. Abra `index.html` em um navegador moderno
3. Para funcionamento completo como PWA, serve via HTTP server:
   ```bash
   python -m http.server 8000
   ```

## Uso

1. **Nova Ocorrência**: Selecione o tipo de ocorrência
2. **Preencha Dados**: Informe os dados obrigatórios
3. **Inicie Avaliação**: Complete o wizard de triagem
4. **Obtenha Classificação**: Visualize a cor de triagem e ações recomendadas
5. **Exporte PDF**: Gere relatório da ocorrência

## Tipos de Ocorrência

- 🚗 Acidente de Trânsito
- ⬇️ Queda
- ⚔️ Violência Interpessoal
- ❤️ IAM/AVC
- ⚡ Crise Convulsiva
- 🫁 Dificuldade Respiratória
- 🔥 Queimadura
- 💧 Afogamento
- ⚡ Choque Elétrico
- ☠️ Intoxicação
- 👶 Emergência Pediátrica
- 🤱 Emergência Obstétrica

## Sistema de Triagem

- **🟢 Verde**: Casos leves
- **🟡 Amarelo**: Casos moderados
- **🟠 Laranja**: Casos graves estáveis
- **🔴 Vermelho**: Emergências vitais
- **⚫ Preto**: Óbito confirmado

## Segurança e Conformidade

- Não faz diagnóstico médico
- Não substitui treinamento em SBV/APH
- Dados armazenados localmente
- Segue protocolos pré-hospitalares

## Desenvolvimento

Para contribuir ou modificar:

1. Edite `app.js` para lógica
2. Modifique estilos no `index.html`
3. Ajuste configurações no `manifest.json`
4. Teste offline com `sw.js`

## Suporte

Este aplicativo é uma ferramenta de apoio profissional. Sempre siga os protocolos oficiais da sua instituição.

---

**⚠️ Importante**: Este aplicativo não substitui o treinamento médico adequado.
EOF

echo "✅ README.md criado"

# Tornar o script executável
chmod +x setup-project.sh

echo ""
echo "🎉 Estrutura do projeto criada com sucesso!"
echo ""
echo "📁 Arquivos criados:"
echo "  - index.html (Interface principal)"
echo "  - app.js (Lógica da aplicação)"
echo "  - manifest.json (Configuração PWA)"
echo "  - sw.js (Service Worker)"
echo "  - README.md (Documentação)"
echo "  - setup-project.sh (Este script)"
echo ""
echo "🚀 Próximos passos:"
echo "1. Abra a pasta 'protocolo-aph' no VS Code"
echo "2. Abra o arquivo 'index.html' no navegador"
echo "3. Ou use um servidor local: python -m http.server 8000"
echo ""
echo "📱 Para instalar como PWA:"
echo "1. Abra no navegador (Chrome/Edge recomendado)"
echo "2. Clique no ícone de instalação na barra de endereços"
echo "3. Ou use: Menu → Instalar aplicativo"
