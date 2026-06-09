# Frontend Evaluation

This project is a React application created with Vite for the frontend assessment. It uses JavaScript and Axios to send logs to the evaluation service.

## Project Setup

The app was created in the current folder with the React JavaScript Vite template.

Required structure:

```text
src/
├── middleware/
│   └── logger.js
├── pages/
│   └── Home.jsx
├── App.jsx
```

## Installation Commands

```bash
npm install
npm install axios
```

## Running Instructions

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Logging Middleware Explanation

The reusable logging middleware is implemented in `src/middleware/logger.js`.

```js
Log(stack, level, packageName, message)
```

It sends a `POST` request to:

```text
http://4.224.186.213/evaluation-service/logs
```

The request body follows the required evaluation format:

```json
{
  "stack": "frontend",
  "level": "info",
  "package": "component",
  "message": "Button clicked by user"
}
```

The middleware uses Axios, validates supported `stack`, `level`, and `package` values, sends the required `Authorization` and `Content-Type` headers, and throws errors so calling components can handle failures with `try/catch`.

`src/pages/Home.jsx` imports the middleware and calls:

```js
Log('frontend', 'info', 'component', 'Button clicked by user')
```

Success and error results are displayed in the browser console.
