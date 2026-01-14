<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nombre  = htmlspecialchars($_POST['nombre'] ?? '');
    $correo  = filter_var($_POST['correo'] ?? '', FILTER_SANITIZE_EMAIL);
    $mensaje = htmlspecialchars($_POST['mensaje'] ?? '');

    $mail = new PHPMailer(true);

    try {
        // === DATOS DEL HOSTING (RELLENAR AL SUBIR) ===
        // $mail->isSMTP(); // Descomenta si tu hosting lo requiere
        // $mail->Host       = 'mail.tudominio.com';
        // $mail->SMTPAuth   = true;
        // $mail->Username   = 'citas@tudominio.com';
        // $mail->Password   = 'CONTRASEÑA_DEL_CORREO';
        // $mail->SMTPSecure = 'tls';
        // $mail->Port       = 587;

        $mail->setFrom('citas@tudominio.com', 'Clínica');
        $mail->addAddress('citas@tudominio.com');

        $mail->isHTML(true);
        $mail->Subject = 'Nueva cita desde la web';
        $mail->Body = "
            <strong>Nombre:</strong> $nombre <br>
            <strong>Correo:</strong> $correo <br>
            <strong>Mensaje:</strong><br>$mensaje
        ";

        if ($mail->send()) {
            echo 'ok';
        } else {
            echo 'error';
        }
    } catch (Exception $e) {
        echo 'error';
    }
}
