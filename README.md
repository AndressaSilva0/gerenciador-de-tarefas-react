<div align="center">
  <img src="https://img.icons8.com/ios-filled/100/7B2CBF/todo-list.png" width="80" height="80" />
  
  # ✨ Gerenciador de Tarefas ✨
  
  <p><i>Um organizador de tarefas elegante, funcional e moderno construído com React.</i></p>

[Tecnologias](#-tecnologias) • [Funcionalidades](#-funcionalidades) • [Como Rodar](#-como-rodar) • [Estrutura](#-estrutura)

</div>

---

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido para facilitar a organização do dia a dia com uma interface **Premium**, utilizando uma paleta de cores _Elegant Purple_. Ele evoluiu de um simples estado local para uma integração completa com uma API simulada, garantindo persistência e robustez.

<div style="background-color: #fdf4ff; padding: 20px; border-radius: 10px; border-left: 5px solid #7B2CBF; color: #3C096C;">
  <h3 style="color: #3C096C; margin-top: 0;">💎 Design System</h3>
  <p style="color: #3C096C; margin-bottom: 0;">O foco visual está em tons de roxo vibrante e lilás, utilizando sombras suaves e transições fluidas para proporcionar uma experiência de usuário (UX) relaxante e intuitiva.</p>
</div>

---

## 🚀 Tecnologias

O projeto utiliza o que há de mais moderno no ecossistema React:

| Tecnologia                                                                                                            | Descrição                               |
| :-------------------------------------------------------------------------------------------------------------------- | :-------------------------------------- |
| ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)                     | Biblioteca para interfaces de usuário.  |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)                         | Build tool e dev server ultra-rápido.   |
| ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)     | Framework CSS utilitário.               |
| ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=react-router&logoColor=white) | Navegação e roteamento dinâmico.        |
| ![JSON Server](https://img.shields.io/badge/JSON_Server-000000?style=flat-square&logo=json&logoColor=white)           | Fake API para desenvolvimento frontend. |
| ![Lucide](https://img.shields.io/badge/Lucide_React-7B2CBF?style=flat-square&logo=lucide&logoColor=white)             | Biblioteca de ícones moderna.           |

---

## 🌟 Funcionalidades

- ✅ **CRUD Completo**: Adicione, visualize e delete tarefas.
- 🌓 **Toggle de Estado**: Marque tarefas como concluídas com um clique (com feedback visual de ícone).
- 📖 **Página de Detalhes**: Visualize informações específicas de cada tarefa através de rotas dinâmicas.
- 💾 **Persistência de Dados**: Integração com API (db.json) para que seus dados nunca se percam.
- 🎨 **Interface Responsiva**: Design que se adapta perfeitamente a diferentes tamanhos de tela.

---

## 🛠️ Como Rodar o Projeto

1. **Clone o repositório:**

   ```bash
   git clone [url-do-seu-repo]
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Inicie a API (JSON Server):**
   _(Em um terminal separado)_

   ```bash
   npx json-server db.json
   ```

4. **Inicie o Frontend:**
   ```bash
   npm run dev
   ```

---

## 📂 Estrutura de Pastas

```text
src/
├── components/     # Componentes reutilizáveis (Input, Button, Tasks...)
├── pages/          # Páginas principais (Home, Details)
├── App.jsx         # Lógica central e gerenciamento de estado
└── main.jsx        # Configuração de rotas e renderização inicial
```

---

<div align="center">
  <p>Feito com 💜 por Andressa</p>
</div>
