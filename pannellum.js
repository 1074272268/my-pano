<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>我的360°全景</title>
  <script src="pannellum.js"></script>
  <link rel="stylesheet" href="pannellum.css">
  <style>
    *{margin:0;padding:0}
    #panorama{width:100vw;height:100vh}
  </style>
</head>
<body>
  <div id="panorama"></div>
  <script>
    pannellum.viewer('panorama', {
      type: 'equirectangular',
      panorama: 'pano.jpg',
      autoLoad: true,
      showControls: true
    });
  </script>
</body>
</html>