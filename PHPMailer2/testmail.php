<?php

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set the internal character encoding
mb_internal_encoding("UTF-8");

// Define the email parameters
$to = "venkat408prabhu@gmail.com";
$subject = "Test Subject"; // Subject with multibyte characters
$body = "Test Mail"; // Body with multibyte characters
$headers = "From: info@nexortest.com\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send the email
if (mb_send_mail($to, $subject, $body, $headers)) {
    echo "Email sent successfully.";
} else {
    echo "Failed to send email.";
}