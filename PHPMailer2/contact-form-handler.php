<html>

<head>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">

    <style>
        p {
            background-color: #C19854;
            color: #fff;
            text-align: center;
            font-size: 24px;
            font-weight: 600;
            padding: 40px;
            max-width: 450px;
            border-radius: 10px;
            margin: auto;
            margin-top: 100px;
            font-family: ' Montserrat, sans-serif ';
        }
        
        a {
            display: inline-block;
            padding: 8px 24px;
            border-radius: 25px;
            background-color: #C19854;
            color: #fff;
            font-size: 18px;
            text-decoration: none;
            text-align: center;
            margin-top: 32px;
        }
        
        div {
            text-align: center;
        }
    </style>
</head>
<?php
 
if($_POST) {
    $name = "";
    $email = "";
    $company = "";
    $country = "";
    $state = "";
    $countrycode = "";
    $phone = "";
    $service = "";
    $otherindustry = "";
    $message = "";
    $email_body = "<div>";
     
    if(isset($_POST['name'])) {
        $name = filter_var($_POST['name'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Name:</b></label>&nbsp;<span>".$name."</span>
                        </div>";
    }
    if(isset($_POST['company'])) {
        $company = filter_var($_POST['company'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Company:</b></label>&nbsp;<span>".$company."</span>
                        </div>";
    }
    if(isset($_POST['country_code'])) {
        $phone = filter_var($_POST['country_code'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Mobile:</b></label>&nbsp;<span>".$phone."</span>
                        </div>";
    }

    if(isset($_POST['phone'])) {
        $countrycode = filter_var($_POST['phone'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>CountryCode:</b></label>&nbsp;<span>".$countrycode."</span>
                        </div>";
    }
    if(isset($_POST['email'])) {
        $email = str_replace(array("\r", "\n", "%0a", "%0d"), '', $_POST['email']);
        $email = filter_var($email, FILTER_VALIDATE_EMAIL);
        $email_body .= "<div>
                           <label><b>Email ID:</b></label>&nbsp;<span>".$email."</span>
                        </div>";
    }

    if(isset($_POST['country'])) {
        $country = filter_var($_POST['country'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Country:</b></label>&nbsp;<span>".$country."</span>
                        </div>";
    }

    if(isset($_POST['state'])) {
        $state = filter_var($_POST['state'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>State:</b></label>&nbsp;<span>".$state."</span>
                        </div>";
    }

          
    if(isset($_POST['service'])) {
        $service = filter_var($_POST['service'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Industry:</b></label>&nbsp;<span>".$service."</span>
                        </div>";
    }
    if(isset($_POST['other_industry'])) {
        $otherindustry = filter_var($_POST['other_industry'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Other Industry:</b></label>&nbsp;<span>".$otherindustry."</span>
                        </div>";
    }
    if(isset($_POST['requirement'])) {
        $message = filter_var($_POST['requirement'], FILTER_SANITIZE_STRING);
        $email_body .= "<div>
                           <label><b>Comments:</b></label>&nbsp;<span>".$message."</span>
                        </div>";
    }
    
    
    mb_internal_encoding("UTF-8");
    
    $recipient = "market@nexortest.com";
    $email_title ="Web Enquiry";
    $email_body .= "</div>";
    $headers = "From: info@nexortest.com\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    // $headers  = 'MIME-Version: 1.0' . "\r\n"
    // .'Content-type: text/html; charset=utf-8' . "\r\n"
    // .'From: ' . $recipient . "\r\n";
     
    if(mb_send_mail($recipient, $email_title, $email_body, $headers)) {
        echo "<p>Thank you for contacting us, $name. You will get a reply Soon.</p>";
        
	echo '<div><a href="https://nexortest.com/">Back To Home</a></div>'; 

    } else {
        echo '<div class="submit-text">We are sorry but the email did not go through. <div><a class="back-link" href="">Back To Homepage</a></div></div> ';
    }
     
} else {
    echo '<p>Something went wrong</p>';
}
?>

</html>