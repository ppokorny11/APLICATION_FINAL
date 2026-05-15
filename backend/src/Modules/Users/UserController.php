<?php
namespace App\Modules\Users;

use App\Core\Request;
use App\Core\Response;

class UserController
{
    private UserService $service;

    public function __construct()
    {
        $this->service = new UserService();
    }

    // GET /api/users
   public function index()
    {
        $search = $_GET['search'] ?? '';
        $page   = (int)($_GET['page'] ?? 1);
        $limit  = (int)($_GET['limit'] ?? 10);
        $sort   = $_GET['sort'] ?? 'id';
        $dir    = $_GET['dir'] ?? 'desc';

        $data = $this->service->getAll($search, $page, $limit, $sort, $dir);

        echo json_encode($data);
    }

    // GET /api/users/{id}
    public function show($id)
    {
        $user = $this->service->getById($id);
        echo json_encode($user);
    }

    // POST /api/users
    public function create()
    {
        try {
            header('Content-Type: application/json');

            $data = json_decode(file_get_contents('php://input'), true);

            $email = $data['email'] ?? null;
            $first_name = $data['first_name'] ?? null;
            $surname = $data['surname'] ?? null;
            $phone = $data['phone'] ?? null;
            $street = $data['street'] ?? null;
            $city = $data['city'] ?? null;
            $zip_code = $data['zip_code'] ?? null;
            $role_id = $data['role_id'] ?? null;

            /*
            if (!$email) {
                return Response::json(['error' => 'Email required'], 400);
            }
            */
            
            $user = $this->service->createUser($email, $first_name, $surname, $phone, $street, $city, $zip_code, $role_id);

            echo json_encode([
                'status' => 'ok',
                'data' => $user
            ]);
        } catch (\Throwable $e) {

            http_response_code(500);

            echo json_encode([
                'error' => true,
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine()
            ]);

            exit;
        }
        
    }

    // PUT /api/users/{id}
    public function update($id)
    {
        header('Content-Type: application/json');

        $data = json_decode(file_get_contents('php://input'), true);

            $user = $this->service->update($id, $data);

        echo json_encode([
            'status' => 'ok',
            'data' => $user
        ]);
    }
    
    // DELETE /api/users/{id}
    public function delete($id)
    {
        $this->service->delete($id);

        Response::json(['message' => 'Deleted']);
    }
/*
    public function store()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        
        $email = $data['email'] ?? null;
        $first_name = $data['first_name'] ?? null;
        $surname = $data['surname'] ?? null;
        $phone = $data['phone'] ?? null;
        $street = $data['street'] ?? null;
        $city = $data['city'] ?? null;
        $zip_code = $data['zip_code'] ?? null;
        $role_id = $data['role_id'] ?? null;
        

        if (!$email) {
            echo json_encode(['error' => 'Email required']);
            return;
        }

        $user = $this->service->createUser($email, $first_name, $surname, $phone, $street, $city, $zip_code, $role_id);
        //$user = $this->service->createUser($data);

        echo json_encode([
            'status' => 'ok',
            'data' => $user
        ]);
    }
*/

    // activate / a´deactivate user
    public function userDeactivate($id)
    {
        $this->service->userDeactivate($id);

        echo json_encode(['success' => true]);
    }

    public function userActivate($id)
    {
        $this->service->userActivate($id);

        echo json_encode(['success' => true]);
    }

    // Control if email exists
    public function checkEmail()
    {
        $email = $_GET['email'] ?? '';

        $exists = $this->service->emailExists($email);

        echo json_encode([
            'exists' => $exists
        ]);
    }

    // Reset password
    public function resetPassword()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        $this->service->resetPassword($data['password'], $data['id']);

        echo json_encode(['message' => 'Password changed']);
    }
}