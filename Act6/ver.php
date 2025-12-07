<?php
if (!isset($_GET["file"])) {
    die("Archivo no especificado");
}
$nombreDelArchivo = basename($_GET["file"]);
$rutaDelArchivo = "uploads/" . $nombreDelArchivo;
if (!file_exists($rutaDelArchivo)) {
    die("Archivo no encontrado");
}
$extension = strtolower(pathinfo($rutaDelArchivo, PATHINFO_EXTENSION));
$protocoloUsado = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") ? "https" : "http";
$servidorHost = $_SERVER["HTTP_HOST"];
$carpetaActual = rtrim(dirname($_SERVER["REQUEST_URI"]), "/\\");
$urlCompleta = $protocoloUsado . "://" . $servidorHost . $carpetaActual . "/" . $rutaDelArchivo;
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Vista de archivo</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="body-ver">
<div class="contenedor-ver">
    <h2><?php echo htmlspecialchars($nombreDelArchivo); ?></h2>
    <div class="visor">
        <?php if ($extension === "pdf"): ?>
            <embed src="<?php echo $rutaDelArchivo; ?>" type="application/pdf" width="100%" height="600px">
        <?php elseif (in_array($extension, ["doc", "docx", "xls", "xlsx"])): ?>
            <iframe src="https://view.officeapps.live.com/op/embed.aspx?src=<?php echo urlencode($urlCompleta); ?>" width="100%" height="600px" frameborder="0"></iframe>
        <?php else: ?>
            <p>No se puede mostrar una vista previa para este tipo de archivo.</p>
            <a href="<?php echo $rutaDelArchivo; ?>">Descargar</a>
        <?php endif; ?>
    </div>
</div>
</body>
</html>
