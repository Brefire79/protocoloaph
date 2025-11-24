// PROTOCOLO APH - Configuration File
// Este arquivo contém configurações personalizáveis do aplicativo

const CONFIG = {
    // Informações do Aplicativo
    APP: {
        NAME: 'PROTOCOLO APH',
        VERSION: '1.0.0',
        DESCRIPTION: 'Sistema de Triagem e Avaliação Pré-Hospitalar',
        AUTHOR: 'Equipe de Desenvolvimento APH',
        LANGUAGE: 'pt-BR',
        TIMEZONE: 'America/Sao_Paulo'
    },

    // Configurações de Triagem
    TRIAGE: {
        // Cores e prioridades
        COLORS: {
            GREEN: {
                name: 'Verde',
                color: '#34C759',
                priority: 'Baixa',
                description: 'Casos leves, sem risco imediato',
                actions: [
                    'Avaliação completa',
                    'Orientações adequadas',
                    'Transporte não urgente'
                ]
            },
            YELLOW: {
                name: 'Amarelo',
                color: '#FFCC02',
                priority: 'Média',
                description: 'Quadro clínico estável mas que pode evoluir',
                actions: [
                    'Avaliação completa',
                    'Monitorização',
                    'Transporte quando possível'
                ]
            },
            ORANGE: {
                name: 'Laranja',
                color: '#FF9500',
                priority: 'Média-Alta',
                description: 'Quadro clínico potencialmente grave',
                actions: [
                    'Monitorização constante',
                    'Avaliar necessidade de transporte',
                    'Registrar sinais vitais'
                ]
            },
            RED: {
                name: 'Vermelho',
                color: '#FF3B30',
                priority: 'Alta',
                description: 'Emergência que ameaça a vida da vítima',
                actions: [
                    'Avaliar via aérea e respiração',
                    'Verificar pulso e TEC',
                    'Controlar hemorragias',
                    'Oxigenação se necessário',
                    'Transporte imediato'
                ]
            },
            BLACK: {
                name: 'Preto',
                color: '#1C1C1E',
                priority: 'Óbito',
                description: 'Sinais evidentes de óbito',
                actions: [
                    'Registro da ocorrência',
                    'Aguardar autorização médica',
                    'Preservação da cena'
                ]
            }
        },

        // Critérios de avaliação
        CRITERIA: {
            CONSCIOUSNESS: {
                ALERT: { text: 'Alerta', score: 0 },
                VOICE: { text: 'Responde à voz', score: 1 },
                PAIN: { text: 'Responde à dor', score: 2 },
                UNCONSCIOUS: { text: 'Inconsciente', score: 4 }
            },
            BREATHING: {
                NORMAL: { text: 'Normal', score: 0 },
                FAST: { text: 'Rápida', score: 1 },
                SLOW: { text: 'Lenta', score: 2 },
                ABSENT: { text: 'Ausente', score: 4 }
            },
            CIRCULATION: {
                NORMAL: { text: 'Normal', score: 0 },
                WEAK: { text: 'Pulso fraco', score: 1 },
                BLEEDING: { text: 'Hemorragia', score: 3 },
                ABSENT: { text: 'Pulso ausente', score: 4 }
            },
            SYMPTOMS: {
                NONE: { text: 'Nenhum específico', score: 0 },
                STROKE: { text: 'Sinais de AVC', score: 3 },
                HEART_ATTACK: { text: 'Infarto agudo', score: 4 },
                TRAUMA: { text: 'Trauma significativo', score: 2 },
                BURN: { text: 'Queimadura', score: 2 },
                CONVULSION: { text: 'Convulsão', score: 2 }
            }
        }
    },

    // Tipos de Ocorrência
    OCCURRENCE_TYPES: {
        TRANSIT: {
            id: 'transit',
            name: '🚗 Acidente de Trânsito',
            description: 'Colisões, atropelamentos, capotamentos',
            protocols: ['SBV', 'Trauma', 'Extricacao']
        },
        FALL: {
            id: 'fall',
            name: '⬇️ Queda',
            description: 'Quedas de altura, mesmo nível',
            protocols: ['SBV', 'Trauma', 'Coluna']
        },
        VIOLENCE: {
            id: 'violence',
            name: '⚔️ Violência Interpessoal',
            description: 'Armas brancas, armas de fogo, agressão',
            protocols: ['SBV', 'Trauma', 'Hemorragia']
        },
        CARDIAC: {
            id: 'cardiac',
            name: '❤️ IAM/AVC',
            description: 'Infarto agudo do miocárdio, acidente vascular cerebral',
            protocols: ['SBV', 'Cardiovascular', 'Neurologico']
        },
        CONVULSION: {
            id: 'convulsion',
            name: '⚡ Crise Convulsiva',
            description: 'Convulsões tônico-clônicas, status epilético',
            protocols: ['SBV', 'Neurologico']
        },
        RESPIRATORY: {
            id: 'respiratory',
            name: '🫁 Dificuldade Respiratória',
            description: 'Dispneia, asma, bronquite',
            protocols: ['SBV', 'Respiratorio']
        },
        BURN: {
            id: 'burn',
            name: '🔥 Queimadura',
            description: 'Térmicas, químicas, elétricas',
            protocols: ['SBV', 'Queimadura', 'Toxico']
        },
        DROWNING: {
            id: 'drowning',
            name: '💧 Afogamento',
            description: 'Submersão, quase afogamento',
            protocols: ['SBV', 'Afogamento', 'Hipotermia']
        },
        ELECTRIC: {
            id: 'electric',
            name: '⚡ Choque Elétrico',
            description: 'Corrente elétrica, descarga elétrica',
            protocols: ['SBV', 'Eletrico', 'Queimadura']
        },
        POISONING: {
            id: 'poisoning',
            name: '☠️ Intoxicação',
            description: 'Substâncias tóxicas, medicamentos',
            protocols: ['SBV', 'Toxico']
        },
        PEDIATRIC: {
            id: 'pediatric',
            name: '👶 Emergência Pediátrica',
            description: 'Crianças e adolescentes',
            protocols: ['SBV', 'Pediatrico']
        },
        OBSTETRIC: {
            id: 'obstetric',
            name: '🤱 Emergência Obstétrica',
            description: 'Parto iminente, complicações gestacionais',
            protocols: ['SBV', 'Obstetrico']
        }
    },

    // Configurações de Interface
    UI: {
        // Cores do tema
        COLORS: {
            PRIMARY: '#007AFF',
            SECONDARY: '#34C759',
            DANGER: '#FF3B30',
            WARNING: '#FF9500',
            DARK: '#1C1C1E',
            LIGHT: '#F2F2F7',
            GRAY: '#8E8E93'
        },

        // Animações
        ANIMATIONS: {
            DURATION: 300,
            EASING: 'cubic-bezier(0.4, 0, 0.2, 1)',
            FADE_IN: 'fadeInUp 0.5s ease-out',
            PULSE: 'pulse 2s infinite'
        },

        // Layout
        LAYOUT: {
            BORDER_RADIUS: '12px',
            SHADOW: '0 4px 20px rgba(0, 0, 0, 0.1)',
            MAX_WIDTH: '1200px',
            CONTAINER_PADDING: '20px'
        }
    },

    // Configurações do Banco de Dados
    DATABASE: {
        NAME: 'ProtocoloAPH',
        VERSION: 1,
        STORES: {
            OCCURRENCES: {
                name: 'occurrences',
                keyPath: 'id',
                autoIncrement: true,
                indexes: [
                    { name: 'date', keyPath: 'date', unique: false },
                    { name: 'triageColor', keyPath: 'triageColor', unique: false },
                    { name: 'type', keyPath: 'type', unique: false }
                ]
            },
            SETTINGS: {
                name: 'settings',
                keyPath: 'key',
                autoIncrement: false
            }
        }
    },

    // Configurações do PWA
    PWA: {
        NAME: 'PROTOCOLO APH - Triagem Pré-Hospitalar',
        SHORT_NAME: 'PROTOCOLO APH',
        DESCRIPTION: 'Aplicativo PWA para triagem e avaliação pré-hospitalar de vítimas',
        THEME_COLOR: '#007AFF',
        BACKGROUND_COLOR: '#007AFF',
        DISPLAY: 'standalone',
        ORIENTATION: 'portrait-primary',
        SCOPE: '/',
        START_URL: '/'
    },

    // Configurações de Segurança
    SECURITY: {
        // Avisos legais
        DISCLAIMERS: {
            MEDICAL: 'Este aplicativo não faz diagnóstico médico e não substitui o treinamento adequado em Suporte Básico de Vida (SBV) e Atendimento Pré-Hospitalar (APH).',
            RESPONSIBILITY: 'Sempre siga os protocolos oficiais da sua instituição e as diretrizes do médico regulador.',
            DATA: 'Todos os dados são armazenados localmente no dispositivo e não são transmitidos remotamente.'
        },

        // Permissões necessárias
        PERMISSIONS: {
            GEOLOCATION: true,
            NOTIFICATIONS: true,
            CLIPBOARD: false
        }
    },

    // Configurações de Exportação
    EXPORT: {
        PDF: {
            FORMAT: 'a4',
            ORIENTATION: 'portrait',
            MARGIN: 20,
            FONT_SIZE: {
                TITLE: 20,
                SUBTITLE: 16,
                BODY: 12,
                FOOTER: 10
            }
        },
        FILENAME: {
            PREFIX: 'APH',
            SUFFIX: function() {
                return new Date().toISOString().split('T')[0];
            }
        }
    }
};

