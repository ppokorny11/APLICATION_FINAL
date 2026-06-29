<?php
namespace App\Middleware;

use App\Middleware\AuthContext;
use App\Modules\Auth\AuthRepository;

class AuthLoger
{
    public static function logActivity(string $action, string $description): void
    {
        $repo = new AuthRepository();

        // Log activity only if user is authenticated
        $userId = AuthContext::$userId;
        $userEmail = AuthContext::$userEmail;

        $repo->logAuth($userId, $userEmail, $action, $description);
    }
}