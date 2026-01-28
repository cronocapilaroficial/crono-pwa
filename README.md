# 🌸 CRONO - Cronograma Capilar

**Rotina capilar possível para a vida real**

Uma Progressive Web App (PWA) para ajudar você a organizar seu cronograma capilar com hidratação, nutrição e reconstrução.

## 📱 Sobre o App

CRONO é uma aplicação web progressiva que ajuda você a manter uma rotina de cuidados capilares equilibrada através do método do cronograma capilar.

### O que é Cronograma Capilar?

Um método de cuidado capilar que alterna entre três tipos de tratamento:

- 💧 **Hidratação**: Reposição de água nos fios
- 🥥 **Nutrição**: Reposição de lipídios
- 💪 **Reconstrução**: Reposição de proteínas

## ✨ Funcionalidades

- ✅ Registre seus tratamentos capilares
- 📅 Acompanhe o histórico com data e hora
- 💾 Dados salvos localmente no seu dispositivo
- 📱 Instalável como app nativo
- 🔄 Funciona offline
- 🎨 Design responsivo e moderno

## 🚀 Como Usar

### Acesso Online

1. Acesse o site do CRONO
2. Para instalar como app, clique no botão "Instalar" quando aparecer
3. O app ficará disponível na sua tela inicial

### Uso Local

1. Clone este repositório:
```bash
git clone https://github.com/cronocapilaroficial/crono-pwa.git
cd crono-pwa
```

2. Inicie um servidor HTTP local:
```bash
# Com Python 3
python3 -m http.server 8080

# Ou com Node.js
npx http-server -p 8080
```

3. Acesse `http://localhost:8080` no seu navegador

## 📁 Estrutura do Projeto

```
crono-pwa/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── app.js              # Lógica da aplicação
├── manifest.json       # Configuração PWA
├── service-worker.js   # Service Worker para cache offline
├── icons/              # Ícones do app
│   ├── icon-192.png
│   └── icon-512.png
└── README.md           # Este arquivo
```

## 🛠️ Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript (ES6+)
- Service Worker API
- Web Storage API (localStorage)
- PWA Manifest

## 💡 Como Funciona

1. **Adicionar Tratamento**: Clique em "Marcar" no card do tratamento desejado
2. **Ver Histórico**: Todos os tratamentos ficam registrados com data e hora
3. **Remover Tratamento**: Clique em "Remover" ao lado do tratamento no histórico
4. **Dados Persistentes**: Suas informações são salvas automaticamente no navegador

## 🎨 Características do Design

- Tema rosa/coral com gradientes suaves
- Cards coloridos por tipo de tratamento:
  - Azul para Hidratação
  - Amarelo para Nutrição
  - Verde para Reconstrução
- Animações suaves e transições
- Layout responsivo para mobile, tablet e desktop
- Notificações de feedback para o usuário

## 📱 Instalação como PWA

O CRONO pode ser instalado como um app nativo no seu dispositivo:

### No Android (Chrome)
1. Abra o site no Chrome
2. Toque no menu (⋮) e selecione "Instalar app"
3. Ou toque no prompt "Adicionar à tela inicial"

### No iOS (Safari)
1. Abra o site no Safari
2. Toque no ícone de compartilhar
3. Selecione "Adicionar à Tela de Início"

### No Desktop (Chrome, Edge)
1. Clique no ícone de instalação na barra de endereço
2. Ou acesse Menu > Instalar CRONO

## 🔒 Privacidade

- Todos os dados são armazenados localmente no seu dispositivo
- Nenhuma informação é enviada para servidores externos
- Você tem controle total sobre seus dados

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 💖 Sobre

Desenvolvido com carinho para ajudar pessoas a manter seus cabelos saudáveis e bonitos através de uma rotina capilar organizada e possível para a vida real.

---

**CRONO** - Seu cronograma capilar 💖
