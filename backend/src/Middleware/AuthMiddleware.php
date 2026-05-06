<?php

namespace App\Middleware;

use App\Modules\Auth\AuthRepository;

class AuthMiddleware
{
    public static function handle(): ?int
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        if (!str_starts_with($authHeader, 'Bearer ')) {
            return null;
        }

        $token = substr($authHeader, 7);
        $tokenHash = hash('sha256', $token);

        $repo = new AuthRepository();

        // 🔥 update last activity
        $repo->updateLastActivity($tokenHash);

        $user = $repo->findUserBySession($tokenHash);

        return $user['id'] ?? null;
    }
}