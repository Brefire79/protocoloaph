# PROTOCOLO APH - Atalhos e Comandos Úteis

## 🚀 Comandos Rápidos para Desenvolvimento

### Iniciar Servidor de Desenvolvimento
```bash
# Python (recomendado)
python -m http.server 8000

# Python 3
python3 -m http.server 8000

# Node.js
npx http-server -p 8000

# Live Server (VS Code)
# Instale a extensão e use: Ctrl+Shift+P → "Live Server: Open with Live Server"
```

### Testar PWA
```bash
# Verificar Service Worker
# F12 → Application → Service Workers

# Testar offline
# F12 → Application → Service Workers → Marcar "Offline"

# Verificar IndexedDB
# F12 → Application → IndexedDB
```

### Debug JavaScript
```bash
# Console do navegador
F12 → Console

# Breakpoints
F12 → Sources → app.js → Clique na linha

# Network tab
F12 → Network → Verifique requisições
```

## 📝 Atalhos VS Code

### Gerais
```
Ctrl+P → Abrir arquivo rápido
Ctrl+Shift+P → Paleta de comandos
Ctrl+B → Alternar barra lateral
Ctrl+` → Terminal integrado
Ctrl+Shift+` → Novo terminal
Ctrl+K Ctrl+S → Atalhos de teclado
```

### Edição
```
Ctrl+D → Selecionar próxima ocorrência
Ctrl+Shift+L → Selecionar todas as ocorrências
Alt+↑/↓ → Mover linha para cima/baixo
Ctrl+Shift+K → Deletar linha
Ctrl+/ → Comentar/descomentar linha
Ctrl+Shift+Alt+↓/↑ → Copiar linha para cima/baixo
```

### Busca e Navegação
```
Ctrl+F → Buscar no arquivo
Ctrl+H → Buscar e substituir
Ctrl+Shift+F → Buscar em todos os arquivos
Ctrl+P → Navegar para arquivo
Ctrl+Shift+O → Navegar para símbolo
```

### Terminal
```
Ctrl+` → Mostrar/esconder terminal
Ctrl+Shift+` → Novo terminal
Ctrl+C → Cancelar comando
Ctrl+L → Limpar terminal
```

## 🎯 Comandos Específicos do Projeto

### Scripts Úteis
```bash
# Setup inicial
./setup-project.sh

# Verificar estrutura
ls -la

# Verificar permissões
ls -la setup-project.sh

# Tornar executável (se necessário)
chmod +x setup-project.sh
```

### Testes de Funcionalidade
```bash
# Testar PWA
# Abrir DevTools → Application → Manifest

# Testar IndexedDB
# DevTools → Application → IndexedDB → ProtocoloAPH

# Testar Service Worker
# DevTools → Application → Service Workers
```

### Comandos de Debug
```javascript
// No console do navegador
// Verificar versão do app
console.log('PROTOCOLO APH v1.0.0');

// Testar IndexedDB
indexedDB.open('ProtocoloAPH').onsuccess = (e) => {
  console.log('DB Ready:', e.target.result);
};

// Testar Service Worker
navigator.serviceWorker.ready.then(registration => {
  console.log('SW Ready:', registration);
});

// Limpar dados
localStorage.clear();
indexedDB.deleteDatabase('ProtocoloAPH');
```

## 📁 Navegação Rápida

### Arquivos Principais
```
index.html      → Interface principal
app.js         → Lógica JavaScript
manifest.json  → Configuração PWA
sw.js          → Service Worker
config.js      → Configurações
README.md      → Documentação
```

### Pastas Importantes
```
.vscode/       → Configurações do VS Code
├── settings.json
└── extensions.json
```

## 🔧 Comandos de Manutenção

### Limpar Cache
```bash
# Limpar cache do navegador
# F12 → Application → Storage → Clear site data

# Limpar Service Worker
# F12 → Application → Service Workers → Unregister
```

### Resetar Aplicativo
```javascript
// No console do navegador
// Limpar todos os dados
localStorage.clear();
sessionStorage.clear();
indexedDB.deleteDatabase('ProtocoloAPH');
caches.keys().then(keys => keys.forEach(key => caches.delete(key)));
```

### Backup de Dados
```javascript
// Exportar ocorrências
const exportData = async () => {
  const db = await indexedDB.open('ProtocoloAPH');
  const transaction = db.transaction(['occurrences'], 'readonly');
  const store = transaction.objectStore('occurrences');
  const occurrences = await store.getAll();
  
  const dataStr = JSON.stringify(occurrences, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(dataBlob);
  link.download = 'backup-ocorrencias.json';
  link.click();
};
```

## 📱 Comandos Mobile

### Instalação PWA
```bash
# Chrome/Edge
1. Abra o aplicativo no navegador
2. Clique no ícone de instalação na barra de endereços
3. Ou use: Menu → Instalar aplicativo

# Safari (iOS)
1. Compartilhar → Adicionar à Tela de Início
2. Confirmar nome e posição
```

### Testes Mobile
```bash
# Chrome DevTools
F12 → Toggle device toolbar (Ctrl+Shift+M)
Selecione dispositivo mobile
Teste responsividade

# Safari (Mac)
Develop → Enter Responsive Design Mode
```

## 🎨 Personalização Rápida

### Cores do Tema
```css
/* Em index.html, procure por :root */
:root {
  --primary: #007AFF;      /* Azul Apple */
  --secondary: #34C759;    /* Verde sucesso */
  --danger: #FF3B30;       /* Vermelho erro */
  --warning: #FF9500;      /* Laranja alerta */
  /* ... outras cores */
}
```

### Animações
```css
/* Ajustar velocidade de transição */
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Desativar animações */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🚀 Performance

### Otimizações
```javascript
// Lazy loading de imagens
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      imageObserver.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));
```

### Métricas
```bash
# Lighthouse (Chrome DevTools)
F12 → Lighthouse → Generate report

# Web Vitals
# Instale extensão Web Vitals
```

## 📊 Analytics (Opcional)

### Google Analytics
```javascript
// Adicionar em index.html
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GA_MEASUREMENT_ID');
```

### Métricas Customizadas
```javascript
// Track occurrence creation
const trackOccurrence = (type) => {
  gtag('event', 'occurrence_created', {
    'event_category': 'Occurrence',
    'event_label': type,
    'value': 1
  });
};
```

## 🔒 Segurança

### Content Security Policy
```html
<!-- Adicionar em index.html -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com;">
```

### HTTPS Local
```bash
# Usar mkcert para desenvolvimento local
mkcert -install
mkcert localhost
# Configurar servidor HTTPS
```

---

## 📞 Suporte Rápido

### Problemas Comuns
1. **PWA não instala**: Use HTTPS ou localhost
2. **Offline não funciona**: Verifique Service Worker
3. **Dados não salvam**: Verifique IndexedDB
4. **PDF não gera**: Verifique jsPDF

### Contato
- Documentação: README.md
- Comandos: COMANDOS_VS_CODE.md
- Instalação: INSTALACAO.md

**Lembre-se**: Este é um aplicativo profissional para uso em emergências médicas. Sempre siga os protocolos oficiais da sua instituição.