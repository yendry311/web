<?php
namespace PHPMailer\PHPMailer;
class PHPMailer {
    public $isSMTP = false;
    public $Host;
    public $SMTPAuth = true;
    public $Username;
    public $Password;
    public $SMTPSecure;
    public $Port = 587;
    public $From;
    public $FromName;
    public $Subject;
    public $Body;
    public $isHTML = true;
    protected $to = [];
    public function __construct($exceptions = true) {}
    public function isSMTP() { $this->isSMTP = true; }
    public function setFrom($address, $name = '') { $this->From = $address; $this->FromName = $name; }
    public function addAddress($address) { $this->to[] = $address; }
    public function isHTML($bool = true) { $this->isHTML = $bool; }
    public function send() {
        // Minimal SMTP using PHP mail as fallback for hosting environments.
        $headers = "From: {$this->FromName} <{$this->From}>\r\n";
        $headers .= "MIME-Version: 1.0\r\n";
        if ($this->isHTML) {
            $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        }
        return mail(implode(',', $this->to), $this->Subject, $this->Body, $headers);
    }
}
