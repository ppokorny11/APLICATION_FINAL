<?php
namespace App\Middleware;

use App\Core\Response;
use App\Modules\RBAC\RBACService;
use App\Modules\Auth\AuthRepository;

class PermissionMiddleware
{
    public static function handle($permission)
    {
        $authRepo = new AuthRepository();
        $user = $authRepo->getCurrentUser();

        if (!$user) {
            Response::json(['error' => 'Unauthorized'], 401);
        }

        $rbac = new RBACService();

        if (!$rbac->hasPermission($user['id'], $permission)) {
            Response::json(['error' => 'Forbidden'], 403);
        }
    }
}