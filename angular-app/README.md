## 🚀 Stack Tecnológica

### Angular 21+

### Bootstrap 5.3.8

### TypeScript + RxJS

TypeScript com tipagem forte (sem `any`) para type safety e refatoração segura. RxJS para programação reativa com operators (`debounceTime`, `switchMap`, `distinctUntilChanged`) otimizando buscas e comunicação assíncrona.

---

## 🏗️ Arquitetura

### Estrutura em Camadas (Clean Architecture)

```
core/
├── domain/              # Regras de negócio puras
│   ├── entities/        # User, Post, AuthUser
│   └── repositories/    # Interfaces (IUserRepository)
├── infrastructure/      # Implementações técnicas
│   ├── http/           # HttpClientService genérico
│   └── repositories/    # Implementações concretas
└── application/        # Coordenação (UserService, PostService)
```

**Por quê?** Separação clara de responsabilidades permite:
- Testar domínio isoladamente
- Trocar backend sem afetar lógica de negócio
- Escalar sem refatoração completa


## 🔄 Comunicação com API

### Fluxo Centralizado

```
Component → Application Service → Repository → HttpClientService → HTTP
```

Todas as chamadas passam pelo `HttpClientService`, que:
- Unifica formato de requisição
- Adapta respostas (GoRest vs PHP) para formato comum
- Trata erros centralizadamente

### Busca, Filtros e Paginação

- **Busca**: Debounce 500ms, mínimo 2 caracteres, `switchMap` cancela requisições anteriores
- **Paginação**: Servidor-side via `page` e `per_page`
- **Filtros**: Combináveis, resetam paginação automaticamente

### Tratamento de Erros

`ErrorMessageService` traduz erros técnicos para mensagens amigáveis:
- 401: "Não autorizado. Verifique suas credenciais."
- 422: "Dados inválidos. Verifique os campos preenchidos."
- 500+: "Erro no servidor. Tente novamente mais tarde."

---

## 💭 Decisões Técnicas

### O que foi priorizado

✅ Arquitetura em camadas bem definida  
✅ Componentes reutilizáveis (Pagination, ErrorAlert, SearchInput)  
✅ Tratamento robusto de erros  
✅ Preparação para múltiplos backends  
✅ Estrutura para RBAC (guards, directives)

### Trade-offs aceitos

- **Estado local** nos componentes (não NgRx): Complexidade desnecessária para o escopo
- **Confirm nativo** para exclusões: Funcional, melhorias futuras possíveis
- **Sem testes unitários**: Ideal, mas tempo limitado

### Com mais tempo

- Testes unitários e E2E
- Virtual scrolling para listas grandes
- Modals customizados para confirmações
- Logging service e error tracking
- CI/CD pipeline

---

## ✅ Boas Práticas

### Clean Code

- Nomes significativos, funções pequenas, código autoexplicativo
- DRY: Lógica duplicada extraída para utilities/services
- Consistência em padrões

### Componentização

Componentes pequenos e focados. Biblioteca reutilizável em `shared/components`:
- `PaginationComponent`: Usado em múltiplas listagens
- `ErrorAlertComponent`: Padroniza exibição de erros
- `SearchInputComponent`: Busca com debounce integrado

### RxJS

Operators para otimização:
- `debounceTime`: Reduz chamadas à API
- `switchMap`: Cancela requisições anteriores
- `takeUntil`: Previne memory leaks

Unsubscribe adequado via lifecycle hooks.

---

### Decisões de UX

- Loading states claros ("Carregando usuários...", "Salvando...")
- Alerts de erro dismissíveis
- Badges para status visuais
- Autocomplete com feedback visual (loading, resultados)

---

## 🔌 Integração com API

### Token Bearer

Token configurado em `environment.ts`, adicionado automaticamente via interceptors:
- `httpInterceptor`: Headers comuns + token GoRest
- `authInterceptor`: Token para API PHP (quando migrar)

### Endpoints GoRest

- `GET /users` - Listagem com paginação e filtros
- `POST /users` - Criação
- `PUT /users/:id` - Atualização
- `DELETE /users/:id` - Exclusão
- Similar para `/posts`

