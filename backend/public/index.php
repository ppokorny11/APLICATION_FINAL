<?php
error_reporting(E_ALL);
ini_set('display_errors', 0); // ❗ vypnout HTML chyby
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/../vendor/autoload.php';

use App\Core\Router;
use App\Core\Cors;

Cors::handle(); // 🔥 MUSÍ být první

/* SET ENVIROMENT - INITIALIZE */
$dotenv = \Dotenv\Dotenv::createImmutable(__DIR__ . '/../');
$dotenv->load(); 

// 🔥 DEBUG (dočasně)
if (!isset($_ENV['MAIL_HOST'])) {
    die('ENV NOT LOADED');
}

/* SET ROUTER - INITIALIZE */
$router = new Router();

require __DIR__ . '/../routes/api.php';

$router->run();

set_exception_handler(function ($e) {
    http_response_code(400);
    echo json_encode([
        'error' => $e->getMessage()
    ]);
    exit;
});

set_error_handler(function ($severity, $message, $file, $line) {
    http_response_code(500);
    echo json_encode([
        'error' => $message
    ]);
    exit;
});



