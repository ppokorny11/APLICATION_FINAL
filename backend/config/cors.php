<?php

return [
    'allowed_origins' => [
        'http://localhost:4200'
    ],

    'allowed_methods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    'allowed_headers' => [
        'Content-Type',
        'Authorization'
    ],

    'allow_credentials' => false
];