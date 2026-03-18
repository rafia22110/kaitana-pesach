// ============================================================
//  sea3d.js — קְרִיעַת יַם סוּף — Three.js 3D Scene
// ============================================================

(function initSea3D() {
  var canvas = document.getElementById('sea-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  var W = canvas.offsetWidth  || window.innerWidth;
  var H = canvas.offsetHeight || window.innerHeight;

  // --- Renderer ---
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // --- Scene & Camera ---
  var scene  = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
  camera.position.set(0, 4, 14);
  camera.lookAt(0, 0, 0);

  // --- Fog ---
  scene.fog = new THREE.FogExp2(0x051e20, 0.035);

  // --- Lighting ---
  var ambient = new THREE.AmbientLight(0x00d4ff, 0.4);
  scene.add(ambient);

  var dirLight = new THREE.DirectionalLight(0x00ffff, 0.8);
  dirLight.position.set(5, 10, 5);
  scene.add(dirLight);

  var pointLight1 = new THREE.PointLight(0x00b4d8, 2, 30);
  pointLight1.position.set(-8, 3, 0);
  scene.add(pointLight1);

  var pointLight2 = new THREE.PointLight(0xf0c040, 1.5, 25);
  pointLight2.position.set(8, 5, -5);
  scene.add(pointLight2);

  // --- Left Wall of Sea ---
  var wallGeo = new THREE.PlaneGeometry(3, 10, 20, 40);
  var wallMat = new THREE.MeshPhongMaterial({
    color: 0x0077b6,
    emissive: 0x003566,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    wireframe: false
  });

  var leftWall  = new THREE.Mesh(wallGeo, wallMat);
  var rightWall = new THREE.Mesh(wallGeo, wallMat.clone());

  leftWall.position.set(-5, 2, 0);
  leftWall.rotation.y = Math.PI / 2.5;

  rightWall.position.set(5, 2, 0);
  rightWall.rotation.y = -Math.PI / 2.5;

  scene.add(leftWall);
  scene.add(rightWall);

  // --- Sea Floor (dry path) ---
  var floorGeo = new THREE.PlaneGeometry(8, 20, 30, 30);
  var floorMat = new THREE.MeshPhongMaterial({
    color: 0x8b7355,
    emissive: 0x3d2b1f,
    transparent: true,
    opacity: 0.9
  });
  var floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2;
  scene.add(floor);

  // --- Particles (bubbles + stars rising from sea) ---
  var particleCount = 300;
  var pPositions = new Float32Array(particleCount * 3);
  var pSizes     = new Float32Array(particleCount);

  for (var i = 0; i < particleCount; i++) {
    pPositions[i * 3]     = (Math.random() - 0.5) * 24;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 4;
    pSizes[i] = Math.random() * 3 + 1;
  }

  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeo.setAttribute('size',     new THREE.BufferAttribute(pSizes, 1));

  var pMat = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.12,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true
  });

  var particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // --- Gold particles (from walls) ---
  var goldCount = 150;
  var gPositions = new Float32Array(goldCount * 3);
  for (var j = 0; j < goldCount; j++) {
    var side = j % 2 === 0 ? -1 : 1;
    gPositions[j * 3]     = side * (4 + Math.random() * 3);
    gPositions[j * 3 + 1] = (Math.random() - 0.3) * 10;
    gPositions[j * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  var gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.BufferAttribute(gPositions, 3));
  var gMat = new THREE.PointsMaterial({ color: 0xf0c040, size: 0.08, transparent: true, opacity: 0.8 });
  var goldParticles = new THREE.Points(gGeo, gMat);
  scene.add(goldParticles);

  // --- Wave displacement animation ---
  var clock = new THREE.Clock();
  var splitProgress = 0; // 0 = closed, 1 = fully open

  // Animate walls splitting
  function updateWalls(t) {
    splitProgress = Math.min(1, splitProgress + 0.004);
    var spread = splitProgress * 6;
    var angle  = (Math.PI / 2.5) + splitProgress * 0.4;

    leftWall.position.x  = -4 - spread * 0.5;
    rightWall.position.x =  4 + spread * 0.5;
    leftWall.rotation.y  =  angle;
    rightWall.rotation.y = -angle;

    // Animate wall vertices (wave effect)
    var posL = leftWall.geometry.attributes.position;
    var posR = rightWall.geometry.attributes.position;
    for (var v = 0; v < posL.count; v++) {
      var x = posL.getX(v);
      var y = posL.getY(v);
      var wave = Math.sin(y * 1.5 + t * 2) * 0.2 + Math.sin(x * 2 + t * 1.5) * 0.15;
      posL.setZ(v, wave);
      posR.setZ(v, wave);
    }
    posL.needsUpdate = true;
    posR.needsUpdate = true;
  }

  // Animate floor sand ripple
  function updateFloor(t) {
    var pos = floor.geometry.attributes.position;
    for (var v = 0; v < pos.count; v++) {
      var x = pos.getX(v);
      var z = pos.getY(v);
      var wave = Math.sin(x * 0.8 + t) * 0.05 + Math.sin(z * 0.6 + t * 0.7) * 0.05;
      pos.setZ(v, wave);
    }
    pos.needsUpdate = true;
  }

  // --- Spawn HTML particles ---
  var container = document.getElementById('hero-particles');
  if (container) {
    for (var p = 0; p < 25; p++) {
      (function(idx) {
        setTimeout(function() {
          var el = document.createElement('div');
          el.className = 'particle';
          var size = Math.random() * 4 + 2;
          el.style.cssText = [
            'width:' + size + 'px',
            'height:' + size + 'px',
            'left:' + (Math.random() * 100) + '%',
            '--dur:' + (Math.random() * 8 + 6) + 's',
            '--delay:' + (Math.random() * 4) + 's',
            'opacity:' + (Math.random() * 0.5 + 0.3)
          ].join(';');
          if (container) container.appendChild(el);
        }, idx * 200);
      })(p);
    }
  }

  // --- Animate ---
  function animate() {
    requestAnimationFrame(animate);
    var t = clock.getElapsedTime();

    updateWalls(t);
    updateFloor(t);

    // Rotate particles slowly
    particles.rotation.y = t * 0.03;
    goldParticles.rotation.y = -t * 0.04;

    // Bounce particles upward
    var pos = pGeo.attributes.position;
    for (var i = 0; i < particleCount; i++) {
      var y = pos.getY(i);
      pos.setY(i, y + 0.012);
      if (y > 10) pos.setY(i, -9);
    }
    pos.needsUpdate = true;

    // Camera gentle sway
    camera.position.x = Math.sin(t * 0.15) * 0.8;
    camera.position.y = 4 + Math.sin(t * 0.2) * 0.3;

    // Pulse lights
    pointLight1.intensity = 2 + Math.sin(t * 1.5) * 0.8;
    pointLight2.intensity = 1.5 + Math.sin(t * 1.2 + 1) * 0.5;

    renderer.render(scene, camera);
  }
  animate();

  // --- Resize ---
  window.addEventListener('resize', function() {
    var nW = canvas.offsetWidth  || window.innerWidth;
    var nH = canvas.offsetHeight || window.innerHeight;
    camera.aspect = nW / nH;
    camera.updateProjectionMatrix();
    renderer.setSize(nW, nH);
  });
})();
