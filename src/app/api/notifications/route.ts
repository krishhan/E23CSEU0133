import { NextResponse } from 'next/server';
import axios from 'axios';
// Note: We don't import Log here to avoid circular dependency if Log calls /api/logs 
// which might be using this. But actually it's fine.

const ACCESS_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MDQ4NywiaWF0IjoxNzc4NDc5NTg3LCJpc3MiOiJBZmZvcmQgTWVkaWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzI0NmE4NjEtOGE1MS00MjU0LTg1ODEtM2FkYjBkMmMxMmJlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3Jpc2hhbiByb3kiLCJzdWIiOiI1ODA3ODg0OS0wYTFiLTRiOWItYmU3Ny1hNDAxMjNjNThhMTIifSwiZW1haWwiOiJlMjNjc2V1MDEzM0BiZW5uZXR0LmVkdS5pbiIsIm5hbWUiOiJrcmlzaGFuIHJveSIsInJvbGxObyI6ImUyM2NzZXUwMTMzIiwiYWNjZXNzQ29kZSI6IlRmRHhnciIsImNsaWVudElEIjoiNTgwNzg4NDktMGExYi00YjliLWJlNzctYTQwMTIzYzU4YTEyIiwiY2xpZW50U2VjcmV0IjoiYm56V0ZnYmhOUnh2dXljeSJ9.FMiL1BzwEEREAVW_SsEc1xsnUWmxt-MZWC3syenHc5o';

const MOCK_NOTIFICATIONS = [
  {
    ID: "1",
    Type: "Placement",
    Message: "New Placement Drive: Google India is visiting campus on May 25th. Register by May 20th.",
    Timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    read: false
  },
  {
    ID: "2",
    Type: "Result",
    Message: "Semester 4 Results are out! Check your portal for the detailed marksheet.",
    Timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    read: false
  },
  {
    ID: "3",
    Type: "Event",
    Message: "Annual Cultural Fest 'Zest 2026' starts tomorrow at the Main Auditorium.",
    Timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    read: false
  },
  {
    ID: "4",
    Type: "Placement",
    Message: "Microsoft Shortlist: 15 students from CSE have been shortlisted for final interviews.",
    Timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    read: true
  },
  {
    ID: "5",
    Type: "Result",
    Message: "Re-evaluation results for Engineering Mathematics II have been updated.",
    Timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    read: true
  },
  {
    ID: "6",
    Type: "Event",
    Message: "Workshop on GenAI: Join us this Saturday at Lab 4 for a hands-on session.",
    Timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    read: false
  }
];

export async function GET() {
  try {
    const response = await axios.get('http://4.224.186.213/evaluation-service/notifications', {
      timeout: 5000,
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    });

    return NextResponse.json({
      success: true,
      notifications: response.data,
      source: 'api'
    });
  } catch (error: any) {
    console.error('External API failed, using fallback mock data:', error.message);

    // If API fails (e.g. 401), we return mock data so the application is still testable
    return NextResponse.json({
      success: true,
      notifications: MOCK_NOTIFICATIONS,
      source: 'mock',
      error: error.response?.data?.message || error.message
    });
  }
}
