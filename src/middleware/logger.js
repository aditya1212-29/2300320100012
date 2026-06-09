import axios from 'axios'

// API configuration for the evaluation logging service.
const LOG_API_URL = 'http://4.224.186.213/evaluation-service/logs'
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhZGl0eWEuMjNiMDEwMTA1NUBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTg4NzkyLCJpYXQiOjE3ODA5ODc4OTIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJlZWZmYTQzMS1iOWExLTQwYmMtYjBiNi05OTRlNjdhMWI4YjgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhZGl0eWEiLCJzdWIiOiJlMGYxN2ZiZS0xN2ZmLTQ5MTMtYjNhYi1lZmQ1NzcwYjZjMGIifSwiZW1haWwiOiJhZGl0eWEuMjNiMDEwMTA1NUBhYmVzLmFjLmluIiwibmFtZSI6ImFkaXR5YSIsInJvbGxObyI6IjIzMDAzMjAxMDAwMTIiLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiJlMGYxN2ZiZS0xN2ZmLTQ5MTMtYjNhYi1lZmQ1NzcwYjZjMGIiLCJjbGllbnRTZWNyZXQiOiJxbm1RSmpmZ0FEUmtTdU5NIn0.wiFaKNCUGpT-U8zehy1E-OogtPVgx6DgWHWGWQPPBpY'

// Supported values provided by the evaluation requirements.
const SUPPORTED_STACKS = ['frontend']
const SUPPORTED_LEVELS = ['debug', 'info', 'warn', 'error', 'fatal']
const SUPPORTED_PACKAGES = [
  'api',
  'component',
  'hook',
  'page',
  'state',
  'style',
  'auth',
  'config',
  'middleware',
  'utils',
]

// validateLogInput keeps requests predictable before sending them to the API.
const validateLogInput = (stack, level, packageName, message) => {
  if (!SUPPORTED_STACKS.includes(stack)) {
    throw new Error(`Unsupported stack value: ${stack}`)
  }

  if (!SUPPORTED_LEVELS.includes(level)) {
    throw new Error(`Unsupported level value: ${level}`)
  }

  if (!SUPPORTED_PACKAGES.includes(packageName)) {
    throw new Error(`Unsupported package value: ${packageName}`)
  }

  if (typeof message !== 'string' || message.trim().length === 0) {
    throw new Error('Log message must be a non-empty string')
  }
}

// Log posts reusable client-side log events to the evaluation service.
const Log = async (stack, level, packageName, message) => {
  try {
    validateLogInput(stack, level, packageName, message)

    // Request body follows the exact field names expected by the API.
    const payload = {
      stack,
      level,
      package: packageName,
      message,
    }

    // Axios sends the log with the required authorization and JSON headers.
    const response = await axios.post(LOG_API_URL, payload, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
    })

    return response.data
  } catch (error) {
    // Add context, then rethrow so calling components can report the failure.
    const message =
      error instanceof Error ? error.message : 'Unknown logging service error'

    throw new Error(`Failed to send log request: ${message}`, { cause: error })
  }
}

export default Log
