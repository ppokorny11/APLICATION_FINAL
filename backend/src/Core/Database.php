<?php
namespace App\Core;

use PDO;

class Database
{
    private static ?PDO $instance = null;

    public static function get(): PDO
    {
        if (!self::$instance) {
            $config = parse_ini_file(__DIR__ . '/../../.env');

            self::$instance = new PDO(
                "mysql:host={$config['DB_HOST']};dbname={$config['DB_NAME']};charset={$config['DB_CHARSET']}",
                $config['DB_USER'],
                $config['DB_PASS']
            );

            self::$instance->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        }

        return self::$instance;
    }
}
?>