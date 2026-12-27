# Food Delivery Platform

A web app where a customer picks a restaurant, adds dishes from its menu and places an order.

## Team

- Amanzhol Yerzhanov (`@93rdmogila`)
- Sanzhar Zhakanov (`@lonelysun21`)

## Install and run

Requires Node.js 22 (tested on v22.16.0).

```bash
cd server
npm ci
npm run dev
```

Open http://localhost:3000. The port can be changed with the `PORT` environment variable. Use `npm start` to run without file watching. Data is kept in memory and resets on restart.

## Endpoints

Every endpoint can also return 500 on an unexpected error. Unknown routes return 404.

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/restaurants?cuisine=` | none | 200 | |
| GET | `/api/restaurants/:id` | none | 200 | 400, 404 |
| POST | `/api/restaurants` | `name`, `cuisine` | 201 | 400 |
| PATCH | `/api/restaurants/:id` | any restaurant fields | 200 | 400, 404 |
| DELETE | `/api/restaurants/:id` | none | 204 | 400, 404 |
| GET | `/api/menu-items?restaurantId=` | none | 200 | |
| GET | `/api/menu-items/:id` | none | 200 | 400, 404 |
| POST | `/api/menu-items` | `restaurantId` (number), `name` (string), `price` (number) | 201 | 400 |
| PATCH | `/api/menu-items/:id` | any of `restaurantId`, `name`, `price` | 200 | 400, 404 |
| DELETE | `/api/menu-items/:id` | none | 204 | 400, 404 |
| GET | `/api/orders?status=&customerId=` | none | 200 | |
| GET | `/api/orders/:id` | none | 200 | 400, 404 |
| POST | `/api/orders` | `customerId`, `restaurantId`, `items` | 201 | 400 |
| PATCH | `/api/orders/:id` | `status` | 200 | 400, 404 |
| DELETE | `/api/orders/:id` | none | 204 | 400, 404 |

## Folder structure

- `client/`: the frontend (HTML, CSS, JavaScript)
- `server/src/routes/`: connects URLs to controllers
- `server/src/controllers/`: validates input and sends responses
- `server/src/models/`: data arrays and the functions that use them
- `server/src/middleware/`: request logger and id check

## Example

```bash
curl http://localhost:3000/api/restaurants/1
```

Response:

```json
{"id":1,"name":"Mama's Kitchen","cuisine":"Georgian","rating":4.5}
```