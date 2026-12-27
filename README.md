# Food Delivery Platform Server

Backend API and static web client for browsing restaurants, viewing menus, and managing food delivery orders.

## Overview

`food-delivery-platform/server` is an Express 5 (ES modules) application that hosts both the REST API under `/api/*` and the single-page client (`src/client/`). Data is stored in in-memory collections inside `src/models/`, making the project self-contained for local development, testing, and live demos without an external database.

Key capabilities:
- Restaurant catalog listing and lookup by ID
- Menu items retrieval filtered by restaurant (`restaurantId`)
- Order creation with server-side validation, status updates, and deletion
- Static client hosting with cart state, cuisine/dish illustrations, and server error feedback
- Structured request logging and centralized JSON error handling

## Team
- **Member 1:** Amanzhol Yerzhanov (`@93rdmogila`)
- **Member 2:** Sanzhar Zhakanov (`@lonelysun21`)

## Requirements & Environment

- **Node.js:** v20+ (v22+ recommended for native `node --watch`)
- **npm:** bundled with Node.js (lockfile-backed installs via `npm ci`)
- **Port:** `PORT` environment variable (defaults to `3000`)

## Installation & Running

```bash
cd server
npm ci
