# Oregon Flora Laravel Prototype

A Laravel + Inertia + React prototype using Bun for the frontend toolchain.

## Getting started

### 1. Install dependencies

```bash
composer install
bun install
```

### 2. Set up the environment file

Copy the example environment file, then generate the Laravel application key:

```bash
cp .env.example .env
php artisan key:generate
```

Adjust the database settings in `.env` if needed (it defaults to a MySQL database named `oregonflora`).

### 3. Build the frontend

```bash
bun run build
```

### 4. Run the application

Start the Laravel development server:

```bash
php artisan serve
```

Start the Inertia SSR server in a separate terminal:

```bash
php artisan inertia:start-ssr --runtime=bun
```

The app is available at http://localhost:8000.

## Frontend scripts

| Command             | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `bun run dev`       | Start the Vite dev server with hot reloading         |
| `bun run build`     | Build the client assets                              |
| `bun run build:ssr` | Build the client assets and the SSR bundle           |
| `bun run check`     | Run the linter                                       |
| `bun run types:check` | Run the TypeScript type checker                    |

> You need to run `bun run build:ssr` once before starting `inertia:start-ssr` to build an SSR bundle to have Inertia SSR.
