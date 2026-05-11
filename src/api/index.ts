import axios from 'axios';
import { Log } from '@/middleware/logger';

const apiClient = axios.create({
  baseURL: 'http://4.224.186.213/evaluation-service/notifications',
  timeout: 10000,
  headers: {
    Authorization: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MDQ4NywiaWF0IjoxNzc4NDc5NTg3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzI0NmE4NjEtOGE1MS00MjU0LTg1ODEtM2FkYjBkMmMxMmJlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3Jpc2hhbiByb3kiLCJzdWIiOiI1ODA3ODg0OS0wYTFiLTRiOWItYmU3Ny1hNDAxMjNjNThhMTIifSwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsIm5hbWUiOiJrcmlzaGFuIHJveSIsInJvbGxObyI6ImUyM2NzZXUwMTMzIiwiYWNjZXNzQ29kZSI6IlRmRHhnciIsImNsaWVudElEIjoiNTgwNzg4NDktMGExYi00YjliLWJlNzctYTQwMTIzYzU4YTEyIiwiY2xpZW50U2VjcmV0IjoiYm56V0ZnYmhOUnh2dXljeSJ9.FMiL1BzwEEREAVW_SsEc1xsnUWmxt-MZWC3syenHc5o'
  }
});

apiClient.interceptors.request.use(
  (config) => {
    Log('frontend', 'info', 'api', `Initiating ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    Log('frontend', 'error', 'api', `Request configuration error: ${error.message}`);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    Log('frontend', 'info', 'api', `Successful ${response.config.method?.toUpperCase()} response from ${response.config.url} with status ${response.status}`);
    return response;
  },
  (error) => {
    const status = error.response?.status || 'Unknown Status';
    const url = error.config?.url || 'Unknown URL';
    Log('frontend', 'error', 'api', `Failed request to ${url} with status ${status}: ${error.message}`);
    return Promise.reject(error);
  }
);

export default apiClient;
