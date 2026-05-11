import { NextResponse } from 'next/server';
import axios from 'axios';

const LOG_API_URL = 'http://4.224.186.213/evaluation-service/logs';
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MDQ4NywiaWF0IjoxNzc4NDc5NTg3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzI0NmE4NjEtOGE1MS00MjU0LTg1ODEtM2FkYjBkMmMxMmJlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3Jpc2hhbiByb3kiLCJzdWIiOiI1ODA3ODg0OS0wYTFiLTRiOWItYmU3Ny1hNDAxMjNjNThhMTIifSwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsIm5hbWUiOiJrcmlzaGFuIHJveSIsInJvbGxObyI6ImUyM2NzZXUwMTMzIiwiYWNjZXNzQ29kZSI6IlRmRHhnciIsImNsaWVudElEIjoiNTgwNzg4NDktMGExYi00YjliLWJlNzctYTQwMTIzYzU4YTEyIiwiY2xpZW50U2VjcmV0IjoiYm56V0ZnYmhOUnh2dXljeSJ9.FMiL1BzwEEREAVW_SsEc1xsnUWmxt-MZWC3syenHc5o';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    
    // Proxy the log to the external service
    // We add the Authorization header here since we discovered the log API requires it too
    await axios.post(LOG_API_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ACCESS_TOKEN}`
      },
      timeout: 5000
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    // Silent failure for logs to prevent app disruption
    return NextResponse.json({ success: false }, { status: 200 });
  }
}
