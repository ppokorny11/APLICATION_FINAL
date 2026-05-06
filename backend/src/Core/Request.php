<?php
namespace App\Core;

class Request
{
    public static function json()
    {
        return json_decode(file_get_contents("php://input"), true);
    }
}