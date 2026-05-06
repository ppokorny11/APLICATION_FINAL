<?php

namespace App\Modules\Auth;

use App\Core\Database;
use PDO;

class AuthRepository
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::get();
    }

    public function findByEmail(string $email)
    {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
        $stmt->execute([$email]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // SESSIONS
    public function controlSession(int $userId): int 
    {
        $stmt = $this->db->prepare("SELECT COUNT(user_id) FROM user_sessions WHERE user_id = ?");
        $stmt->execute([$userId]);

        return (int)$stmt->fetchColumn();
    }

    public function storeSession(int $userId, string $tokenHash): void
    {
        $stmt = $this->db->prepare("
            INSERT INTO user_sessions (user_id, token_hash, created_at)
            VALUES (?, ?, NOW())
        ");
        $stmt->execute([$userId, $tokenHash]);
    }

    public function deleteUserSessions(int $userId): void {
        $stmt = $this->db->prepare("DELETE FROM user_sessions WHERE user_id = ?");
        $stmt->execute([$userId]);
    }

    /*
    public function deleteSession(string $tokenHash): void
    {
        $stmt = $this->db->prepare("DELETE FROM user_sessions WHERE token_hash = ?");
        $stmt->execute([$tokenHash]);
    }

    public function findUserBySession(string $tokenHash)
    {
        $stmt = $this->db->prepare("
            SELECT u.*
            FROM user_sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token_hash = ?
            LIMIT 1
        ");
        $stmt->execute([$tokenHash]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
        */

    public function storeResetToken(int $userId, string $tokenHash, string $expiresAt): void
    {
        $this->db->prepare("DELETE FROM password_resets WHERE user_id = ?")
            ->execute([$userId]);

        $stmt = $this->db->prepare("
            INSERT INTO password_resets (user_id, token_hash, expires_at, created_at)
            VALUES (?, ?, ?, NOW())
        ");
        $stmt->execute([$userId, $tokenHash, $expiresAt]);
    }

    public function findValidResetToken(string $tokenHash)
    {
        $stmt = $this->db->prepare("
            SELECT user_id
            FROM password_resets
            WHERE token_hash = ?
              AND expires_at > NOW()
            LIMIT 1
        ");
        $stmt->execute([$tokenHash]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function deleteResetToken(string $tokenHash): void
    {
        $this->db->prepare("DELETE FROM password_resets WHERE token_hash = ?")
            ->execute([$tokenHash]);
    }

    public function updatePassword(int $userId, string $passwordHash): void
    {
        $stmt = $this->db->prepare("
            UPDATE users SET password_hash = ?, updated_at = NOW()
            WHERE id = ?
        ");
        $stmt->execute([$passwordHash, $userId]);
    }

    public function logAuth(?int $userId, ?string $email, string $action, string $description): void
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;
        $agent = $_SERVER['HTTP_USER_AGENT'] ?? null;

        $stmt = $this->db->prepare("
            INSERT INTO auth_logs (user_id, email, action, description, ip_address, user_agent)
            VALUES (?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $userId,
            $email,
            $action,
            $description,
            $ip,
            $agent
        ]);
    }

    /*
    // auth logs activity
    public function updateLastActivity(string $tokenHash): void
    {
        $stmt = $this->db->prepare("
            UPDATE user_sessions
            SET last_activity = NOW()
            WHERE token_hash = ?
        ");

        $stmt->execute([$tokenHash]);
    }
        */

    // online users
    public function getOnlineUsers()
    {
        
        $stmt = $this->db->query("
            SELECT DISTINCT u.id, u.email, u.first_name, u.surname, u.phone
            FROM user_sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.last_activity > NOW() - INTERVAL 30 MINUTE
        ");
        

        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    // get AUTH LOGS
    public function getAuthLogs()
    {
        $stmt = $this->db->query("
            SELECT a.*, u.* 
            FROM auth_logs a
            JOIN users u ON u.id = a.user_id
            ORDER BY created_at DESC
            LIMIT 50
        ");

        return $stmt->fetchAll(\PDO::FETCH_ASSOC);
    }

    public function updateLastActivity(string $tokenHash): void
    {
        $stmt = $this->db->prepare("
            UPDATE user_sessions
            SET last_activity = NOW()
            WHERE token_hash = ?
        ");

        $stmt->execute([$tokenHash]);
    }

    public function findUserBySession(string $tokenHash): ?array
    {
        $stmt = $this->db->prepare("
            SELECT u.*
            FROM user_sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token_hash = ?
            LIMIT 1
        ");

        $stmt->execute([$tokenHash]);

        return $stmt->fetch(\PDO::FETCH_ASSOC) ?: null;
    }

    public function deleteSession(string $tokenHash): void
    {
        $stmt = $this->db->prepare("
            DELETE FROM user_sessions WHERE token_hash = ?
        ");
        $stmt->execute([$tokenHash]);
    }
}