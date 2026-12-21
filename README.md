# Tic tac toe

Tic tac toe in Angular 22, with signals, a service for the game state and Tailwind CSS.

- **Step by step tutorial:** [Angular 22 Tutorial for React and Next.js Developers: Build Tic Tac Toe](https://www.pabloreisdev.com/blog/angular-tic-tac-toe-for-nextjs-developers)
- **Play it:** [pablonatan.github.io/tic-tac-toe](https://pablonatan.github.io/tic-tac-toe/)

## Deploy to GitHub Pages

Every push to `master` builds the app and publishes it with GitHub Actions (`.github/workflows/deploy.yml`).
To turn it on once: **Settings > Pages > Build and deployment > Source: GitHub Actions**.

The build uses `--base-href /tic-tac-toe/`, because the site lives in the `/tic-tac-toe/` folder of `pablonatan.github.io`.

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
