<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  echo json_encode(["error" => "Data kosong"]);
  exit;
}

$id = $data['id'];

$stmt = $conn->prepare(
  "DELETE FROM notes WHERE id=?"
);
$stmt->bind_param("i", $id);

$stmt->execute();
echo json_encode(["status" => "deleted"]);
