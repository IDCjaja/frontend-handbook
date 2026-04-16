# Frontend Scaffold

This is a Vue + TypeScript + Vite scaffold with Docker and CI/CD configurations.

## Installation

Use the following command to create a new project:

```bash
npx makes gitee:idcjaja/frontend-handbook
```

or with SSH:

```bash
npx makes gitee:idcjaja/frontend-handbook
```

The scaffold will prompt you to choose options for UnoCSS, Vue Router, Lodash, and auto import.

## Features

- Vue 3 + TypeScript + Vite
- Docker configuration
- Basic CI/CD with GitHub Actions
- Optional: UnoCSS, Vue Router, Lodash, Auto Import

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Docker

Build and run with Docker:

```bash
docker build -t frontend-scaffold .
docker run -p 4173:4173 frontend-scaffold
```
