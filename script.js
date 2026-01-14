<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Burger AR</title>

    <script src="https://aframe.io/releases/1.4.2/aframe.min.js"></script>
    <script src="https://cdn.jsdelivr.net/gh/AR-js-org/AR.js/aframe/build/aframe-ar.js"></script>

    <style>
        body {
            margin: 0;
            overflow: hidden;
        }
    </style>
</head>

<body>
<a-scene embedded arjs>
    <a-marker preset="hiro">
        <a-entity
            gltf-model="models/burger3d.glb"
            scale="0.5 0.5 0.5"
            rotation="0 180 0"
            position="0 0 0">
        </a-entity>
    </a-marker>

    <a-entity camera></a-entity>
</a-scene>
</body>
</html>
