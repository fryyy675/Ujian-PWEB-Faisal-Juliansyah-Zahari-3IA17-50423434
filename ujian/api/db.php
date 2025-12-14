<?php
$conn = new mysqli("localhost", "root", "", "ujian");
if ($conn->connect_error) {
die("Koneksi gagal");
}
header("Content-Type: application/json");
?>