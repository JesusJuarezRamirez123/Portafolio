<?php
$mensajito = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (isset($_FILES["archivo"]) && $_FILES["archivo"]["error"] === 0) {
        $tiposPermitidos = ["pdf", "doc", "docx", "xls", "xlsx"];
        $nombreArchivo = $_FILES["archivo"]["name"];
        $archivoTemporal = $_FILES["archivo"]["tmp_name"];
        $extension = strtolower(pathinfo($nombreArchivo, PATHINFO_EXTENSION));
        if (in_array($extension, $tiposPermitidos)) {
            if (!is_dir("uploads")) {
                mkdir("uploads");
            }
            $rutaDestino = "uploads/" . uniqid() . "_" . $nombreArchivo;
            if (move_uploaded_file($archivoTemporal, $rutaDestino)) {
                $mensajito = "Archivo subido correctamente";
            } else {
                $mensajito = "Error al mover el archivo";
            }
        } else {
            $mensajito = "Tipo de archivo no permitido";
        }
    } else {
        $mensajito = "No se seleccionó archivo";
    }
}
$listaArchivos = [];
if (is_dir("uploads")) {
    $listaArchivos = array_diff(scandir("uploads"), [".", ".."]);
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Visualizador de archivos</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="contenedor">
    <h1>Visualizador de archivos</h1>
    <form class="formulario" action="" method="post" enctype="multipart/form-data">
        <label class="boton-archivo">
            <span id="texto-archivo">Seleccionar archivo</span>
            <input type="file" name="archivo" id="archivo">
        </label>
        <button type="submit">Subir</button>
    </form>
    <?php if ($mensajito !== ""): ?>
        <div class="mensaje"><?php echo htmlspecialchars($mensajito); ?></div>
    <?php endif; ?>
    <div class="buscador">
        <input type="text" id="buscar" placeholder="Buscar archivo">
    </div>
    <table class="tabla" id="tablaArchivos">
        <thead>
        <tr>
            <th>Nombre</th>
            <th>Tamaño</th>
            <th>Ver</th>
        </tr>
        </thead>
        <tbody>
        <?php foreach ($listaArchivos as $archivoActual): ?>
            <?php
            $rutaCompleta = "uploads/" . $archivoActual;
            $tamanoBytes = filesize($rutaCompleta);
            $tamanoMostrar = round($tamanoBytes / 1024, 2) . " KB";
            ?>
            <tr>
                <td class="nombre"><?php echo htmlspecialchars($archivoActual); ?></td>
                <td><?php echo $tamanoMostrar; ?></td>
                <td><a href="ver.php?file=<?php echo urlencode($archivoActual); ?>" target="_blank">Abrir</a></td>
            </tr>
        <?php endforeach; ?>
        </tbody>
    </table>
</div>
<script src="script.js"></script>
</body>
</html>