Busca via query params (`name`, `email`, `title`). `UserService.search()` detecta automaticamente email (contém `@`) ou nome.

### Autocomplete

`UserAutocompleteComponent` com:
- Busca conforme digitação (mínimo 2 caracteres)
- Debounce 400ms
- Exibe nome e email
- Retorna ID no FormControl
- Loading e tratamento de erros


`HttpClientService` detecta automaticamente e ajusta mapeamento de resposta. Repositórios já preparados para diferentes endpoints.

**O que NÃO muda**: Domínio, Application Services, Componentes, Guards.



### RBAC Preparado

Estrutura completa implementada:
- `AuthService`: Gerenciamento de autenticação e autorização
- Guards: `authGuard`, `roleGuard`, `permissionGuard`
- Directives: `*appHasPermission`, `*appHasRole`
- Entities: `AuthUser`, `UserRole`, `Permission`

---

## 🎯 Principais Decisões e Motivações

### Por que Clean Architecture?

**Decisão**: Estrutura em camadas (Domain, Infrastructure, Application) mesmo sendo um teste técnico.

**Motivação real**: 
- **Demonstrar capacidade arquitetural**: Mostrar que consigo pensar em escalabilidade, não apenas resolver o problema imediato
- **Facilita manutenção**: Em projetos reais, essa separação economiza tempo a longo prazo
- **Familiaridade**: Já trabalhei com essa estrutura antes, então foi natural aplicá-la aqui

**Trade-off**: Adiciona complexidade inicial, mas o código fica mais organizado e profissional, facilitando manutenções futuras, adições de novas features, etc.


### Por que Bootstrap ao invés de Material/Tailwind?

**Decisão**: Bootstrap 5.3.8 como base, componentes customizados quando necessário.

**Motivação real**:
- **Requisito do teste**: Foi especificado no escopo
- **Familiaridade**: Já conheço bem o Bootstrap, então foi mais rápido
- **Flexibilidade**: Bootstrap permite customização sem "lutar contra o framework"

**O que não fiz**: Não usei Bootstrap como "framework completo de componentes". Construí componentes próprios sobre a base do Bootstrap para ter mais controle.

### Por que TypeScript forte (sem `any`)?

**Decisão**: Tipagem explícita em toda aplicação, evitando `any`.

**Motivação real**:
- **Previne erros**: TypeScript pega erros em tempo de compilação que economizam tempo de debug
- **Melhora produtividade**: IntelliSense e autocomplete funcionam melhor com tipos
- **Refatoração segura**: Mudanças em interfaces são detectadas automaticamente
- **Hábito profissional**: Em projetos reais, tipagem forte é essencial

**Quando usei `unknown`**: Em tratamento de erros, onde o tipo real não é conhecido em tempo de compilação.

### Por que componentes reutilizáveis?

**Decisão**: Biblioteca de componentes em `shared/components` (Pagination, ErrorAlert, SearchInput).

**Motivação real**:
- **DRY**: Evitar duplicação de código é sempre melhor
- **Consistência visual**: Componentes reutilizáveis garantem UI consistente
- **Manutenibilidade**: Corrigir bug ou melhorar feature em um lugar reflete em todos os usos
- **Experiência**: Já vi projetos que sofrem por falta de componentes reutilizáveis

**Trade-off**: Tempo inicial maior para criar, mas economiza tempo depois.

### Por que RxJS nativo ao invés de Promises?

**Decisão**: Observables e operators do RxJS para todas operações assíncronas.

**Motivação real**:
- **Nativo do Angular**: RxJS já vem com Angular, então faz sentido usar
- **Operators poderosos**: `debounceTime`, `switchMap`, `distinctUntilChanged` resolvem problemas comuns elegantemente
- **Cancelamento**: Observables podem ser cancelados, Promises não
- **Familiaridade**: Já domino RxJS, então foi natural

**Quando usaria Promises**: Em casos muito simples onde não preciso de cancelamento ou operadores complexos.

