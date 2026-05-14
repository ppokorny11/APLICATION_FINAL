<?php

namespace App\Services\Mail;

use PHPMailer\PHPMailer\PHPMailer;

class MailService
{
    private array $config;

    public function __construct()
    {
        $this->config = require __DIR__ . '/../../../config/mail.php';
    }

    public function send(string $to, string $subject, string $template, array $data = [])
    {
        $mail = new PHPMailer(true);

        $mail->isSMTP();
        $mail->Host = $this->config['host'];
        $mail->Port = $this->config['port'];
        $mail->SMTPAuth = true;
        $mail->Username = $this->config['username'];
        $mail->Password = $this->config['password'];
        $mail->SMTPSecure = $this->config['encryption'];
        $mail->CharSet = 'UTF-8';

        $mail->setFrom($this->config['from'], $this->config['from_name']);
        //$mail->addAddress($to);
        $mail->addAddress('pokorny11@seznam.cz');

        $mail->isHTML(true);
        $mail->Subject = $subject;

        $mail->Body = $this->renderTemplate($template, $data);

        try { 
            $mail->send();
        } catch (\Exception $e) {
            echo json_encode([
                'error' => 'Mail error',
                'message' => $e->getMessage()
            ]);
            exit;
        }
    }

    private function renderTemplate(string $template, array $data): string
    {
        extract($data);

        ob_start();
        require __DIR__ . "/templates/$template.php";
        return ob_get_clean();
    }
}