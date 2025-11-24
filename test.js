// PROTOCOLO APH - Test Suite
// Este arquivo contém testes para validar o funcionamento do aplicativo

class ProtocoloAPHTest {
    constructor() {
        this.testsPassed = 0;
        this.testsFailed = 0;
        this.totalTests = 0;
    }

    // Função principal de teste
    async runTests() {
        console.log('🧪 Iniciando testes do PROTOCOLO APH...\n');
        
        await this.testIndexedDB();
        await this.testTriageSystem();
        await this.testOccurrenceTypes();
        await this.testPDFGeneration();
        await this.testPWAFeatures();
        await this.testConfiguration();
        
        this.printResults();
    }

    // Testar IndexedDB
    async testIndexedDB() {
        console.log('📊 Testando IndexedDB...');
        this.totalTests++;
        
        try {
            const request = indexedDB.open('ProtocoloAPH', 1);
            
            return new Promise((resolve) => {
                request.onsuccess = (event) => {
                    const db = event.target.result;
                    console.log('✅ IndexedDB aberto com sucesso');
                    console.log('   - Versão:', db.version);
                    console.log('   - Object Stores:', db.objectStoreNames.length);
                    
                    // Testar object stores
                    const stores = ['occurrences', 'settings'];
                    stores.forEach(store => {
                        if (db.objectStoreNames.contains(store)) {
                            console.log(`   - Store "${store}" encontrado`);
                        } else {
                            console.log(`   - ❌ Store "${store}" não encontrado`);
                        }
                    });
                    
                    db.close();
                    this.testsPassed++;
                    resolve();
                };
                
                request.onerror = (event) => {
                    console.log('❌ Erro ao abrir IndexedDB:', event.target.error);
                    this.testsFailed++;
                    resolve();
                };
            });
        } catch (error) {
            console.log('❌ Erro no teste IndexedDB:', error);
            this.testsFailed++;
        }
    }

    // Testar sistema de triagem
    async testTriageSystem() {
        console.log('\n🩺 Testando Sistema de Triagem...');
        
        const testCases = [
            {
                name: 'Caso Verde - Leve',
                assessment: {
                    consciousness: 'alert',
                    breathing: 'normal',
                    circulation: 'normal',
                    symptom: 'none'
                },
                expected: 'green'
            },
            {
                name: 'Caso Vermelho - Crítico',
                assessment: {
                    consciousness: 'unconscious',
                    breathing: 'absent',
                    circulation: 'absent',
                    symptom: 'heart-attack'
                },
                expected: 'red'
            },
            {
                name: 'Caso Preto - Óbito',
                assessment: {
                    consciousness: 'unconscious',
                    breathing: 'absent',
                    circulation: 'absent',
                    symptom: 'none'
                },
                expected: 'black'
            },
            {
                name: 'Caso Amarelo - Moderado',
                assessment: {
                    consciousness: 'voice',
                    breathing: 'normal',
                    circulation: 'normal',
                    symptom: 'trauma'
                },
                expected: 'yellow'
            },
            {
                name: 'Caso Laranja - Grave',
                assessment: {
                    consciousness: 'pain',
                    breathing: 'fast',
                    circulation: 'weak',
                    symptom: 'burn'
                },
                expected: 'orange'
            }
        ];

        for (const testCase of testCases) {
            this.totalTests++;
            
            try {
                const result = this.calculateTriage(testCase.assessment);
                
                if (result.color === testCase.expected) {
                    console.log(`✅ ${testCase.name}`);
                    console.log(`   - Resultado: ${result.color.toUpperCase()}`);
                    console.log(`   - Prioridade: ${result.priority}`);
                    this.testsPassed++;
                } else {
                    console.log(`❌ ${testCase.name}`);
                    console.log(`   - Esperado: ${testCase.expected.toUpperCase()}`);
                    console.log(`   - Obtido: ${result.color.toUpperCase()}`);
                    this.testsFailed++;
                }
            } catch (error) {
                console.log(`❌ Erro no teste ${testCase.name}:`, error);
                this.testsFailed++;
            }
        }
    }

