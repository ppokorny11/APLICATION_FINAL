<?php

namespace App\Modules\Auth;

use App\Core\Response;
use App\Core\Auth;
use App\Services\Mail\MailService;
use App\Modules\RBAC\RBACService;
use App\Modules\Audit\AuditService;

class AuthService
{
    private AuthRepository $repo;
    private AuditService $logs;

    public function __construct()
    {
        $this->repo = new AuthRepository();
        $this->logs = new AuditService();
    }

    public function login(string $email, string $password)
    {
        $user = $this->repo->findByEmail($email);


        if (!$user || !password_verify($password, $user['password_hash'])) {
            return Response::json([
                'error' => true,
                'message' => 'Invalid credentials'
            ], 401);
        }

        
        if ($user['is_active'] === 0) {
            return Response::json([
                'error' => true,
                'message' => 'User inactive'
            ], 402);
                    }
        
        $token = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $token);

        // SESSIONS
        $controlSessions = $this->repo->controlSession($user['id']);

        if($controlSessions === 0) {
            $this->repo->deleteIncativitySession();
            $this->repo->storeSession($user['id'], $tokenHash);
        } else {
            $this->repo->deleteIncativitySession();
            $this->repo->deleteUserSessions($user['id']);
            $this->repo->storeSession($user['id'], $tokenHash);
        } 

        // auth logs
        $this->repo->logAuth($user['id'], $user['email'], 'login_success', 'Loged user');

        // login change password
        if ($user['must_change_password'] === 1) {
            return [
                'forcePasswordChange' => true,
                'token' => $tokenHash
            ];
        }

        // paermissions
        $permissions = (new RBACService())->getUserPermissions($user['id']);

        // set user data for logs
        Auth::$userID = $user['id'];
        Auth::$userEmail = $user['email'];
        Auth::$session = $tokenHash;

        return [
            'token' => $tokenHash,
            'user' => [
                'id' => $user['id'],
                'email' => $user['email'],
                'first_name' => $user['first_name'],
                'surname' => $user['surname'],
                'role_id' => $user['role_id']
            ],
            'permissions' => $permissions
        ];
    }

    
    public function me(): array
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        if (!str_starts_with($authHeader, 'Bearer ')) {
            throw new \Exception('Unauthorized');
        }

        $token = substr($authHeader, 7);
        $tokenHash = hash('sha256', $token);

        $user = $this->repo->findUserBySession($tokenHash);

        // online user activity
        $this->repo->updateLastActivity($tokenHash);

        if (!$user) {
            throw new \Exception('Unauthorized');
        }

        $permissions = (new RBACService())->getUserPermissions($user['id']);

        return [
            'user' => [
                'id' => $user['id'],
                'email' => $user['email'],
                'first_name' => $user['first_name'],
                'surname' => $user['surname']
            ],
            'permissions' => $permissions
        ];
    }
    
    // forgot password 
    public function requestPassword(string $email): void
    {
        $user = $this->repo->findByEmail($email);

        if (!$user) return;

        $token = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $token);
        $expiresAt = date('Y-m-d H:i:s', strtotime('+1 hour'));

        $this->repo->storeResetToken($user['id'], $tokenHash, $expiresAt);

        //$appUrl = $_ENV['APP_URL'] ?? 'http://localhost:4200';
        $appUrl = $_ENV['APP_URL'] ?? 'https://portal-vs-2026.cz';
        
        $link = $appUrl . "/reset-password?token=$token";

        // auth logs
        $this->logs->insertLog($user['id'], $email, 'password_requested', 'Password requested');

        (new MailService())->send(
            $user['email'],
            'Reset hesla',
            'reset_password',
            ['link' => $link]
        );
    }

    // authetization user and reset password
    public function resetPassword(string $token, string $password)
    {
        //$tokenHash = hash('sha256', $token);
        $reset = $this->repo->findValidResetToken($token);
        if (!$reset) {
            return Response::json([
                'error' => true,
                'message' => 'Invalid or response token'
            ]);
        }
        if (!preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/', $password)) {
            return Response::json([
                'error' => true,
                'message' => 'Week password'
            ]);
        }

        $password = password_hash($password, PASSWORD_DEFAULT);
        // auth logs
        //$this->logs->insertLog('password_reset', 'Password resëted');

        $this->repo->updatePassword($reset['user_id'], $password);
        $this->repo->deleteResetToken($token);
    }

    public function logout(): void
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        if (!str_starts_with($authHeader, 'Bearer ')) {
            return;
        }

        $token = substr($authHeader, 7);
        $tokenHash = hash('sha256', $token);

        // 🔍 NAJDI USERA
        $user = $this->repo->findUserBySession($tokenHash);

        if ($user) {
            $this->repo->logAuth(
                $user['id'],
                $user['email'],
                'logout',
                ''
            );
        }

        // 🔥 SMAŽ SESSION
        $this->repo->deleteSession($tokenHash);
    }

    // online users
    public function getOnlineUsers(): array
    {
        return $this->repo->getOnlineUsers();
    }

    // auth logs
    public function getAuthLogs(): array
    {
        return $this->repo->getAuthLogs();
    }

    // update last activity session
    public function updateLastActivity($token)
    {
        return $this->repo->updateLastActivity($token);
    }
}