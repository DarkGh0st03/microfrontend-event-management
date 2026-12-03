# Events: Microfrontend Event Management

Events is a concert booking web application developed as a proof of concept during a Bachelor's thesis internship at NTT DATA in 2024. We worked on the project as a team of two interns, using microfrontends to separate the main areas of the application.

Users can browse concerts, filter them by name, artist, genre and date, view event details, register, sign in and manage a cart. The project formed the basis of my Bachelor's thesis in Computer Engineering at the University of Salerno.

## Architecture

The project uses Angular 18, TypeScript, Nx 19, Angular Material and Webpack Module Federation. The six applications are organized in an Nx monorepo. We followed a vertical decomposition inspired by Domain-Driven Design, with client-side composition and routing.

```mermaid
flowchart TD
    Host[Host] --> Home[Home]
    Host --> Detail[Detail]
    Host --> Cart[Cart]
    Host --> Auth[Authentication]
    Host --> About[About Us]
    Host --> Shared[Shared models and services]
    Home --> Shared
    Detail --> Shared
    Cart --> Shared
    Auth --> Shared
    Shared --> API[JSON Server mock API]
```

| Application | Responsibility | Local port |
| --- | --- | --- |
| `host` | Application shell, header, footer and routing | 4200 |
| `home` | Concert catalogue and filters | 4201 |
| `detail` | Event details and location map | 4202 |
| `authentication` | Login and registration | 4203 |
| `cart` | Selected events and total price | 4204 |
| `aboutus` | Information about Events | 4205 |

The host loads remote routes on demand using Module Federation. Shared Angular services and TypeScript models are located in `libs/shared`. The application uses route parameters to identify events, RxJS `BehaviorSubject` instances to share state and local storage to retain the session and cart across page reloads. An Angular route guard restricts navigation to the cart when the user is not signed in.

JSON Server simulates a REST API using `tools/mock-api/db.json`. Authentication is a local demonstration: credentials are matched against mock records, and the session is represented by browser state rather than a server-issued token. Use fictitious data only. Payment and booking confirmation were outside the implemented scope.

## Local development

The original workspace uses Angular 18.2 and Nx 19.6.5. Its original CI configuration used Node.js 20. Install a compatible Node.js runtime and npm, then restore the dependencies from the lockfile:

```bash
npm ci --legacy-peer-deps
```

Start the mock API in one terminal:

```bash
npx json-server tools/mock-api/db.json --port 3000
```

In a second terminal, start the host and the remotes in development mode:

```bash
npx nx serve host --devRemotes=home,detail,authentication,cart,aboutus
```

Open http://localhost:4200. You can register a fictitious account or use the included demo account (`demo@example.com`, password `demo-only`). Some images are loaded from external URLs. Google Maps is used to display event locations.

The CI workflow is configured to build the six applications in development mode. The original Jest and ESLint configurations are retained; the legacy test suite has not been revalidated.

## My contribution

My main responsibilities were the Detail and About Us microfrontends, the login and logout flows, and the configuration of the host. I worked on the runtime loading of remote modules, client-side routing and communication between microfrontends, including shared services and session state.

## Bachelor's thesis

*Sviluppo di un'applicazione web a microfrontend per la gestione di eventi* (Development of a Microfrontend Web Application for Event Management), academic year 2023/2024, University of Salerno.
