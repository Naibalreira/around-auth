# Ao Redor dos EUA — Registro e Autorização (web_project_around_auth)

Projeto do curso de Desenvolvimento Web da TripleTen (Sprint 17).

Continuação do projeto React "Ao Redor dos EUA" (Projeto 14). Agora o aplicativo tem **registro e login de usuários**: toda a funcionalidade principal fica disponível apenas para usuários autorizados, na rota raiz `/`.

## Funcionalidades

- **Registro** (`/signup`) e **login** (`/signin`) com e-mail e senha, usando a API de autenticação da TripleTen.
- **Rota protegida**: o componente `ProtectedRoute` protege a rota `/`. Usuários não autorizados são redirecionados para `/signin`, seja qual for a rota acessada.
- **Token JWT no armazenamento local**:
  - ao fazer login, o token é salvo no `localStorage`;
  - ao montar o `App`, o token salvo é verificado no endpoint `/users/me`. Se for válido, o usuário entra direto, sem precisar fazer login de novo;
  - ao sair, o token é removido e o usuário volta para `/signin`.
- **InfoTooltip**: janela modal que informa se o registro deu certo ou não (também aparece quando o login falha).
- **Cabeçalho** diferente para usuários autorizados (e-mail + botão "Sair") e não autorizados (link para "Inscrever-se" ou "Faça o login", dependendo da página).
- Funcionalidade anterior preservada: perfil, avatar, cartões, curtidas, exclusão e pop-ups.
- Layout responsivo com a metodologia BEM.

## Tecnologias

- React 19 (componentes funcionais, hooks `useState`, `useEffect`, `useContext`, `useRef`, Context API)
- React Router (`<Routes>`, `<Route>`, `<Navigate>`, `useNavigate`, `useLocation`, `<Link>`)
- Fetch API e JWT (`Authorization: Bearer <token>`)
- `localStorage`
- Vite, ESLint, CSS3 com BEM

## Estrutura

```
src/
  main.jsx                 ponto de entrada (BrowserRouter)
  index.css                importa os estilos dos blocos
  blocks/                  estilos BEM (inclui auth.css)
  components/
    App.jsx                estado, rotas e todas as chamadas de API
    Header/                cabeçalho (muda para usuários logados)
    Login/                 formulário de login
    Register/              formulário de registro
    ProtectedRoute/        protege a rota /
    InfoTooltip/           modal de sucesso/erro do registro
    Main/                  perfil, cartões e pop-ups
    Footer/
  contexts/
    CurrentUserContext.js
  utils/
    api.js                 API do "EUA Afora" (perfil e cartões)
    auth.js                registro, login e verificação do token
    token.js               salvar, ler e remover o JWT do localStorage
  images/
  vendor/
```

## API de autenticação

URL base: `https://se-register-api.en.tripleten-services.com/v1`

| Método | Endpoint | Uso |
| --- | --- | --- |
| `POST` | `/signup` | registro (`email`, `password`) |
| `POST` | `/signin` | login, retorna `{ token }` |
| `GET` | `/users/me` | verifica o token e retorna o e-mail do usuário |

## Como executar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run lint     # verifica o código com o ESLint
```

## Configuração do token

A API do "EUA Afora" exige um token pessoal. Crie um arquivo `.env` na raiz do projeto (veja o `.env.example`) com:

```
VITE_API_TOKEN=seu_token_da_api_aqui
```
