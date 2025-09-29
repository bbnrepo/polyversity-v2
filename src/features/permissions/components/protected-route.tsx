import { usePermissions } from '@/features/auth/permissions/hooks/usePermissions';
import React from 'react';
import type { PermissionName } from '@/features/auth/permissions/config/roles-and-permissions';
import { routes } from '../config/roles-and-permissions';
import { useRouter } from 'next/navigation';

type ProtectedRouteProps = {
	permission: PermissionName;
	children: React.ReactNode;
};
const ProtectedRoute = ({
	permission,
	children
}: ProtectedRouteProps) => {
	const router = useRouter();
	const { hasPermission } = usePermissions();
	if (!hasPermission(permission)) {
		router.push(routes.HOME);
		return null;
	}
	return <>{children}</>;
};

export default ProtectedRoute;