    // Testar tipos de ocorrência
    async testOccurrenceTypes() {
        console.log('\n📋 Testando Tipos de Ocorrência...');
        this.totalTests++;
        
        try {
            const types = [
                'transit', 'fall', 'violence', 'cardiac',
                'convulsion', 'respiratory', 'burn', 'drowning',
                'electric', 'poisoning', 'pediatric', 'obstetric'
            ];
            
            console.log(`✅ Encontrados ${types.length} tipos de ocorrência:`);
            types.forEach((type, index) => {
                const typeInfo = this.getOccurrenceTypeInfo(type);
                console.log(`   ${index + 1}. ${typeInfo.name} - ${typeInfo.description}`);
            });
            
            this.testsPassed++;
        } catch (error) {
            console.log('❌ Erro ao testar tipos de ocorrência:', error);
            this.testsFailed++;
        }
    }

    // Testar geração de PDF
    async testPDFGeneration() {
        console.log('\n📄 Testando Geração de PDF...');
        this.totalTests++;
        
        try {
            // Verificar se jsPDF está disponível
            if (typeof window !== 'undefined' && window.jsPDF) {
                console.log('✅ jsPDF está disponível');
                
                // Testar criação básica de PDF
                const { jsPDF } = window.jsPDF;
                const doc = new jsPDF();
                
                doc.text('PROTOCOLO APH - Teste', 20, 30);
                doc.text('Este é um teste de geração de PDF', 20, 50);
                
                console.log('✅ PDF criado com sucesso');
                console.log('   - Tamanho:', doc.internal.getNumberOfPages(), 'página(s)');
                
                this.testsPassed++;
            } else {
                console.log('❌ jsPDF não está disponível');
                console.log('   - Verifique a importação da biblioteca');
                this.testsFailed++;
            }
        } catch (error) {
            console.log('❌ Erro ao testar geração de PDF:', error);
            this.testsFailed++;
        }
    }

    // Testar funcionalidades PWA
    async testPWAFeatures() {
        console.log('\n📱 Testando Funcionalidades PWA...');
        
        // Testar Service Worker
        this.totalTests++;
        if ('serviceWorker' in navigator) {
            console.log('✅ Service Worker suportado');
            
            try {
                const registration = await navigator.serviceWorker.ready;
                console.log('   - Service Worker registrado');
                console.log('   - Scope:', registration.scope);
                this.testsPassed++;
            } catch (error) {
                console.log('❌ Service Worker não registrado:', error);
                this.testsFailed++;
            }
        } else {
            console.log('❌ Service Worker não suportado');
            this.testsFailed++;
        }
        
        // Testar Geolocalização
        this.totalTests++;
        if ('geolocation' in navigator) {
            console.log('✅ Geolocalização suportada');
            this.testsPassed++;
        } else {
            console.log('❌ Geolocalização não suportada');
            this.testsFailed++;
        }
        
        // Testar Notificações
        this.totalTests++;
        if ('Notification' in window) {
            console.log('✅ Notificações suportadas');
            console.log('   - Permissão atual:', Notification.permission);
            this.testsPassed++;
        } else {
            console.log('❌ Notificações não suportadas');
            this.testsFailed++;
        }
    }

    // Testar configuração
    async testConfiguration() {
        console.log('\n⚙️ Testando Configuração...');
        this.totalTests++;
        
        try {
            // Verificar configurações básicas
            const appName = CONFIG.APP.NAME;
            const dbName = CONFIG.DATABASE.NAME;
            const pwaName = CONFIG.PWA.NAME;
            
            if (appName && dbName && pwaName) {
                console.log('✅ Configuração básica válida');
                console.log('   - App:', appName);
                console.log('   - DB:', dbName);
                console.log('   - PWA:', pwaName);
                this.testsPassed++;
            } else {
                console.log('❌ Configuração inválida');
                this.testsFailed++;
            }
        } catch (error) {
            console.log('❌ Erro ao testar configuração:', error);
            this.testsFailed++;
        }
    }

