<?php
namespace App\Core;

class Auth {

    public static $userID = null;
    public static $userEmail = null;
    public static $session = null;

    public static function userID() 
    {
        return self::$userID;
    }

    public static function userEmail()
    {
        return self::$userEmail;
    }

    public static function session()
    {
        return self::$session;
    }

}