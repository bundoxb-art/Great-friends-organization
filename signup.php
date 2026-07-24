<?php
$servername="localhost";
$username="your_username";
$password="your_password";
$dbname="gfo_website";

//create connection
$conn = new mysqli($servername, $username, $password, $dbname);

//Check connection
if($conn->connect_error){
    die("Connection failed:".$conn->connect_error);
}

if(isset($_POST['submit_signup'])){
    $name = $_POST['name'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $sql = "INSERT INTO members (name, email, password) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('sss', $name, $email, $password);

    if($stmt->execute()){
        echo "Signed up successfully!";
    } else {
        echo "Error: " . $conn->error;
    }
}
$conn->close();
?>