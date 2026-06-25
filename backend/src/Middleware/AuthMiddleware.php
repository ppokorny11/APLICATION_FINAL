<?php

namespace App\Middleware;

use App\Modules\Auth\AuthRepository;
use App\Middleware\AuthContext;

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

        if ($user) {
            AuthContext::$userId = $user['id'] ?? null;
            AuthContext::$userEmail = $user['email'] ?? null;
            AuthContext::$userToken = $token;
        }

        return $user['id'] ?? null;
    }

    // SET TOKEN FOR USER ACTIVITIES
    public function setToken (string $token): string
    {
        $tokenSession = $token;
        return $tokenSession;
    }

}