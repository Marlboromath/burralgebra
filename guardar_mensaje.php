

<?php
include("guardar_mensaje.php"); 

$tipo_usuario = $_POST['tipo_usuario'];
$mensaje = $_POST['mensaje'];

$sql = "INSERT INTO mensajes (tipo_usuario, mensaje)
        VALUES ('$tipo_usuario', '$mensaje')";

if ($conexion->query($sql)) {
    echo "Mensaje enviado correctamente";
} else {
    echo "Error: " . $conexion->error;
}
?>
