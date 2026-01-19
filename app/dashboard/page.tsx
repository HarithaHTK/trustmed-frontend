'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, removeToken, isAuthenticated, isUserAdmin } from '@/lib/auth';
import styles from './dashboard.module.css';
import Link from 'next/link';

interface User {
  userId: number;
  username: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    // Check if user is admin
    const checkAdminStatus = async () => {
      const adminStatus = await isUserAdmin();
      setIsAdmin(adminStatus);
      setLoading(false);
    };

    checkAdminStatus();
  }, [router]);

  const handleLogout = () => {
    removeToken();
    router.push('/login');
  };

  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.navLeft}>
          <h1 className={styles.appName}>Inventory Management</h1>
          <div className={styles.navLinks}>
            <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
            {isAdmin && <Link href="/users" className={styles.navLink}>Users</Link>}
          </div>
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Logout
        </button>
      </nav>

      <main className={styles.main}>
        <div className={styles.card}>
          <h2>Welcome!</h2>
          <p>You are successfully logged in to the Inventory Management System.</p>
          
          <div className={styles.quickLinks}>
            <h3>Quick Links</h3>
            <ul>
              {isAdmin && <li><Link href="/users">Manage Users</Link></li>}
              {isAdmin && <li><Link href="/health">System Health</Link></li>}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
