<?php
namespace App\Modules\Users;

use App\Modules\Audit\AuditService;
use App\Services\Mail\MailService;


class UserService
{
    private UserRepository $repo;
    private AuditService $logs;


    public function __construct()
    {
        $this->repo = new UserRepository();
        $this->logs = new AuditService();
    }

    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        return $this->repo->getAll($search, $page, $limit, $sort, $dir);
    }

    public function getById($id)
    {
        return $this->repo->getById($id);
    }

    
    public function createUser(
        string $email, string $first_name, string $surname, string $phone, 
        string $street, string $city, string $zip_code, int $role_id): array
    {
        // conrol if exists email
        $isEmail = $this->repo->findByEmail($email);
        
        if($isEmail > 0) {
            echo json_encode([
                'error' => true,
                'message' => 'Email exists'
            ], 500);
        }

        // 🔐 default password (random)
        $password = bin2hex(random_bytes(32));
        $hash = password_hash($password, PASSWORD_BCRYPT);

        $userId = $this->repo->create([
            'email' => $email,
            'first_name' => $first_name,
            'surname' => $surname,
            'phone' => $phone,
            'street' => $street,
            'city' => $city,
            'zip_code' => $zip_code,
            'password_hash' => $hash,
            'role_id' => $role_id
        ]);
        
        $this->repo->assignRole($userId, $role_id);

        // AUTH LOGS
        //$emailLog = $email;
        //$this->logs->insertLog('user_created', 'Created user: '.$emailLog.' '.$first_name.' '.$surname.'');
        $this->logs->insertLog('', '');

        // 🔥 RESET TOKEN
        $token = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $token);

        $this->repo->storeResetToken($userId, $tokenHash);

        // 🔗 URL
        $url = $_ENV['APP_URL'] . '/reset-password?token=' . $tokenHash;

        // 📧 EMAIL
            (new MailService())->send(
                $email,
                'Vytvoření účtu',
                'user_created',
                [
                    'resetLink' => $url
                ]
            );

        return [
            'id' => $userId,
            'email' => $email,
            'first_name' => $first_name,
            'surname' => $surname,
            'phone' => $phone,
            'street' => $street,
            'city' => $city,
            'zip_code' => $zip_code
        ];
    }


    public function update($id, $data)
    {
        $this->repo->update($id, $data);
        //$logsData = $this->logs->getUserDetails($id);   
        //$this->logs->insertLog('user_created', 'Updated user: '.$logsData['email'].' '.$logsData['first_name'].' '.$logsData['surname'].'');
        return ['message' => 'Updated'];
    }

    public function delete($id)
    {
        $logsData = $this->logs->getUserDetails($id);
        //$this->logs->insertLog('user_deleted', 'Deleted user: '.$logsData['email'].' '.$logsData['first_name'].' '.$logsData['surname'].'');   
        $this->repo->delete($id);
    }

    // activate / deactivate usetr
    public function userDeactivate(int $id): void
    {
        $this->repo->userDeactivate($id);
    }

    public function userActivate(int $id): void
    {
        $this->repo->userActivate($id);
    }

    // Control email exists
    public function emailExists(string $email): bool
    {
        return $this->repo->findByEmail($email);        
    }

    // Reset password
    public function resetPassword(int $userId, string $password) {

        if (!preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/', $password)) {
            throw new \Exception('Weak password');
        }

        $passwordHash = password_hash($password, PASSWORD_DEFAULT);

        $logsData = $this->logs->getUserDetails($userId);
        //$this->logs->insertLog('user_reset_password', 'Deleted user: '.$logsData['email'].' '.$logsData['first_name'].' '.$logsData['surname'].''); 
        $this->repo->resetPassword($userId, $passwordHash);

    }
}