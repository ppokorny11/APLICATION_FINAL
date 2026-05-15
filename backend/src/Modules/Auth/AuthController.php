<?php

namespace App\Modules\Auth;

class AuthController
{
    private AuthService $service;

    public function __construct()
    {
        $this->service = new AuthService();
    }

    public function login()
    {
        try { 
            $data = json_decode(file_get_contents('php://input'), true);

            echo json_encode(
                $this->service->login($data['email'], $data['password'])
            );
        } catch (\Throwable $e) {

            die($e->getMessage());
        }
    }

    /*
    public function me()
    {
        echo json_encode($this->service->me());
    }
    */
    
    public function logout()
    {
        $this->service->logout();

        echo json_encode(['message' => 'Logged out']);
    }

    // forgot password
    public function requestPassword()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        $this->service->requestPassword($data['email']);

        echo json_encode(['message' => 'Email sent']);
    }

    // authentization reset password
    public function resetPassword()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        $this->service->resetPassword($data['token'], $data['password']);

        echo json_encode(['message' => 'Password changed']);
    }

    // Online users
    public function onlineUsers()
    {
        echo json_encode(
            $this->service->getOnlineUsers()
        );
    }

    // Auth logs
    public function authLogs()
    {
        echo json_encode(
            $this->service->getAuthLogs()
        );
    }

    // Update last activity
    public function updateLastActivity() {
        $token = json_decode(file_get_contents('php://input'), true);

        $this->service->updateLastActivity($token);
        
        echo json_encode([
            "message" => 'activity updated'
        ]);
    }
}