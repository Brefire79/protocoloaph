# PROTOCOLO APH - Comandos VS Code

## 🚀 Início Rápido

### Criar Estrutura do Projeto
```bash
# No terminal do VS Code, execute:
./setup-project.sh
```

### Abrir no Navegador
```bash
# Método 1 - Live Server (recomendado)
1. Instale a extensão "Live Server"
2. Clique com direito em index.html
3. Selecione "Open with Live Server"

# Método 2 - Python HTTP Server
python -m http.server 8000
# Acesse: http://localhost:8000

# Método 3 - Node.js http-server
npx http-server -p 8000
```

## 📝 Comandos Úteis no VS Code

### Atalhos de Teclado
```
# Navegação
Ctrl+P → Abrir arquivo rápido
Ctrl+Shift+P → Paleta de comandos
Ctrl+B → Alternar barra lateral
Ctrl+` → Terminal integrado

# Edição
Ctrl+D → Selecionar próxima ocorrência
Ctrl+Shift+L → Selecionar todas as ocorrências
Alt+↑/↓ → Mover linha para cima/baixo
Ctrl+Shift+K → Deletar linha
Ctrl+/ → Comentar/descomentar linha

# Busca
Ctrl+F → Buscar no arquivo
Ctrl+H → Buscar e substituir
Ctrl+Shift+F → Buscar em todos os arquivos
```

### Comandos da Paleta (Ctrl+Shift+P)
```
Preferences: Open Settings (JSON)
Extensions: Install Extensions
Terminal: Create New Terminal
File: Save All
Developer: Reload Window
```

## 🛠️ Configuração do Ambiente

### Instalar Extensões Recomendadas
1. Abra a paleta de comandos (Ctrl+Shift+P)
2. Digite: `Extensions: Show Recommended Extensions`
3. Instale todas as extensões listadas

### Configurar Live Server
1. Instale a extensão "Live Server"
2. Vá em File → Preferences → Settings
3. Procure por "liveServer.settings.port"
4. Defina a porta: `8000`
5. Procure por "liveServer.settings.wait"
6. Defina: `100ms`

### Configurar Emmet
```json
// settings.json
{
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  },
  "emmet.triggerExpansionOnTab": true
}
```

## 📁 Estrutura de Arquivos no VS Code

```
protocolo-aph/
├── 📄 index.html          # Interface principal
├── 📄 app.js             # Lógica JavaScript
├── 📄 manifest.json      # Config PWA
├── 📄 sw.js             # Service Worker
├── 📁 .vscode/          # Configurações VS Code
│   ├── settings.json    # Configurações do projeto
│   └── extensions.json  # Extensões recomendadas
├── 📄 README.md         # Documentação
├── 📄 COMANDOS_VS_CODE.md # Este arquivo
└── 📄 setup-project.sh  # Script de setup
```

## 🎯 Atalhos Específicos do Projeto

### Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento
Ctrl+Shift+P → "Live Server: Open with Live Server"

# Verificar PWA
Ctrl+Shift+P → "Developer: Toggle Developer Tools"
Application → Manifest → Check errors

# Debug JavaScript
F12 → Sources → app.js → Set breakpoints
```

### Testes
```bash
# Testar offline
1. Abra DevTools (F12)
2. Vá em Application → Service Workers
3. Marque "Offline"
4. Recarregue a página

# Testar IndexedDB
1. DevTools → Application → IndexedDB
2. Verifique os dados salvos
```

## 🔧 Personalização

### Cores do Tema
Edite `.vscode/settings.json`:
```json
{
  "workbench.colorCustomizations": {
    "activityBar.background": "#007AFF",
    "titleBar.activeBackground": "#007AFF",
    "titleBar.activeForeground": "#FFFFFF"
  }
}
```

### Atalhos Personalizados
```json
// keybindings.json
[
  {
    "key": "ctrl+shift+r",
    "command": "liveServer.command",
    "when": "editorTextFocus"
  }
]
```

## 🚨 Solução de Problemas

### Live Server não inicia
1. Verifique se a extensão está instalada
2. Reinicie o VS Code
3. Use a paleta: `Live Server: Stop Live Server`
4. Tente novamente

### PWA não funciona
1. Certifique-se de usar HTTPS ou localhost
2. Verifique o console para erros
3. Verifique o manifest.json
4. Teste o Service Worker

### IndexedDB erro
1. Limpe os dados do navegador
2. Verifique DevTools → Application
3. Reinicie o aplicativo

## 📚 Recursos Adicionais

### Documentação
- [VS Code Docs](https://code.visualstudio.com/docs)
- [PWA Docs](https://web.dev/progressive-web-apps/)
- [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

### Extensões Úteis
- Auto Rename Tag
- Bracket Pair Colorizer
- CSS Peek
- HTML CSS Support
- Live Server
- Path Intellisense
- Prettier
- ES7+ React/Redux/React-Native snippets

### Comandos Git (opcional)
```bash
# Inicializar repositório
git init
git add .
git commit -m "Initial commit: PROTOCOLO APH"

# Criar branch de desenvolvimento
git checkout -b develop
```

---

## 🎯 Checklist de Desenvolvimento

- [ ] Estrutura de arquivos criada
- [ ] VS Code configurado
- [ ] Extensões instaladas
- [ ] Servidor de teste funcionando
- [ ] PWA instalável
- [ ] IndexedDB funcionando
- [ ] PDF gerando corretamente
- [ ] Offline funcionando

**Dúvidas?** Consulte o arquivo `README.md` principal ou a documentação oficial do VS Code.