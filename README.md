# PROTOCOLO APH - Triagem Pré-Hospitalar

## Visão Geral

O PROTOCOLO APH é um aplicativo PWA (Progressive Web App) desenvolvido para apoiar socorristas no atendimento pré-hospitalar. O sistema permite registro rápido de ocorrências, avaliação de vítimas e classificação de gravidade seguindo protocolos médicos estabelecidos.

## Características Principais

### 🚀 Funcionalidades
- **Registro de Ocorrências**: Sistema completo para registro de dados da ocorrência
- **Triagem por Cores**: Classificação automática por gravidade (Verde, Amarelo, Laranja, Vermelho, Preto)
- **Avaliação Guiada**: Wizard em 4 passos para avaliação sistemática
- **Persistência Local**: Armazenamento seguro via IndexedDB
- **Geração de PDF**: Exportação local de relatórios
- **Funcionamento Offline**: PWA com capacidade offline completa
- **Geolocalização**: Captura automática de coordenadas GPS

### 🎨 Design e Interface
- **Design Apple-inspired**: Interface limpa e moderna
- **Responsivo**: Adaptado para dispositivos móveis
- **Animações Suaves**: Transições fluidas entre telas
- **Acessibilidade**: Contrastes adequados e tipografia legível

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna
- **CSS3**: Estilização com animações e efeitos visuais
- **JavaScript ES6+**: Lógica de aplicação com classes e módulos
- **IndexedDB**: Banco de dados local para persistência
- **Service Worker**: Funcionalidade PWA e offline
- **jsPDF**: Geração de PDFs no cliente
- **Web APIs**: Geolocalização, notificações, sincronização

## Estrutura do Projeto

```
/
├── index.html          # Página principal do aplicativo
├── app.js             # Lógica principal da aplicação
├── manifest.json      # Configuração do PWA
├── sw.js             # Service Worker para offline
└── README.md         # Documentação
```

## Sistema de Triagem

### Cores de Classificação

- **🟢 Verde**: Casos leves, sem risco imediato
- **🟡 Amarelo**: Casos moderados, potencial de agravamento
- **🟠 Laranja**: Casos graves, mas estáveis
- **🔴 Vermelho**: Emergências que ameaçam a vida
- **⚫ Preto**: Óbito confirmado ou sinais evidentes de morte

### Critérios de Avaliação

1. **Estado de Consciência**: Alerta, responde à voz, responde à dor, inconsciente
2. **Respiração**: Normal, rápida, lenta, ausente
3. **Circulação**: Normal, pulso fraco, hemorragia, pulso ausente
4. **Sintomas Específicos**: AVC, IAM, trauma, queimadura, convulsão

## Tipos de Ocorrência Suportados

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

## Instalação e Uso

### Como PWA
1. Acesse o aplicativo no navegador
2. Clique no prompt de instalação ou use "Adicionar à Tela Inicial"
3. O aplicativo será instalado como um app nativo

### Como Website
1. Abra o arquivo `index.html` em um navegador moderno
2. O aplicativo funcionará normalmente, mas sem funcionalidades PWA

## Requisitos do Sistema

### Navegadores Suportados
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Funcionalidades Necessárias
- JavaScript habilitado
- Suporte a IndexedDB
- Geolocalização (opcional)
- Service Worker (para PWA)

## Segurança e Conformidade

### Avisos Legais
- ✅ Não faz diagnóstico médico
- ✅ Não substitui treinamento em SBV/APH
- ✅ Apenas ferramenta de apoio ao socorrista
- ✅ Segue protocolos pré-hospitalares estabelecidos

### Privacidade
- Dados armazenados localmente
- Sem transmissão de dados sensíveis
- Geolocalização opcional e local
- Conformidade com LGPD

## Desenvolvimento

### Scripts Disponíveis
```bash
# Servir localmente
python -m http.server 8000
# ou
npx serve .

# Testar PWA
# Acesse http://localhost:8000
```

### Personalização
1. Edite `app.js` para modificar lógica de triagem
2. Ajuste cores em `index.html` (variáveis CSS)
3. Modifique protocolos seguindo diretrizes médicas

## Manutenção e Atualização

### Service Worker
- Versão atual: v1.0.0
- Cache automático de recursos
- Atualização em segundo plano
- Sincronização de dados pendente

### Banco de Dados
- IndexedDB com versionamento
- Estrutura modular para expansão
- Backup e restauração local

## Solução de Problemas

### Problemas Comuns
1. **PWA não instala**: Verifique HTTPS e manifest.json
2. **Offline não funciona**: Confirme Service Worker ativo
3. **PDF não gera**: Verifique jsPDF no console
4. **Localização falha**: Permissão do navegador

### Debug
```javascript
// Verificar Service Worker
navigator.serviceWorker.ready.then(registration => {
  console.log('SW Ready:', registration);
});

// Verificar IndexedDB
indexedDB.open('ProtocoloAPH').onsuccess = (e) => {
  console.log('DB Ready:', e.target.result);
};
```

## Contribuindo

1. Faça fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## Licença

Este projeto é desenvolvido para uso profissional em serviços de emergência. Consulte as regulamentações locais antes de implementar.

## Suporte

Para questões técnicas ou dúvidas sobre implementação:
- Documentação completa no código
- Comentários detalhados em Português
- Estrutura modular para fácil manutenção

---

**⚠️ Importante**: Este aplicativo é uma ferramenta de apoio e não substitui o treinamento adequado em Suporte Básico de Vida (SBV) e Atendimento Pré-Hospitalar (APH). Sempre siga os protocolos oficiais da sua instituição e as diretrizes do médico regulador.