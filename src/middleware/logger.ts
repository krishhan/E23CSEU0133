export type LogStack = 'backend' | 'frontend';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type LogPackageBackend = 'cache' | 'controller' | 'cron_job' | 'db' | 'domain' | 'handler' | 'repository' | 'route' | 'service';
export type LogPackageFrontend = 'api' | 'component' | 'hook' | 'page' | 'state' | 'style';
export type LogPackageShared = 'auth' | 'config' | 'middleware' | 'utils';

export type LogPackage = LogPackageBackend | LogPackageFrontend | LogPackageShared;

// For external calls, we use the direct URL from the server
const EXTERNAL_LOG_API_URL = 'http://4.224.186.213/evaluation-service/logs';
// For internal calls, we use the proxy from the browser
const INTERNAL_LOG_API_URL = '/api/logs';

const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MDQ4NywiaWF0IjoxNzc4NDc5NTg3LCJpc3MiOiJBZmZvcmQgTWVkaWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzI0NmE4NjEtOGE1MS00MjU0LTg1ODEtM2FkYjBkMmMxMmJlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3Jpc2hhbiByb3kiLCJzdWIiOiI1ODA3ODg0OS0wYTFiLTRiOWItYmU3Ny1hNDAxMjNjNThhMTIifSwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsIm5hbWUiOiJrcmlzaGFuIHJveSIsInJvbGxObyI6ImUyM2NzZXUwMTMzIiwiYWNjZXNzQ29kZSI6IlRmRHhnciIsImNsaWVudElEIjoiNTgwNzg4NDktMGExYi00YjliLWJlNzctYTQwMTIzYzU4YTEyIiwiY2xpZW50U2VjcmV0IjoiYm56V0ZnYmhOUnh2dXljeSJ9.FMiL1BzwEEREAVW_SsEc1xsnUWmxt-MZWC3syenHc5o';

export const Log = (
  stack: LogStack,
  level: LogLevel,
  pkg: LogPackage,
  message: string
): void => {
  const payload = {
    stack,
    level,
    package: pkg,
    message,
    timestamp: new Date().toISOString()
  };

  if (typeof window === 'undefined') {
    // We are on the server (backend)
    // We call the external API directly to avoid proxying our own requests
    // We use dynamic import for axios to avoid client-side bundling issues if not needed
    import('axios').then((axios) => {
      axios.default.post(EXTERNAL_LOG_API_URL, payload, {
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${ACCESS_TOKEN}`
        },
        timeout: 2000
      }).catch(() => {});
    }).catch(() => {});
  } else {
    // We are in the browser (frontend)
    // We use our internal proxy to avoid CORS
    fetch(INTERNAL_LOG_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  }
};
