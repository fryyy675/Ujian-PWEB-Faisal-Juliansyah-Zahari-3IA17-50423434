<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  echo json_encode(["error" => "Data kosong"]);
  exit;
}

$id = $data['id'];
$title = $data['title'];
$content = $data['content'];

$stmt = $conn->prepare(
  "UPDATE notes SET title=?, content=? WHERE id=?"
);
$stmt->bind_param("ssi", $title, $content, $id);

$stmt->execute();
echo json_encode(["status" => "updated"]);
