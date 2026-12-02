import * as THREE from "three";

export interface Built3DIcon {
  group: THREE.Group;
  dispose: () => void;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createPolygonShape(points: [number, number][]): THREE.Shape {
  const shape = new THREE.Shape();
  points.forEach(([px, py], i) => {
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  return shape;
}

function createJShape(): THREE.Shape {
  // Clean geometric J matching the JS badge bottom-right style
  return createPolygonShape([
    [-0.14, 0.24],
    [-0.02, 0.24],
    [-0.02, -0.22],
    [-0.06, -0.32],
    [-0.18, -0.36],
    [-0.31, -0.32],
    [-0.36, -0.22],
    [-0.25, -0.17],
    [-0.22, -0.24],
    [-0.16, -0.25],
    [-0.14, -0.20],
  ]);
}

function createSShape(): THREE.Shape {
  // Crisp geometric S
  return createPolygonShape([
    [0.42, 0.20],
    [0.34, 0.25],
    [0.18, 0.25],
    [0.10, 0.18],
    [0.10, 0.05],
    [0.18, -0.02],
    [0.32, -0.05],
    [0.34, -0.14],
    [0.30, -0.23],
    [0.20, -0.24],
    [0.14, -0.18],
    [0.05, -0.23],
    [0.13, -0.34],
    [0.33, -0.34],
    [0.45, -0.23],
    [0.45, -0.04],
    [0.35, 0.04],
    [0.22, 0.07],
    [0.21, 0.14],
    [0.27, 0.16],
    [0.35, 0.12],
  ]);
}

function createTShape(): THREE.Shape {
  return createPolygonShape([
    [-0.44, 0.24],
    [-0.04, 0.24],
    [-0.04, 0.13],
    [-0.18, 0.13],
    [-0.18, -0.34],
    [-0.30, -0.34],
    [-0.30, 0.13],
    [-0.44, 0.13],
  ]);
}

function createRShape(): THREE.Shape {
  const shape = createPolygonShape([
    [-0.28, -0.34],
    [-0.14, -0.34],
    [-0.14, -0.05],
    [0.02, -0.05],
    [0.16, -0.34],
    [0.32, -0.34],
    [0.15, -0.02],
    [0.26, 0.06],
    [0.28, 0.20],
    [0.20, 0.31],
    [0.05, 0.34],
    [-0.28, 0.34],
  ]);

  const hole = new THREE.Path();
  hole.moveTo(-0.14, 0.23);
  hole.lineTo(0.04, 0.23);
  hole.lineTo(0.14, 0.18);
  hole.lineTo(0.14, 0.09);
  hole.lineTo(0.04, 0.05);
  hole.lineTo(-0.14, 0.05);
  hole.closePath();
  shape.holes.push(hole);
  return shape;
}

function createPythonSnakeShape(): THREE.Shape {
  // Single symmetrical top snake of the Python logo (origin roughly centered)
  const s = new THREE.Shape();
  s.moveTo(-0.04, 0.88);
  s.quadraticCurveTo(0.46, 0.88, 0.46, 0.56);
  s.lineTo(0.46, 0.14);
  s.quadraticCurveTo(0.46, -0.05, 0.25, -0.05);
  s.lineTo(-0.24, -0.05);
  s.quadraticCurveTo(-0.48, -0.05, -0.48, -0.28);
  s.lineTo(-0.48, -0.42);
  s.quadraticCurveTo(-0.76, -0.42, -0.76, 0.00);
  s.lineTo(-0.76, 0.28);
  s.quadraticCurveTo(-0.76, 0.44, -0.52, 0.44);
  s.lineTo(-0.02, 0.44);
  s.lineTo(-0.02, 0.52);
  s.lineTo(-0.46, 0.52);
  s.lineTo(-0.46, 0.66);
  s.quadraticCurveTo(-0.46, 0.88, -0.04, 0.88);

  // Eye cutout
  const eye = new THREE.Path();
  eye.absarc(-0.22, 0.70, 0.075, 0, Math.PI * 2, true);
  s.holes.push(eye);
  return s;
}

export function buildTechIconGroup(id: string, name: string, fallbackColor = "#10b981"): Built3DIcon {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const key = `${id} ${name}`.toLowerCase();

  // ------------------------------------------------------------------
  // 1. JAVASCRIPT: Iconic Yellow Rounded Square + Embossed 3D "JS"
  // ------------------------------------------------------------------
  if (key.includes("javascript") && !key.includes("typescript")) {
    const baseShape = createRoundedRectShape(1.78, 1.78, 0.22);
    const baseGeo = trackGeo(
      new THREE.ExtrudeGeometry(baseShape, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3,
      })
    );
    baseGeo.translate(0, 0, -0.12);

    const jsMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f7df1e"),
        metalness: 0.35,
        roughness: 0.28,
      })
    );
    const darkMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#09090b"),
        metalness: 0.2,
        roughness: 0.45,
      })
    );

    group.add(new THREE.Mesh(baseGeo, jsMat));

    const letterOpts = {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    };
    const jGeo = trackGeo(new THREE.ExtrudeGeometry(createJShape(), letterOpts));
    const sGeo = trackGeo(new THREE.ExtrudeGeometry(createSShape(), letterOpts));

    const frontLetters = new THREE.Group();
    const jFront = new THREE.Mesh(jGeo, darkMat);
    const sFront = new THREE.Mesh(sGeo, darkMat);
    jFront.position.set(0.24, -0.26, 0.14);
    sFront.position.set(0.24, -0.26, 0.14);
    frontLetters.add(jFront, sFront);
    group.add(frontLetters);

    const backLetters = frontLetters.clone();
    backLetters.rotation.y = Math.PI;
    group.add(backLetters);
  }

  // ------------------------------------------------------------------
  // 2. TYPESCRIPT (if added via CMS): Blue Rounded Square + "TS"
  // ------------------------------------------------------------------
  else if (key.includes("typescript")) {
    const baseShape = createRoundedRectShape(1.78, 1.78, 0.22);
    const baseGeo = trackGeo(
      new THREE.ExtrudeGeometry(baseShape, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3,
      })
    );
    baseGeo.translate(0, 0, -0.12);

    const tsMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#3178c6"),
        metalness: 0.4,
        roughness: 0.25,
      })
    );
    const whiteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#fafafa"),
        metalness: 0.15,
        roughness: 0.35,
      })
    );

    group.add(new THREE.Mesh(baseGeo, tsMat));

    const letterOpts = {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    };
    const tGeo = trackGeo(new THREE.ExtrudeGeometry(createTShape(), letterOpts));
    const sGeo = trackGeo(new THREE.ExtrudeGeometry(createSShape(), letterOpts));

    const frontLetters = new THREE.Group();
    const tFront = new THREE.Mesh(tGeo, whiteMat);
    const sFront = new THREE.Mesh(sGeo, whiteMat);
    tFront.position.set(0.24, -0.26, 0.14);
    sFront.position.set(0.24, -0.26, 0.14);
    frontLetters.add(tFront, sFront);
    group.add(frontLetters);

    const backLetters = frontLetters.clone();
    backLetters.rotation.y = Math.PI;
    group.add(backLetters);
  }

  // ------------------------------------------------------------------
  // 3. NODE.JS: Iconic Green Beveled Hexagon + Inner Isometric Cube
  // ------------------------------------------------------------------
  else if (key.includes("node")) {
    const outerHex = new THREE.Shape();
    const innerHex = new THREE.Path();
    const outerR = 1.05;
    const innerR = 0.66;

    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 6;
      const ox = Math.cos(a) * outerR;
      const oy = Math.sin(a) * outerR;
      const ix = Math.cos(a) * innerR;
      const iy = Math.sin(a) * innerR;
      if (i === 0) {
        outerHex.moveTo(ox, oy);
        innerHex.moveTo(ix, iy);
      } else {
        outerHex.lineTo(ox, oy);
        innerHex.lineTo(ix, iy);
      }
    }
    outerHex.closePath();
    innerHex.closePath();
    outerHex.holes.push(innerHex);

    const hexGeo = trackGeo(
      new THREE.ExtrudeGeometry(outerHex, {
        depth: 0.28,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 3,
      })
    );
    hexGeo.translate(0, 0, -0.14);

    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#3c873a"),
        emissive: new THREE.Color("#10b981"),
        emissiveIntensity: 0.22,
        metalness: 0.55,
        roughness: 0.25,
      })
    );

    const coreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#68a063"),
        metalness: 0.48,
        roughness: 0.22,
      })
    );

    const wireMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#34d399"),
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );

    group.add(new THREE.Mesh(hexGeo, nodeMat));

    const cubeGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.68, 0.68));
    const coreCube = new THREE.Mesh(cubeGeo, coreMat);
    coreCube.rotation.set(Math.PI / 5, Math.PI / 4, 0);
    const coreWire = new THREE.Mesh(cubeGeo, wireMat);
    coreWire.rotation.copy(coreCube.rotation);
    coreWire.scale.setScalar(1.04);

    group.add(coreCube, coreWire);
  }

  // ------------------------------------------------------------------
  // 4. RUST: Iconic 16-Tooth Gear Cog + Bold 3D Center "R"
  // ------------------------------------------------------------------
  else if (key.includes("rust")) {
    const gearShape = new THREE.Shape();
    const teeth = 16;
    const outerR = 1.08;
    const baseR = 0.88;
    const holeR = 0.62;

    for (let i = 0; i < teeth; i++) {
      const a0 = (i / teeth) * Math.PI * 2;
      const a1 = ((i + 0.22) / teeth) * Math.PI * 2;
      const a2 = ((i + 0.48) / teeth) * Math.PI * 2;
      const a3 = ((i + 0.72) / teeth) * Math.PI * 2;

      const pts: [number, number][] = [
        [Math.cos(a0) * baseR, Math.sin(a0) * baseR],
        [Math.cos(a1) * outerR, Math.sin(a1) * outerR],
        [Math.cos(a2) * outerR, Math.sin(a2) * outerR],
        [Math.cos(a3) * baseR, Math.sin(a3) * baseR],
      ];
      pts.forEach(([px, py], idx) => {
        if (i === 0 && idx === 0) gearShape.moveTo(px, py);
        else gearShape.lineTo(px, py);
      });
    }
    gearShape.closePath();

    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
    gearShape.holes.push(centerHole);

    const gearGeo = trackGeo(
      new THREE.ExtrudeGeometry(gearShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 2,
      })
    );
    gearGeo.translate(0, 0, -0.11);

    const steelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#e4e4e7"),
        metalness: 0.82,
        roughness: 0.22,
      })
    );

    const rustOrangeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#ea580c"),
        metalness: 0.6,
        roughness: 0.28,
      })
    );

    group.add(new THREE.Mesh(gearGeo, steelMat));

    // Spoke crossbars connecting gear to center R
    const spokeGeo = trackGeo(new THREE.BoxGeometry(1.3, 0.09, 0.12));
    const spoke1 = new THREE.Mesh(spokeGeo, steelMat);
    const spoke2 = new THREE.Mesh(spokeGeo, steelMat);
    spoke2.rotation.z = Math.PI / 2;
    group.add(spoke1, spoke2);

    // Center "R"
    const rGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRShape(), {
        depth: 0.26,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.02,
        bevelSegments: 2,
      })
    );
    rGeo.translate(0, 0, -0.13);
    const rMesh = new THREE.Mesh(rGeo, rustOrangeMat);
    rMesh.scale.setScalar(1.32);
    group.add(rMesh);
  }

  // ------------------------------------------------------------------
  // 5. JAVA: Iconic 3D Coffee Cup + Saucer + Rising Steam Waves
  // ------------------------------------------------------------------
  else if (key.includes("java")) {
    const cupPoints = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.40, -0.58),
      new THREE.Vector2(0.55, -0.35),
      new THREE.Vector2(0.62, 0.08),
      new THREE.Vector2(0.62, 0.14),
      new THREE.Vector2(0.55, 0.14),
      new THREE.Vector2(0.49, -0.32),
      new THREE.Vector2(0.35, -0.51),
      new THREE.Vector2(0.0, -0.51),
    ];
    const cupGeo = trackGeo(new THREE.LatheGeometry(cupPoints, 32));

    const saucerPoints = [
      new THREE.Vector2(0.0, -0.68),
      new THREE.Vector2(0.62, -0.68),
      new THREE.Vector2(0.88, -0.59),
      new THREE.Vector2(0.88, -0.55),
      new THREE.Vector2(0.58, -0.61),
      new THREE.Vector2(0.0, -0.61),
    ];
    const saucerGeo = trackGeo(new THREE.LatheGeometry(saucerPoints, 32));

    const handleGeo = trackGeo(new THREE.TorusGeometry(0.24, 0.055, 12, 24, Math.PI));

    const cupMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#60a5fa"),
        metalness: 0.45,
        roughness: 0.22,
      })
    );

    const steamMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f97316"),
        emissive: new THREE.Color("#ea580c"),
        emissiveIntensity: 0.25,
        metalness: 0.35,
        roughness: 0.25,
      })
    );

    const cupMesh = new THREE.Mesh(cupGeo, cupMat);
    const saucerMesh = new THREE.Mesh(saucerGeo, cupMat);
    const handleMesh = new THREE.Mesh(handleGeo, cupMat);
    handleMesh.position.set(0.56, -0.18, 0);
    handleMesh.rotation.z = -Math.PI / 2;

    // Two wavy rising Java steam curves
    const steamCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.14, 0.26, 0),
      new THREE.Vector3(-0.24, 0.48, 0.06),
      new THREE.Vector3(-0.02, 0.72, -0.04),
      new THREE.Vector3(-0.16, 0.98, 0),
    ]);
    const steamCurve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.16, 0.26, 0),
      new THREE.Vector3(0.06, 0.46, -0.06),
      new THREE.Vector3(0.26, 0.68, 0.05),
      new THREE.Vector3(0.12, 0.92, 0),
    ]);

    const steamGeo1 = trackGeo(new THREE.TubeGeometry(steamCurve1, 20, 0.05, 8, false));
    const steamGeo2 = trackGeo(new THREE.TubeGeometry(steamCurve2, 20, 0.045, 8, false));

    group.add(
      cupMesh,
      saucerMesh,
      handleMesh,
      new THREE.Mesh(steamGeo1, steamMat),
      new THREE.Mesh(steamGeo2, steamMat)
    );
  }

  // ------------------------------------------------------------------
  // 6. PYTHON: Iconic Dual Interlocking Blue & Yellow Snakes
  // ------------------------------------------------------------------
  else if (key.includes("python")) {
    const snakeShape = createPythonSnakeShape();
    const snakeGeo = trackGeo(
      new THREE.ExtrudeGeometry(snakeShape, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 3,
      })
    );
    snakeGeo.translate(0, 0, -0.12);

    const pyBlueMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#3776ab"),
        metalness: 0.35,
        roughness: 0.25,
      })
    );

    const pyYellowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#ffd343"),
        metalness: 0.35,
        roughness: 0.25,
      })
    );

    const topSnake = new THREE.Mesh(snakeGeo, pyBlueMat);
    topSnake.position.set(0, 0.06, 0.05);

    const bottomSnake = new THREE.Mesh(snakeGeo, pyYellowMat);
    bottomSnake.rotation.z = Math.PI;
    bottomSnake.position.set(0, -0.06, -0.05);

    group.add(topSnake, bottomSnake);
    group.scale.setScalar(0.95);
  }

  // ------------------------------------------------------------------
  // 7. FALLBACK: Clean Tech Core + Orbital Ring
  // ------------------------------------------------------------------
  else {
    const coreGeo = trackGeo(new THREE.OctahedronGeometry(0.75, 0));
    const ringGeo = trackGeo(new THREE.TorusGeometry(1.0, 0.06, 12, 32));
    const coreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(fallbackColor),
        metalness: 0.75,
        roughness: 0.25,
      })
    );
    const ringMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#e4e4e7"),
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    group.add(new THREE.Mesh(coreGeo, coreMat), ring);
  }

  return {
    group,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