// Funções utilitárias para configuração
const Config = {
    // Obter configuração por path
    get: function(path) {
        return path.split('.').reduce((obj, key) => obj && obj[key], CONFIG);
    },

    // Obter cor de triagem
    getTriageColor: function(color) {
        return CONFIG.TRIAGE.COLORS[color.toUpperCase()] || CONFIG.TRIAGE.COLORS.GREEN;
    },

    // Obter tipo de ocorrência
    getOccurrenceType: function(type) {
        return CONFIG.OCCURRENCE_TYPES[type.toUpperCase()] || null;
    },

    // Obter todos os tipos de ocorrência
    getAllOccurrenceTypes: function() {
        return Object.values(CONFIG.OCCURRENCE_TYPES);
    },

    // Obter critérios de avaliação
    getAssessmentCriteria: function() {
        return CONFIG.TRIAGE.CRITERIA;
    },

    // Obter configurações do banco de dados
    getDatabaseConfig: function() {
        return CONFIG.DATABASE;
    },

    // Obter configurações do PWA
    getPWAConfig: function() {
        return CONFIG.PWA;
    },

    // Validar configurações
    validate: function() {
        const required = [
            'APP.NAME',
            'DATABASE.NAME',
            'PWA.NAME'
        ];

        return required.every(path => this.get(path));
    }
};

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
    window.Config = Config;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, Config };
}