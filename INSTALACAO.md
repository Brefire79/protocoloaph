# PROTOCOLO APH - Guia de Instalação e Uso

## 📋 Visão Geral

Este guia fornece instruções detalhadas para instalar, configurar e usar o aplicativo PROTOCOLO APH no VS Code.

## 🚀 Instalação Rápida (Método Automático)

### 1. Baixar e Executar Script
```bash
# No terminal do VS Code, execute:
./setup-project.sh
```

### 2. Abrir no Navegador
```bash
# Opção 1 - Python (recomendado)
python -m http.server 8000

# Opção 2 - Node.js
npx http-server -p 8000

# Opção 3 - Live Server (VS Code)
# Instale a extensão "Live Server" e clique em "Go Live"
```

### 3. Acessar Aplicativo
Abra seu navegador e acesse: `http://localhost:8000`

## 📁 Instalação Manual (Método Detalhado)

### Passo 1: Criar Estrutura
```bash
# Criar pasta do projeto
mkdir protocolo-aph
cd protocolo-aph

# Criar arquivos necessários
touch index.html app.js manifest.json sw.js README.md
```

### Passo 2: Copiar Conteúdo
1. Abra cada arquivo no VS Code
2. Copie o conteúdo dos arquivos fornecidos
3. Cole nos arquivos correspondentes

### Passo 3: Configurar VS Code
```bash
# Criar pasta de configuração
mkdir .vscode

# Criar arquivos de configuração
touch .vscode/settings.json
touch .vscode/extensions.json
```

## 🛠️ Configuração do Ambiente

### Extensões Recomendadas
1. **Live Server** - Servidor de desenvolvimento
2. **Auto Rename Tag** - Renomear tags HTML automaticamente
3. **Path Intellisense** - Autocompletar caminhos de arquivos
4. **HTML CSS Support** - Suporte para CSS em HTML
5. **Error Lens** - Mostrar erros inline

### Configurações do VS Code
```json
// .vscode/settings.json
{
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "files.trimTrailingWhitespace": true,
  "html.format.wrapAttributes": "force-aligned"
}
```

## 📱 Como Usar o Aplicativo

### 1. Tela Inicial
- Visualize as funcionalidades disponíveis
- Leia os avisos importantes
- Acesse as configurações iniciais

### 2. Nova Ocorrência
- **Selecione o Tipo**: Escolha entre 12 tipos de ocorrência
- **Preencha Dados**: Informe talão, VTR e endereço
- **Obtenha Localização**: Use o botão de geolocalização
- **Inicie Avaliação**: Prossiga para o wizard de triagem

### 3. Wizard de Triagem (4 Passos)

#### Passo 1: Consciência
- 😊 Alerta
- 🔊 Responde à voz
- 😣 Responde à dor
- 😴 Inconsciente

#### Passo 2: Respiração
- ✅ Normal
- ⚡ Rápida
- 🐌 Lenta
- ❌ Ausente

#### Passo 3: Circulação
- ❤️ Normal
- 💔 Pulso fraco
- 🩸 Hemorragia
- 💀 Pulso ausente

#### Passo 4: Sintomas
- 🧠 Sinais de AVC
- 💔 Infarto agudo
- 💥 Trauma significativo
- 🔥 Queimadura
- ⚡ Convulsão
- ✅ Nenhum específico

### 4. Resultado da Triagem
- **Classificação por Cor**: Verde, Amarelo, Laranja, Vermelho, Preto
- **Ações Recomendadas**: Protocolo específico para cada situação
- **Exportação**: Gere PDF ou salve localmente

### 5. Histórico
- Visualize ocorrências anteriores
- Filtre por data ou tipo
- Exporte relatórios

### 6. Configurações
- Informe dados profissionais
- Configure unidade/organização
- Gerencie permissões

## 🎯 Funcionalidades Avançadas

### PWA (Progressive Web App)
- **Instalação**: Adicione à tela inicial do dispositivo
- **Offline**: Funciona sem conexão com internet
- **Notificações**: Receba alertas importantes
- **Sincronização**: Dados sincronizados em segundo plano

