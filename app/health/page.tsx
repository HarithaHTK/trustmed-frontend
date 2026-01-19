'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchWithToken, isAuthenticated, getToken } from '@/lib/auth';

type HealthResponse = {
  status: string;
  uptime: number;
  timestamp: string;
  env?: string;
  database?: {
    connected: boolean;
    type?: string;
  };
};

type UserProfile = {
  id: number;
  username: string;
  email: string;
  role?: {
    alias: string;
    name: string;
  };
  roleAlias?: string;
};

export default function HealthPage() {
  const router = useRouter();
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAdminAndFetchHealth = async () => {
      // Check if user is authenticated
      if (!isAuthenticated()) {
        setError('Please login first');
        setIsLoading(false);
        setTimeout(() => router.push('/login'), 2000);
        return;
      }

      try {
        // Fetch user profile to check role
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
        const profileRes = await fetchWithToken(`${baseUrl}/users/profile`);

        if (!profileRes.ok) {
          throw new Error('Failed to fetch user profile');
        }

        const profileData = await profileRes.json();
        const userRole = profileData.user?.role?.alias || profileData.user?.roleAlias;

        // Check if user is admin
        if (userRole !== 'admin') {
          setError('Access denied. Only admin users can view system health.');
          setIsLoading(false);
          return;
        }

        setIsAdmin(true);

        // Fetch health data
        const healthRes = await fetch(`${baseUrl}/health`, {
          cache: 'no-store',
        });

        if (!healthRes.ok) {
          throw new Error(`Health check failed with status ${healthRes.status}`);
        }

        const healthData = await healthRes.json();
        setHealth(healthData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminAndFetchHealth();
  }, [router]);

  if (isLoading) {
    return (
      <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <h1>Loading...</h1>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ color: 'red' }}>Error</h1>
        <p>{error}</p>
      </main>
    );
  }

  if (!isAdmin || !health) {
    return (
      <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ color: 'red' }}>Access Denied</h1>
        <p>You do not have permission to view this page.</p>
      </main>
    );
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Backend Health</h1>
      <ul>
        <li><strong>Status:</strong> {health.status}</li>
        <li><strong>Uptime (s):</strong> {health.uptime.toFixed(2)}</li>
        <li><strong>Timestamp:</strong> {health.timestamp}</li>
        {health.env ? <li><strong>Env:</strong> {health.env}</li> : null}
        {health.database ? (
          <li>
            <strong>Database:</strong>{' '}
            <span style={{ color: health.database.connected ? 'green' : 'red' }}>
              {health.database.connected ? '✓ Connected' : '✗ Disconnected'}
            </span>
            {health.database.type ? ` (${health.database.type})` : ''}
          </li>
        ) : null}
      </ul>
    </main>
  );
}
