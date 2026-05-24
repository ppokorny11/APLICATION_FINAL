<?php

namespace App\Core;


class Ping
{
    public function index(): void
    {
        echo json_encode([
            'status' => 'ok',
            'time' => date('Y-m-d H:i:s')
        ]);
    }
}