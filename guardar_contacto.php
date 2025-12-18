<?php
$host = "localhost";
$user = "root";
$pass = "usbw";
$db   = "burralgebra";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

/* Recibir datos del formulario */
$nombre = $_POST['nombre'];
$correo = $_POST['correo'];
$tipo_usuario = $_POST['tipo_usuario'];
$mensaje = $_POST['mensaje'];

/* Insertar datos */
$sql = "INSERT INTO contacto (nombre, correo, tipo_usuario, mensaje)
        VALUES (?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssss", $nombre, $correo, $tipo_usuario, $mensaje);

if ($stmt->execute()) {
    echo "Mensaje guardado correctamente ✅";
} else {
    echo "Error al guardar el mensaje ❌";
}

$stmt->close();
$conn->close();
?>
