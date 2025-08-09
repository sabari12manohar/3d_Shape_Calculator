function cube() {
  const side = parseFloat(document.getElementById("cube-side").value);
  const volume = Math.pow(side, 3);
  const surfaceArea = 6 * Math.pow(side, 2);
  const curvedSurfaceArea = 4 * Math.pow(side, 2);
  document.getElementById("cubeV").innerText = volume.toFixed(2);
  document.getElementById("cubeTSA").innerText = surfaceArea.toFixed(2);
  document.getElementById("cubeCSA").innerText = curvedSurfaceArea.toFixed(2);
}

function cuboid() {
  const length = parseFloat(document.getElementById("cuboid-length").value);
  const width = parseFloat(document.getElementById("cuboid-width").value);
  const height = parseFloat(document.getElementById("cuboid-height").value);
  const volume = length * width * height;
  const surfaceArea = 2 * (length * width + width * height + height * length);
  const curvedSurfaceArea = 2 * (length + width) * height;
  document.getElementById("cuboidV").innerText = volume.toFixed(2);
  document.getElementById("cuboidTSA").innerText = surfaceArea.toFixed(2);
  document.getElementById("cuboidCSA").innerText = curvedSurfaceArea.toFixed(2);
}

function sphere() {
  const radius = parseFloat(document.getElementById("sphere-radius").value);
  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  const surfaceArea = 4 * Math.PI * Math.pow(radius, 2);
  document.getElementById("sphereV").innerText = volume.toFixed(2);
  document.getElementById("sphereTSA").innerText = surfaceArea.toFixed(2);
}

function cone() {
  const radius = parseFloat(document.getElementById("cone-radius").value);
  const height = parseFloat(document.getElementById("cone-height").value);
  const volume = (1 / 3) * Math.PI * Math.pow(radius, 2) * height;
  const surfaceArea =
    Math.PI *
    radius *
    (radius + Math.sqrt(Math.pow(height, 2) + Math.pow(radius, 2)));
  document.getElementById("coneV").innerText = volume.toFixed(2);
  document.getElementById("coneTSA").innerText = surfaceArea.toFixed(2);
}

function cylinder() {
  const radius = parseFloat(document.getElementById("cylinder-radius").value);
  const height = parseFloat(document.getElementById("cylinder-height").value);
  const volume = Math.PI * Math.pow(radius, 2) * height;
  const surfaceArea = 2 * Math.PI * radius * (radius + height);
  const curvedSurfaceArea = 2 * Math.PI * radius * height;
  document.getElementById("cylinderV").innerText = volume.toFixed(2);
  document.getElementById("cylinderTSA").innerText = surfaceArea.toFixed(2);
  document.getElementById("cylinderCSA").innerText =
    curvedSurfaceArea.toFixed(2);
}

function hemisphere() {
  const radius = parseFloat(document.getElementById("hemisphere-radius").value);
  const volume = (2 / 3) * Math.PI * Math.pow(radius, 3);
  const surfaceArea = 3 * Math.PI * Math.pow(radius, 2);
  const curvedSurfaceArea = 2 * Math.PI * Math.pow(radius, 2);
  document.getElementById("hemisphereV").innerText = volume.toFixed(2);
  document.getElementById("hemisphereTSA").innerText = surfaceArea.toFixed(2);
  document.getElementById("hemisphereCSA").innerText =
    curvedSurfaceArea.toFixed(2);
}
