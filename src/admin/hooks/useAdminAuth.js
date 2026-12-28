import { useCallback, useEffect, useState } from 'react';
import { phpCmsApi, setCsrfToken } from '@/services/phpCmsApi';

export function useAdminAuth() {
  const [state, setState] = useState({
    loading: true,
    admin: null,
    error: null,
  });

  const refreshSession = useCallback(async () => {
    try {
      const data = await phpCmsApi.getSession();
      setCsrfToken(data.csrfToken);
      setState({ loading: false, admin: data.admin, error: null });
    } catch {
      setCsrfToken('');
      setState({ loading: false, admin: null, error: null });
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const signIn = async (username, password) => {
    try {
      const data = await phpCmsApi.login(username, password);
      setCsrfToken(data.csrfToken);
      setState({ loading: false, admin: data.admin, error: null });
      return { admin: data.admin, error: null };
    } catch (err) {
      return { admin: null, error: err.message || 'Login failed.' };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      const data = await phpCmsApi.changePassword(currentPassword, newPassword);
      setCsrfToken(data.csrfToken);
      setState({ loading: false, admin: data.admin, error: null });
      return { error: null };
    } catch (err) {
      return { error: err.message || 'Failed to update password.' };
    }
  };

  const signOut = async () => {
    try {
      await phpCmsApi.logout();
    } catch {
      // Ignore network errors on logout
    }
    setCsrfToken('');
    setState({ loading: false, admin: null, error: null });
  };

  return {
    ...state,
    isAuthenticated: Boolean(state.admin),
    mustChangePassword: Boolean(state.admin?.must_change_password),
    refreshSession,
    signIn,
    changePassword,
    signOut,
  };
}
