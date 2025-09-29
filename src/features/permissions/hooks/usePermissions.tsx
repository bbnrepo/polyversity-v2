import { PermissionName, ROLE, permissions } from '../config/roles-and-permissions';
import { useUserSession } from '../../hooks/useAuth';

export const usePermissions = () => {
	const { currentUser } = useUserSession();

	// Default role is undefined if not authenticated
	let userRole: ROLE | undefined = undefined;

	const roles = currentUser?.userRoles;
	if (roles?.length) {
		const roleTitles = roles.map((role) => role.title);

		// Attempt to match the role string to our ROLE enum
		const matchedRole = Object.values(ROLE).find((role) => roleTitles.includes(role));
		if (matchedRole) {
			userRole = matchedRole;
		}
	}


	const hasPermission = (permission: PermissionName) => {
		if (!userRole) {
			return false; // If no role, no permissions
		}
		// Ensure permissions[permission] exists before trying to access it
		return permissions[ permission ] ? permissions[ permission ].includes(userRole) : false;
	};

	return { hasPermission, role: userRole };
};
