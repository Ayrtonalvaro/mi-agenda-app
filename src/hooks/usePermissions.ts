import { useState, useCallback, useEffect } from 'react';
import {
  checkPermissions,
  requestPermission,
  getInitialPermissions,
  PermissionMap,
  PermissionResource,
  PermissionInfo,
} from '../utils/permissions';

export function usePermissions() {
  const [permissions, setPermissions] = useState<PermissionMap>(getInitialPermissions());
  const [loading, setLoading] = useState(true);

  const loadPermissions = useCallback(async () => {
    setLoading(true);
    const result = await checkPermissions();
    setPermissions(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadPermissions();
  }, [loadPermissions]);

  const request = useCallback(async (resource: PermissionResource): Promise<PermissionInfo['status']> => {
    const status = await requestPermission(resource);
    setPermissions(prev => ({
      ...prev,
      [resource]: {
        ...prev[resource],
        status,
        canAskAgain: false,
      },
    }));
    return status;
  }, []);

  const getPermissionInfo = useCallback(
    (resource: PermissionResource): PermissionInfo => permissions[resource],
    [permissions]
  );

  const allGranted = Object.values(permissions).every((p: PermissionInfo) => p.status === 'granted');

  const grantedCount = Object.values(permissions).filter((p: PermissionInfo) => p.status === 'granted').length;
  const totalCount = Object.keys(permissions).length;

  return {
    permissions,
    loading,
    request,
    getPermissionInfo,
    allGranted,
    grantedCount,
    totalCount,
    refresh: loadPermissions,
  };
}