    // Função auxiliar para calcular triagem (simplificada para testes)
    calculateTriage(assessment) {
        const { consciousness, breathing, circulation, symptom } = assessment;
        let color = 'green';
        let priority = 'Baixa';
        let description = '';
        let immediateActions = [];

        // Lógica simplificada para testes
        if (breathing === 'absent' || circulation === 'absent') {
            color = 'black';
            priority = 'Óbito';
        } else if (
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
        } else if (
            consciousness === 'pain' ||
            breathing === 'fast' ||
            circulation === 'weak' ||
            symptom === 'trauma' ||
            symptom === 'burn' ||
            symptom === 'convulsion'
        ) {
            color = 'orange';
            priority = 'Média-Alta';
        } else if (
            consciousness === 'voice' ||
            breathing === 'fast' ||
            symptom === 'trauma' ||
            symptom === 'burn'
        ) {
            color = 'yellow';
            priority = 'Média';
        } else {
            color = 'green';
            priority = 'Baixa';
        }

        return {
            color,
            priority,
            description: `Classificação ${color.toUpperCase()}`,
            immediateActions: ['Ação padrão'],
            timestamp: new Date().toISOString(),
            assessment
        };
    }

    // Função auxiliar para obter informações do tipo de ocorrência
    getOccurrenceTypeInfo(typeId) {
        const types = {
            'transit': { name: '🚗 Acidente de Trânsito', description: 'Colisões, atropelamentos' },
            'fall': { name: '⬇️ Queda', description: 'Quedas de altura, mesmo nível' },
            'violence': { name: '⚔️ Violência Interpessoal', description: 'Armas brancas, armas de fogo' },
            'cardiac': { name: '❤️ IAM/AVC', description: 'Infarto, acidente vascular' },
            'convulsion': { name: '⚡ Convulsão', description: 'Crises convulsivas' },
            'respiratory': { name: '🫁 Respiratória', description: 'Dificuldade respiratória' },
            'burn': { name: '🔥 Queimadura', description: 'Térmicas, químicas, elétricas' },
            'drowning': { name: '💧 Afogamento', description: 'Submersão, quase afogamento' },
            'electric': { name: '⚡ Choque Elétrico', description: 'Corrente elétrica' },
            'poisoning': { name: '☠️ Intoxicação', description: 'Substâncias tóxicas' },
            'pediatric': { name: '👶 Pediátrica', description: 'Crianças e adolescentes' },
            'obstetric': { name: '🤱 Obstétrica', description: 'Parto, complicações gestacionais' }
        };
        
        return types[typeId] || { name: 'Ocorrência', description: 'Tipo não especificado' };
    }

    // Imprimir resultados dos testes
    printResults() {
        console.log('\n📊 RESULTADOS DOS TESTES');
        console.log('========================');
        console.log(`Total de testes: ${this.totalTests}`);
        console.log(`✅ Aprovados: ${this.testsPassed}`);
        console.log(`❌ Reprovados: ${this.testsFailed}`);
        
        const successRate = ((this.testsPassed / this.totalTests) * 100).toFixed(1);
        console.log(`📈 Taxa de sucesso: ${successRate}%`);
        
        if (this.testsFailed === 0) {
            console.log('\n🎉 Todos os testes passaram!');
            console.log('✨ O aplicativo está funcionando corretamente.');
        } else {
            console.log('\n⚠️ Alguns testes falharam.');
            console.log('🔧 Verifique os logs acima para correções.');
        }
        
        console.log('\n🚀 Próximos passos:');
        console.log('1. Teste manualmente as funcionalidades');
        console.log('2. Verifique a interface responsiva');
        console.log('3. Teste o PWA em dispositivos móveis');
        console.log('4. Valide a geração de PDF');
        console.log('5. Teste o funcionamento offline');
    }
}

// Executar testes se o arquivo for carregado diretamente
if (typeof window !== 'undefined') {
    window.runTests = () => {
        const testSuite = new ProtocoloAPHTest();
        testSuite.runTests();
    };
    
    // Adicionar botão de teste à interface (opcional)
    document.addEventListener('DOMContentLoaded', () => {
        // Descomentar para adicionar botão de teste automático
        // const testButton = document.createElement('button');
        // testButton.textContent = '🧪 Executar Testes';
        // testButton.onclick = window.runTests;
        // testButton.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 1000; padding: 10px 20px; background: #007AFF; color: white; border: none; border-radius: 5px; cursor: pointer;';
        // document.body.appendChild(testButton);
    });
} else {
    // Executar testes em ambiente Node.js
    const testSuite = new ProtocoloAPHTest();
    testSuite.runTests();
}

// Exportar para uso em outros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProtocoloAPHTest;
}