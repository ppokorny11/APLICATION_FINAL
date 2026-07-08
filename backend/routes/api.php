<?php
namespace App\Core;

use App\Middleware\AuthMiddleware;
use App\Middleware\PermissionMiddleware;
use App\Modules\Auth\AuthController;
use App\Modules\Audit\AuditController;
use App\Core\Ping;


$router->post('/api/login', [AuthController::class, 'login']);
$router->get('/api/me', [AuthController::class, 'me']);
$router->post('/api/logout', [AuthController::class, 'logout']);

// forgot password - reset password
$router->post('/api/request-password', [AuthController::class, 'requestPassword']);
// new user - authentization and reset password 
$router->post('/api/reset-password', [AuthController::class, 'resetPassword']); 

/* ONLINE USERS */
$router->get('/api/online-users', [AuthController::class, 'onlineUsers']);
$router->get('/api/ping', [Ping::class, 'index']);
$router->put('/api/activity/{token}', [AuthController::class, 'updateLastActivity']); 

/* AUDIT LOGS */
$router->get('/api/auth-logs', [AuditController::class, 'getAllLogs']);

/* USERS */
use App\Modules\Users\UserController;

$router->get('/api/users', [UserController::class, 'index']);
$router->post('/api/users', [UserController::class, 'create']);
$router->put('/api/users/deactiv/{id}', [UserController::class, 'userDeactivate']);
$router->put('/api/users/activ/{id}', [UserController::class, 'userActivate']);
$router->get('/api/users/{id}', [UserController::class, 'show']);
$router->put('/api/users/{id}', [UserController::class, 'update']);
$router->delete('/api/users/{id}', [UserController::class, 'delete']);
$router->get('/api/users/check-email', [UserController::class, 'checkEmail']);
$router->put('/api/users/reset/{id}', [UserController::class, 'resetPassword']);

/* ROLES - PERMISSIONS */
use App\Modules\RBAC\RBACController;

$router->get('/api/roles', [RBACController::class, 'index']);
$router->get('/api/roles/{id}', [RBACController::class, 'show']);
$router->put('/api/roles/permissions/{id}', [RBACController::class, 'updatePermissions']);
$router->get('/api/permissions', [RBACController::class, 'permissions']);

/* CONTACS */
use App\Modules\Contacts\ContactController;

$router->get('/api/contacts', [ContactController::class, 'index']);
$router->get('/api/contacts/{id}', [ContactController::class, 'show']);
$router->post('/api/contacts', [ContactController::class, 'store']);
$router->put('/api/contacts/{id}', [ContactController::class, 'update']);
$router->delete('/api/contacts/{id}', [ContactController::class, 'delete']);

/* STATIONS OLD */
use App\Modules\StationOld\StationController;

$router->get('/api/stations-old', [StationController::class, 'index']);
$router->get('/api/stations-old/{id}', [StationController::class, 'show']);
$router->post('/api/stations-old', [StationController::class, 'store']);
$router->put('/api/stations-old/basic/{id}', [StationController::class, 'updateBasic']);
$router->put('/api/stations-old/site/{id}', [StationController::class, 'updateSite']);
$router->put('/api/stations-old/software/{id}', [StationController::class, 'updateSoftware']);
$router->delete('/api/stations-old/{id}', [StationController::class, 'delete']);

/* EXCHANGERS */
use App\Modules\Exchangers\ExchangerController;

$router->get('/api/exchangers', [ExchangerController::class, 'index']);
$router->get('/api/exchangers/users', [ExchangerController::class, 'getUsers']);
$router->get('/api/exchangers/{id}', [ExchangerController::class, 'show']);
$router->get('/api/exchangers/header/{id}', [ExchangerController::class, 'getHeaderDetails']);
$router->post('/api/exchangers/basic', [ExchangerController::class, 'store']);
$router->put('/api/exchangers/basic/{id}', [ExchangerController::class, 'updateBasic']);
$router->put('/api/exchangers/site/{id}', [ExchangerController::class, 'updateSite']);
$router->put('/api/exchangers/software/{id}', [ExchangerController::class, 'updateSoftware']);
$router->put('/api/exchangers/documentation/{id}', [ExchangerController::class, 'updateDocumentation']);
$router->delete('/api/exchangers/{id}', [ExchangerController::class, 'delete']);
$router->put('/api/exchangers/active/{id}', [ExchangerController::class, 'updateActive']);

// SERVICE ORDERS
use App\Modules\Service\ServiceController;

$router->get('/api/service-orders', [ServiceController::class, 'index']);
$router->get('/api/service-orders/exchanger-data', [ServiceController::class, 'getExchangerData']);
$router->get('/api/service-orders/users', [ServiceController::class, 'getUsers']);
$router->get('/api/service-orders/send-active', [ServiceController::class, 'isEmailSendActive']);
$router->get('/api/service-orders/email-settings/{id}', [ServiceController::class, 'getEmailSettings']);
$router->get('/api/service-orders/email-addresses', [ServiceController::class, 'getEmailAddresses']);
$router->get('/api/service-orders/{id}', [ServiceController::class, 'show']);
$router->post('/api/service-orders', [ServiceController::class, 'insert']);
$router->put('/api/service-orders/{id}', [ServiceController::class, 'update']);
$router->delete('/api/service-orders/{id}', [ServiceController::class, 'delete']);
// EMAIL SETTINGS
$router->put('/api/service-orders/email-settings/{id}', [ServiceController::class, 'updateEmailSettings']);
// EMAIL ADDRESS SETTINGS
$router->put('/api/service-orders/email-addresses/{id}', [ServiceController::class, 'updateEmailAddress']);
// SEND NOTIFICATION EMAIL
$router->post('/api/service-orders/send-notification/{id}', [ServiceController::class, 'sendNotification']);

// DUPLICATE STATION
$router->post('/api/duplicate/basic', [ExchangerController::class, 'createDuplicateBasic']);

/* EXPORTS */
use App\Services\Exports\Excel\StationOld\StationExportController;

$router->get('/api/export/stations-old', [StationExportController::class, 'exportExcel']);

/* SETTINGS - ROLES */
use App\Modules\Settings\SettingController;

$router->get('/api/settings/roles', [SettingController::class, 'getAllRoles']);
$router->get('/api/settings/roles/{id}', [SettingController::class, 'getRoleById']);
$router->post('/api/settings/roles', [SettingController::class, 'insertRoles']);
$router->put('/api/settings/roles/{id}', [SettingController::class, 'updateRoles']);
$router->delete('/api/settings/roles/{id}', [SettingController::class, 'deleteRole']);
$router->put('/api/settings/roles/active/{id}', [SettingController::class, 'activeRole']);
$router->put('/api/settings/roles/deactive/{id}', [SettingController::class, 'deactiveRole']);