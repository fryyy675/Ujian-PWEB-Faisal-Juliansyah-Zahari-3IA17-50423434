<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  echo json_encode(["error" => "Data kosong"]);
  exit;
}

$title = $data['title'];
$content = $data['content'];

$stmt = $conn->prepare(
  "INSERT INTO notes (title, content) VALUES (?, ?)"
);
$stmt->bind_param("ss", $title, $content);

$stmt->execute();
echo json_encode(["status" => "success"]);
