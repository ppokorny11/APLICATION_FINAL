<?php
namespace App\Middleware;

class AuthContext {

    public static ?int $userId = null;
    public static ?string $userEmail = null;
    public static ?string $userToken = null;
    
}