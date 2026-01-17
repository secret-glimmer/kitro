from app.models import UserRole, ProductCategory

ROLE_CATEGORY_ACCESS = {
    UserRole.ADMIN: None,
    UserRole.MANAGER: [ProductCategory.ELECTRONICS, ProductCategory.CLOTHING],
    UserRole.USER: [ProductCategory.ELECTRONICS]
}

def get_accessible_categories(user_role: UserRole):
    if user_role == UserRole.ADMIN:
        return None
    return ROLE_CATEGORY_ACCESS.get(user_role, [])