### IndexedDB
- **Armazenamento Local**: Todos os dados ficam no dispositivo
- **Backup Automático**: Dados salvos automaticamente
- **Exportação**: Gere relatórios em PDF

### Geolocalização
- **Captura Automática**: Coordenadas GPS da ocorrência
- **Precisão**: Informações de localização detalhadas
- **Privacidade**: Dados não são compartilhados

## 🔧 Solução de Problemas

### Problemas Comuns

#### Aplicativo não inicia
```bash
# Verifique se está usando um servidor HTTP
python -m http.server 8000

# Verifique erros no console do navegador
F12 → Console
```

#### PWA não instala
1. Use HTTPS ou localhost
2. Verifique o manifest.json
3. Teste o Service Worker
4. Use Chrome ou Edge

#### IndexedDB erro
1. Limpe os dados do navegador
2. Verifique permissões
3. Reinicie o aplicativo

#### PDF não gera
1. Verifique jsPDF no console
2. Teste em outro navegador
3. Verifique permissões

### Debug Mode
```javascript
// No console do navegador
localStorage.setItem('debug', 'true');
// Recarregue a página
```

## 📚 Recursos Adicionais

### Documentação
- [PWA Docs](https://web.dev/progressive-web-apps/)
- [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

### Comunidades
- Stack Overflow: Tag `progressive-web-apps`
- Reddit: r/PWA
- GitHub: Projetos open source PWA

### Ferramentas
- [PWA Builder](https://www.pwabuilder.com/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Web.dev](https://web.dev/)

## 🎨 Personalização

### Cores do Tema
Edite as variáveis CSS em `index.html`:
```css
:root {
  --primary: #007AFF;      /* Azul principal */
  --secondary: #34C759;    /* Verde */
  --danger: #FF3B30;       /* Vermelho */
  --warning: #FF9500;      /* Laranja */
  /* ... outras cores */
}
```

### Lógica de Triagem
Edite a função `calculateTriage()` em `app.js`:
```javascript
// Ajuste os critérios de classificação
if (condition) {
  color = 'red';
  priority = 'Alta';
  // ...
}
```

### Tipos de Ocorrência
Adicione novos tipos no objeto `OCCURRENCE_TYPES`:
```javascript
NEW_TYPE: {
  id: 'new-type',
  name: '🆕 Nova Ocorrência',
  description: 'Descrição da ocorrência',
  protocols: ['SBV', 'Protocolo Específico']
}
```

## 🔒 Segurança e Privacidade

### Avisos Legais
- ✅ Não faz diagnóstico médico
- ✅ Não substitui treinamento em SBV/APH
- ✅ Apenas ferramenta de apoio
- ✅ Dados armazenados localmente

### Conformidade
- LGPD (Lei Geral de Proteção de Dados)
- HIPAA (EUA - opcional)
- GDPR (UE - opcional)

### Boas Práticas
1. **Backup Regular**: Exporte dados importantes
2. **Atualizações**: Mantenha o aplicativo atualizado
3. **Treinamento**: Capacite os usuários
4. **Auditoria**: Revise logs periodicamente

## 📞 Suporte

### Documentação Interna
- `README.md`: Documentação geral
- `COMANDOS_VS_CODE.md`: Comandos do VS Code
- `config.js`: Configurações personalizáveis

### Suporte Técnico
Para questões técnicas:
1. Verifique a documentação
2. Teste em ambiente de desenvolvimento
3. Consulte logs e erros
4. Contate o desenvolvedor

### Treinamento
Para treinamento de usuários:
1. Manual do usuário
2. Vídeos tutoriais
3. Sessões práticas
4. Material de apoio

---

## ⚠️ Aviso Importante

**Este aplicativo é uma ferramenta de apoio profissional e não substitui:**
- Treinamento adequado em Suporte Básico de Vida (SBV)
- Certificação em Atendimento Pré-Hospitalar (APH)
- Protocolos oficiais da instituição
- Diretrizes do médico regulador

**Sempre siga as normas e procedimentos estabelecidos pela sua corporação e autoridades de saúde locais.**

---

**Última atualização**: Novembro 2024
**Versão**: 1.0.0
**Compatibilidade**: Navegadores modernos (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)