// Protocolo APH - Main Application Logic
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
        // await this.initDB(); // Removido pois não existe
        this.loadSettings();
        this.loadOccurrences();
        this.bindEvents();
        this.setCurrentDateTime();
        this.showSection('new-occurrence');
    }

    refreshOccurrences() {
        const listDiv = document.getElementById('occurrence-list');
        if (!listDiv) return;
        if (this.occurrences.length === 0) {
            listDiv.innerHTML = `
                <div class="text-center" style="padding: 40px; color: var(--gray);">
                    <h3>Nenhuma ocorrência registrada</h3>
                    <p>Registre sua primeira ocorrência para visualizá-la aqui</p>
                </div>
            `;
            return;
        }
        listDiv.innerHTML = this.occurrences
            .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))
            .map(occurrence => `
                <div class="occurrence-item triage-${occurrence.triageResult?.color || 'green'}"
                     onclick="app.viewOccurrence('${occurrence.id}')">
                    <div class="occurrence-header">
                        <h4>${this.getOccurrenceTypeText(occurrence.type)}</h4>
                        <span class="triage-badge ${occurrence.triageResult?.color || 'green'}">
                            ${occurrence.triageResult?.priority || 'Baixa'}
                        </span>
                    </div>
                    <div class="occurrence-body">
                        <p><strong>Talão:</strong> ${occurrence.ticketNumber} | <strong>VTR:</strong> ${occurrence.vtrPrefix}</p>
                        <p><strong>Endereço:</strong> ${occurrence.address || 'Não informado'}</p>
                        <p><strong>Data/Hora:</strong> ${new Date(occurrence.datetime).toLocaleString('pt-BR')}</p>
                        ${occurrence.observations ? `<p><strong>Obs:</strong> ${occurrence.observations}</p>` : ''}
                    </div>
                </div>
            `).join('');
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
                // Foca no botão de confirmação após selecionar
                const btnConfirm = document.getElementById('start-assessment');
                if (btnConfirm) btnConfirm.focus();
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
        // Não validar obrigatoriedade dos campos iniciais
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

    showAssessmentResult(result) {
        const resultDiv = document.getElementById('triage-result');
        const colorNames = {
            green: 'Verde',
            yellow: 'Amarelo',
            orange: 'Laranja',
            red: 'Vermelho',
            black: 'Preto'
        };

        // Campos dinâmicos para registro
        let extraFields = '';
        if (result.immediateActions.includes('Monitorização constante') || result.immediateActions.includes('Registrar sinais vitais')) {
            extraFields += `
                <div class="extra-fields">
                    <h4>Registrar Sinais Vitais</h4>
                    <label>Frequência Cardíaca:</label>
                    <input type="number" id="fc" class="form-input" placeholder="bpm">
                    <label>Pressão Arterial:</label>
                    <input type="text" id="pa" class="form-input" placeholder="mmHg">
                    <label>Saturação O2:</label>
                    <input type="number" id="spo2" class="form-input" placeholder="%">
                    <label>Temperatura:</label>
                    <input type="number" id="temp" class="form-input" placeholder="°C">
                    <label>Outros sintomas/observações:</label>
                    <textarea id="obs-extra" class="form-textarea" placeholder="Descreva..."></textarea>
                    <button class="btn btn-primary" id="save-extra">Salvar Registro</button>
                </div>
            `;
        }

        resultDiv.innerHTML = `
            <div class="triage-result ${result.color}">
                <div class="result-header">
                    <h3 class="card-title">Classificação: ${colorNames[result.color]}</h3>
                    <span class="triage-badge ${result.color}">${result.priority}</span>
                </div>
                <div class="result-body">
                    <p><strong>Descrição:</strong> ${result.description}</p>
                    <h4>Ações Imediatas Recomendadas:</h4>
                    <ul>
                        ${result.immediateActions.map(action => `<li>${action}</li>`).join('')}
                    </ul>
                    <div class="assessment-summary">
                        <h4>Resumo da Avaliação:</h4>
                        <p><strong>Consciência:</strong> ${this.getConsciousnessText(result.assessment.consciousness)}</p>
                        <p><strong>Respiração:</strong> ${this.getBreathingText(result.assessment.breathing)}</p>
                        <p><strong>Circulação:</strong> ${this.getCirculationText(result.assessment.circulation)}</p>
                        <p><strong>Sintomas:</strong> ${this.getSymptomText(result.assessment.symptom)}</p>
                    </div>
                    ${extraFields}
                    <div id="next-steps"></div>
                </div>
            </div>
        `;

        // Salvar registro extra e sugerir próximos passos
        if (document.getElementById('save-extra')) {
            document.getElementById('save-extra').onclick = () => {
                const fc = document.getElementById('fc').value;
                const pa = document.getElementById('pa').value;
                const spo2 = document.getElementById('spo2').value;
                const temp = document.getElementById('temp').value;
                const obs = document.getElementById('obs-extra').value;
                this.currentOccurrence.extraMonitor = { fc, pa, spo2, temp, obs };
                // Avaliação dos dados registrados
                let next = '';
                if (fc && (fc < 50 || fc > 120)) next += '<li>Frequência cardíaca fora do normal: considerar transporte imediato ou suporte avançado.</li>';
                if (spo2 && spo2 < 92) next += '<li>Saturação baixa: considerar oxigenação suplementar.</li>';
                if (temp && temp > 38) next += '<li>Temperatura elevada: investigar febre ou infecção.</li>';
                if (!next) next = '<li>Monitorização contínua e reavaliação periódica.</li>';
                document.getElementById('next-steps').innerHTML = `<h4>Próximos Passos:</h4><ul>${next}</ul>`;
                this.showAlert('Registro salvo e avaliação realizada!', 'success');
            };
        }

        this.currentOccurrence.triageResult = result;
    }

    getConsciousnessText(consciousness) {
        const texts = {
            alert: 'Alerta',
            voice: 'Responde à voz',
            pain: 'Responde à dor',
            unconscious: 'Inconsciente'
        };
        return texts[consciousness] || 'Não avaliado';
    }

    getBreathingText(breathing) {
        const texts = {
            normal: 'Normal',
            fast: 'Rápida',
            slow: 'Lenta',
            absent: 'Ausente'
        };
        return texts[breathing] || 'Não avaliado';
    }

    getCirculationText(circulation) {
        const texts = {
            normal: 'Normal',
            weak: 'Pulso fraco',
            bleeding: 'Hemorragia',
            absent: 'Pulso ausente'
        };
        return texts[circulation] || 'Não avaliado';
    }

    getSymptomText(symptom) {
        const texts = {
            stroke: 'Sinais de AVC',
            'heart-attack': 'Infarto agudo',
            trauma: 'Trauma significativo',
            burn: 'Queimadura',
            convulsion: 'Convulsão',
            none: 'Nenhum específico'
        };
        return texts[symptom] || 'Não avaliado';
    }

    // Data Persistence
    async saveOccurrence() {
        if (!this.currentOccurrence.triageResult) {
            this.showAlert('Nenhuma avaliação para salvar', 'danger');
            return;
        }
        try {
            const occurrenceData = {
                ...this.currentOccurrence,
                id: this.generateId(),
                savedAt: new Date().toISOString()
            };
            // Salvar no localStorage
            const stored = JSON.parse(localStorage.getItem('occurrences') || '[]');
            stored.push(occurrenceData);
            localStorage.setItem('occurrences', JSON.stringify(stored));
            // Persiste atalhos
            const shortcuts = localStorage.getItem('shortcuts');
            if (shortcuts) localStorage.setItem('shortcuts', shortcuts);
            this.showAlert('Ocorrência salva com sucesso!', 'success');
            this.occurrences.push(occurrenceData);
            this.refreshOccurrences();
            setTimeout(() => {
                this.restartAssessment();
            }, 2000);
        } catch (error) {
            console.error('Error saving occurrence:', error);
            this.showAlert('Erro ao salvar ocorrência', 'danger');
        }
    }

    async loadOccurrences() {
        try {
            const stored = JSON.parse(localStorage.getItem('occurrences') || '[]');
            this.occurrences = stored;
        } catch (error) {
            console.error('Error loading occurrences:', error);
        }
    }

    async saveOccurrence() {
        // Permitir salvar mesmo sem avaliação final
        try {
            const transaction = this.db.transaction(['occurrences'], 'readwrite');
            const store = transaction.objectStore('occurrences');
            const occurrenceData = {
                ...this.currentOccurrence,
                id: this.generateId(),
                savedAt: new Date().toISOString()
            };
            await store.add(occurrenceData);
            this.showAlert('Ocorrência salva com sucesso!', 'success');
            this.occurrences.push(occurrenceData);
            // Atualizar lista imediatamente
            this.refreshOccurrences();
            // Reset form
            setTimeout(() => {
                this.restartAssessment();
            }, 2000);
        } catch (error) {
            console.error('Error saving occurrence:', error);
            this.showAlert('Erro ao salvar ocorrência', 'danger');
        }
        }

    getOccurrenceTypeText(type) {
        const types = {
            transit: '🚗 Acidente de Trânsito',
            fall: '⬇️ Queda',
            violence: '⚔️ Violência Interpessoal',
            cardiac: '❤️ IAM/AVC',
            convulsion: '⚡ Crise Convulsiva',
            respiratory: '🫁 Dificuldade Respiratória',
            burn: '🔥 Queimadura',
            drowning: '💧 Afogamento',
            electric: '⚡ Choque Elétrico',
            poisoning: '☠️ Intoxicação',
            pediatric: '👶 Emergência Pediátrica',
            obstetric: '🤱 Emergência Obstétrica'
        };
        return types[type] || 'Ocorrência';
    }

    viewOccurrence(id) {
        const occurrence = this.occurrences.find(o => o.id === id);
        if (occurrence) {
            this.currentOccurrence = occurrence;
            this.showAssessmentResult(occurrence.triageResult);
            this.showSection('assessment-result');
        }
    }

    // PDF Generation
    generatePDF() {
        if (!this.currentOccurrence || !this.currentOccurrence.triageResult) {
            this.showAlert('Nenhuma ocorrência para exportar', 'danger');
            return;
        }

        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            // Header
            doc.setFontSize(20);
            doc.text('PROTOCOLO APH', 20, 30);
            doc.setFontSize(16);
            doc.text('Relatório de Ocorrência', 20, 45);

            // Occurrence Details
            doc.setFontSize(12);
            const occurrence = this.currentOccurrence;

            let yPosition = 60;
            doc.text(`Data/Hora: ${new Date(occurrence.datetime).toLocaleString('pt-BR')}`, 20, yPosition);
            yPosition += 10;
            doc.text(`Tipo: ${this.getOccurrenceTypeText(occurrence.type)}`, 20, yPosition);
            yPosition += 10;
            doc.text(`Talão: ${occurrence.ticketNumber}`, 20, yPosition);
            yPosition += 10;
            doc.text(`VTR: ${occurrence.vtrPrefix}`, 20, yPosition);
            yPosition += 10;

            if (occurrence.address) {
                doc.text(`Endereço: ${occurrence.address}`, 20, yPosition);
                yPosition += 10;
            }

            // Triage Result
            const triage = occurrence.triageResult;
            yPosition += 10;
            doc.setFontSize(14);
            doc.text(`Classificação: ${this.getTriageColorText(triage.color).toUpperCase()}`, 20, yPosition);
            yPosition += 10;
            doc.text(`Prioridade: ${triage.priority}`, 20, yPosition);
            yPosition += 15;

            // Assessment Summary
            doc.setFontSize(12);
            doc.text('Avaliação:', 20, yPosition);
            yPosition += 10;
            doc.text(`- Consciência: ${this.getConsciousnessText(triage.assessment.consciousness)}`, 25, yPosition);
            yPosition += 8;
            doc.text(`- Respiração: ${this.getBreathingText(triage.assessment.breathing)}`, 25, yPosition);
            yPosition += 8;
            doc.text(`- Circulação: ${this.getCirculationText(triage.assessment.circulation)}`, 25, yPosition);
            yPosition += 8;
            doc.text(`- Sintomas: ${this.getSymptomText(triage.assessment.symptom)}`, 25, yPosition);
            yPosition += 15;

            // Immediate Actions
            doc.text('Ações Recomendadas:', 20, yPosition);
            yPosition += 10;
            triage.immediateActions.forEach(action => {
                doc.text(`• ${action}`, 25, yPosition);
                yPosition += 8;
            });

            // Footer
            yPosition += 20;
            doc.setFontSize(10);
            doc.text('Gerado pelo PROTOCOLO APH - Sistema de Triagem Pré-Hospitalar', 20, yPosition);
            yPosition += 8;
            doc.text(`Data de emissão: ${new Date().toLocaleString('pt-BR')}`, 20, yPosition);

            // Save PDF
            const fileName = `APH_${occurrence.ticketNumber}_${new Date().toISOString().split('T')[0]}.pdf`;
            doc.save(fileName);

            this.showAlert('PDF gerado com sucesso!', 'success');

        } catch (error) {
            console.error('Error generating PDF:', error);
            this.showAlert('Erro ao gerar PDF', 'danger');
        }
    }

    getTriageColorText(color) {
        const colors = {
            green: 'Verde',
            yellow: 'Amarelo',
            orange: 'Laranja',
            red: 'Vermelho',
            black: 'Preto'
        };
        return colors[color] || 'Desconhecido';
    }

    // Utility Functions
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

    getCurrentLocation() {
        const button = document.getElementById('get-location');
        button.classList.add('loading');
        button.innerHTML = '<div class="spinner"></div> Obtendo...';

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.currentOccurrence.location = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };

                    button.classList.remove('loading');
                    button.innerHTML = '📍 Localização Obtida';
                    button.classList.add('btn-secondary');

                    this.showAlert('Localização obtida com sucesso!', 'success');
                },
                (error) => {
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
                            message = 'Tempo limite para obter localização excedido';
                            break;
                    }

                    this.showAlert(message, 'warning');
                }
            );
        } else {
            button.classList.remove('loading');
            button.innerHTML = '📍 Obter Localização';
            this.showAlert('Geolocalização não suportada pelo navegador', 'warning');
        }
    }

    showAlert(message, type = 'info') {
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.innerHTML = message;

        // Insert at top of container
        const container = document.querySelector('.container');
        container.insertBefore(alert, container.firstChild);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 5000);

        // Scroll to alert
        alert.scrollIntoView({ behavior: 'smooth' });
    }

    restartAssessment() {
        // Reset current assessment
        this.currentAssessment = {};
        this.currentWizard = 1;

        // Clear selections
        document.querySelectorAll('.assessment-card').forEach(card => {
            card.classList.remove('selected');
        });

        // Reset form
        document.getElementById('occurrence-details').reset();
        document.getElementById('occurrence-form').classList.add('hidden');

        // Clear occurrence type selection
        document.querySelectorAll('[data-type]').forEach(card => {
            card.classList.remove('selected');
        });

        // Show new occurrence section
        this.showSection('new-occurrence');
        this.setCurrentDateTime();
    }

    // Settings Management
    async saveSettings() {
        const inputs = document.querySelectorAll('#settings input');
        const settings = {};

        inputs.forEach(input => {
            settings[input.placeholder] = input.value;
        });

        try {
            const transaction = this.db.transaction(['settings'], 'readwrite');
            const store = transaction.objectStore('settings');

            for (const [key, value] of Object.entries(settings)) {
                await store.put({ key, value });
            }

            this.settings = settings;
            this.showAlert('Configurações salvas com sucesso!', 'success');

        } catch (error) {
            console.error('Error saving settings:', error);
            this.showAlert('Erro ao salvar configurações', 'danger');
        }
    }

    async loadSettings() {
        try {
            const transaction = this.db.transaction(['settings'], 'readonly');
            const store = transaction.objectStore('settings');
            const request = store.getAll();

            request.onsuccess = () => {
                const settings = {};
                request.result.forEach(item => {
                    settings[item.key] = item.value;
                });
                this.settings = settings;

                // Update form inputs
                const inputs = document.querySelectorAll('#settings input');
                inputs.forEach(input => {
                    const key = input.placeholder;
                    if (settings[key]) {
                        input.value = settings[key];
                    }
                });
            };
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    }

    async clearAllData() {
        if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
            try {
                // Clear occurrences
                const transaction = this.db.transaction(['occurrences'], 'readwrite');
                const store = transaction.objectStore('occurrences');
                await store.clear();

                // Clear settings
                const settingsTransaction = this.db.transaction(['settings'], 'readwrite');
                const settingsStore = settingsTransaction.objectStore('settings');
                await settingsStore.clear();

                this.occurrences = [];
                this.settings = {};

                // Clear form inputs
                document.querySelectorAll('#settings input').forEach(input => {
                    input.value = '';
                });

                this.showAlert('Todos os dados foram removidos!', 'success');
                this.refreshOccurrences();

            } catch (error) {
                console.error('Error clearing data:', error);
                this.showAlert('Erro ao limpar dados', 'danger');
            }
        }
    }
}

// Global functions for HTML onclick handlers
function nextWizard() {
    app.nextWizard();
}

function prevWizard() {
    app.prevWizard();
}

function generateAssessment() {
    app.generateAssessment();
}

function restartAssessment() {
    app.restartAssessment();
}

function saveOccurrence() {
    app.saveOccurrence();
}

function generatePDF() {
    app.generatePDF();
}

function refreshOccurrences() {
    app.refreshOccurrences();
}

function saveSettings() {
    app.saveSettings();
}

function clearAllData() {
    app.clearAllData();
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ProtocoloAPH();
});
