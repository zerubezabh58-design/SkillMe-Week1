# URL Shortener API

## Project Description

A simple URL Shortener API built with Node.js and Express.js. It generates unique six-character codes for long URLs and redirects users to the original URLs.

## Features

- Create shortened URLs.
- Generate unique six-character alphanumeric codes.
- Validate HTTP and HTTPS URLs.
- Retrieve all shortened URLs.
- Redirect users to original URLs.
- Handle invalid or unknown short codes.
- Store links temporarily using an in-memory array.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Thunder Client

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate into the project folder:

   ```bash
   cd url-shortener
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

5. Open your browser:

   ```text
   http://localhost:3000
   ```

## API Endpoints

| Method | Endpoint     | Description                 |
| ------ | ------------ | --------------------------- |
| GET    | `/`          | Check server status         |
| POST   | `/api/links` | Create a shortened URL      |
| GET    | `/api/links` | Retrieve all shortened URLs |
| GET    | `/:code`     | Redirect to original URL    |

## Example POST Request

**Endpoint:** `/api/links`

**Request Body:**

```json
{
  "url": "https://www.youtube.com"
}
```

## Storage

This project uses an in-memory JavaScript array. Links are temporary and are lost when the server restarts.

## Internship

**Program:** SkillMe Remote Node.js Internship
**Week:** 1
**Project:** URL Shortener API

## Author

Zerubabel Bezabh
