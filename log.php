<?php
$data = file_get_contents("php://input");
if ($data !== "") {
    file_put_contents(__DIR__ . "/keys.log", $data . "\n", FILE_APPEND);
}
?>