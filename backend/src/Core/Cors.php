<?php
namespace App\Core;

class Cors
{
    public static function handle()
    {
        $config = require __DIR__ . '/../../config/cors.php';

        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

        if (in_array($origin, $config['allowed_origins'])) {
            header("Access-Control-Allow-Origin: $origin");
        }

        header("Access-Control-Allow-Methods: " . implode(', ', $config['allowed_methods']));
        header("Access-Control-Allow-Headers: " . implode(', ', $config['allowed_headers']));

        if ($config['allow_credentials']) {
            header("Access-Control-Allow-Credentials: true");
        }

        // 🔥 důležité pro preflight requesty
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit;
        }
    }
}