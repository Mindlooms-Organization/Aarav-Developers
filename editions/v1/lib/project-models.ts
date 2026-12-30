// Geometry recovered from the earlier interpretive project maquettes.
// Software projection keeps these optional studies independent of WebGL support.
type Point = number[];
type Face = { points: Point[]; color: string; normal?: Point };
export function makeModels() {
  const plaster = "#f6efd9",
    stone = "#c7b79d",
    glass = "#466063",
    lit = "#728789",
    metal = "#ab7242",
    verdigris = "#447b78";
  let faces: Face[] = [];
  let size = { w: 1, d: 1, h: 1 };
  const models: { faces: Face[]; size: typeof size }[] = [];
  function block(
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const v = [
      [x - w / 2, y - h / 2, z - d / 2],
      [x + w / 2, y - h / 2, z - d / 2],
      [x + w / 2, y + h / 2, z - d / 2],
      [x - w / 2, y + h / 2, z - d / 2],
      [x - w / 2, y - h / 2, z + d / 2],
      [x + w / 2, y - h / 2, z + d / 2],
      [x + w / 2, y + h / 2, z + d / 2],
      [x - w / 2, y + h / 2, z + d / 2],
    ];
    for (const indices of [
      [0, 1, 2, 3],
      [4, 7, 6, 5],
      [0, 4, 5, 1],
      [3, 2, 6, 7],
      [1, 5, 6, 2],
      [0, 3, 7, 4],
    ]) {
      const points = indices.map((i) => v[i]);
      const a = points[1].map((n, i) => n - points[0][i]),
        b = points[2].map((n, i) => n - points[0][i]);
      const normal = [
        a[2] * b[1] - a[1] * b[2],
        a[0] * b[2] - a[2] * b[0],
        a[1] * b[0] - a[0] * b[1],
      ];
      const length = Math.hypot(...normal) || 1;
      faces.push({ points, color, normal: normal.map((n) => n / length) });
    }
  }
  function strut(a: Point, b: Point, r = 0.025, color = metal) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz) || 1;
    const u: Point = Math.abs(dy / len) < 0.9 ? [-dz, 0, dx] : [dy, -dx, 0];
    const ul = Math.hypot(...u) || 1;
    const q = u.map((v) => (v / ul) * r);
    const v = [
      dy * q[2] - dz * q[1],
      dz * q[0] - dx * q[2],
      dx * q[1] - dy * q[0],
    ].map((n) => n / len);
    const ring = (p: Point) =>
      [0, 1, 2, 3, 4, 5].map((i) =>
        p.map(
          (n, j) =>
            n +
            q[j] * Math.cos((i * Math.PI) / 3) +
            v[j] * Math.sin((i * Math.PI) / 3),
        ),
      );
    const aa = ring(a),
      bb = ring(b);
    for (let i = 0; i < 6; i++)
      faces.push({
        points: [aa[i], aa[(i + 1) % 6], bb[(i + 1) % 6], bb[i]],
        color,
      });
  }
  function base(w: number, d: number, h: number) {
    size = { w, d, h };
    block(stone, 0, 0.07, 0, w, 0.14, d);
    block(plaster, 0, 0.17, 0, w - 0.06, 0.065, d - 0.06);
  }
  function tree(x: number, z: number, s: number) {
    strut([x, 0.2, z], [x, 0.2 + s, z], s * 0.045, stone);
    block("#869b88", x, 0.2 + s, z, s * 0.5, s * 0.7, s * 0.5);
  }
  function finish() {
    models.push({ faces, size });
    faces = [];
  }
  // 72 West. Recessed upper glazing, stepped crown, paired fins and podium.
  base(5.9, 4.5, 10);
  block(stone, 0, 0.69, 0, 4.45, 0.96, 2.5);
  for (let i = 0; i < 5; i++)
    block(plaster, 0, 0.22 + i * 0.23, 0, 4.65, 0.055, 2.72);
  for (let i = -9; i <= 9; i++)
    block(plaster, i * 0.236, 0.69, 1.37, 0.04, 0.93, 0.09);
  for (let k = 0; k < 4; k++) {
    const x = (k - 1.5) * 0.84,
      z = [0.81, 1, 0.84, 1.04][k],
      top = [9.42, 9.96, 9.54, 9.72][k];
    block(stone, x, (top + 1.15) / 2, 0, 0.84, top - 1.15, 1.52);
    block(glass, x, (top + 1.15) / 2, z - 0.07, 0.8, top - 1.15, 0.14);
    for (let i = 0; i < 36; i++) {
      const y = 1.18 + i * 0.226;
      block(plaster, x, y, z, 0.83, 0.035, 0.24);
      for (let j = -1; j <= 1; j++) {
        block(
          (i * 7 + j * 5 + k) % 9 < 3 ? lit : glass,
          x + j * 0.25,
          y + 0.112,
          z + 0.005,
          0.228,
          0.173,
          0.018,
        );
        block(stone, x + j * 0.25, y + 0.051, z + 0.09, 0.248, 0.012, 0.026);
      }
      for (const dir of [-1, 1])
        if (k === 0 || k === 3)
          block(glass, dir * 1.686, y + 0.1, -0.23, 0.018, 0.138, 0.31);
    }
    for (const dir of [-1, 1])
      block(
        k === 2 ? metal : plaster,
        x + dir * 0.39,
        (top + 1.15) / 2,
        z + 0.095,
        0.064,
        top - 1.15,
        0.19,
      );
    block(k === 1 ? metal : plaster, x, top, z, 0.86, 0.1, 0.39);
    if (k === 1)
      for (let i = -4; i <= 4; i++)
        block(metal, x + i * 0.08, top - 0.13, z, 0.023, 0.2, 0.22);
  }
  for (let i = 0; i < 7; i++)
    tree(-2.55 + i * 0.83, 1.82, 0.35 + (i % 3) * 0.09);
  finish();
  // Kundali. Curved canopy with a central braced pylon, cable stays and toll lanes.
  base(12.8, 4.6, 5.15);
  function roof(x: number) {
    return (
      0.79 + 3.08 * Math.exp(-Math.pow(x / 1.04, 2)) + 0.52 * Math.pow(x / 6, 2)
    );
  }
  const vertices: number[] = [];
  for (let n = 0; n <= 120; n++) {
    const x = n / 10 - 6;
    for (const z of [-0.87, 0.87]) vertices.push(x, roof(x), z);
    if (n)
      for (const z of [-0.88, 0.88])
        strut([x - 0.1, roof(x - 0.1), z], [x, roof(x), z], 0.032, plaster);
    if (n % 10 === 0 && x !== 0) {
      for (const z of [-0.58, 0.58])
        strut([x, 0.2, z], [x, roof(x), z], 0.043, plaster);
      block(stone, x, 0.26, 0, 0.19, 0.12, 3.25);
      block(glass, x, 0.48, 0.43, 0.17, 0.4, 0.36);
      if (Math.abs(x) >= 2)
        strut([x, roof(x), 0], [Math.sign(x) * 0.39, 4.35, 0], 0.012);
    }
  }
  for (let i = 0; i < vertices.length - 6; i += 6) {
    faces.push({
      points: [
        vertices.slice(i, i + 3),
        vertices.slice(i + 3, i + 6),
        vertices.slice(i + 9, i + 12),
        vertices.slice(i + 6, i + 9),
      ] as Point[],
      color: verdigris,
    });
  }
  for (const z of [-1, 1]) {
    for (const sign of [-1, 1]) {
      strut([sign * 0.85, 0.2, z], [sign * 0.39, 4.67, z], 0.064, plaster);
      strut([sign * 0.4, 4.3, z], [sign * 0.4, 4.3, 0], 0.03);
      for (let j = 0; j < 5; j++) {
        const x = 0.71 - j * 0.064,
          y = 0.89 + j * 0.62;
        strut(
          [x * sign, y, z],
          [-(x - 0.064) * sign, y + 0.62, z],
          0.023,
          plaster,
        );
        strut([-x, y, z], [x, y, z], 0.024, plaster);
      }
    }
    for (let i = 0; i < 20; i++) {
      const p = (j: number): Point => [
        0.39 * Math.cos((j * Math.PI) / 20),
        4.67 + 0.39 * Math.sin((j * Math.PI) / 20),
        z,
      ];
      strut(p(i), p(i + 1), 0.055, plaster);
    }
    strut([-0.4, 4.3, z], [0.4, 4.3, z], 0.055, plaster);
  }
  finish();
  // Monterossa. Six commercial levels with stepped punched-window surrounds.
  base(9.5, 6, 7.9);
  block(stone, 0, 3.66, -0.15, 6.3, 6.9, 3.24);
  for (let i = 0; i < 7; i++) {
    const y = 0.72 + i;
    for (let j = -6; j <= 6; j++) {
      block(
        (j + i * 7) % 5 === 0 ? lit : glass,
        j * 0.48,
        y,
        1.5,
        0.462,
        0.97,
        0.06,
      );
      block(plaster, j * 0.48, y, 1.55, 0.019, 0.98, 0.03);
    }
    block(plaster, 0, y + 0.5, 1.54, 6.33, 0.043, 0.15);
    if (i < 4) block(stone, 0, y + 0.4, 1.61, 3.1, 0.23, 0.14);
  }
  for (const s of [-1, 1])
    for (let j = 0; j < 2; j++) {
      const x = s * (2.66 - j * 0.93),
        count = j === 0 ? 5 : 4;
      for (let i = 0; i < count; i++) {
        const y = 1.72 + i;
        block(plaster, x, y + 0.4, 1.69, 1.06, 0.23, 0.3);
        for (const side of [-1, 1])
          block(plaster, x + side * 0.45, y, 1.7, 0.16, 1, 0.32);
        block(metal, x, y - 0.36, 1.75, 0.94, 0.048, 0.21);
      }
    }
  for (let i = 0; i < 34; i++)
    block(verdigris, 0, 4.11 + i * 0.087, 1.58, 0.62, 0.064, 0.09);
  block(stone, 0, 7.18, 0, 6.84, 0.32, 3.88);
  block(plaster, 0, 7.55, 0, 2.4, 0.57, 1.78);
  for (let i = -10; i <= 10; i++)
    block(plaster, i * 0.165, 7.88, 0, 0.08, 0.06, 2.72);
  for (const side of [-1, 1])
    for (let i = 0; i < 4; i++)
      tree(side * 3.87, i * 1.18 - 1.55, 0.74 + i * 0.07);
  finish();
  return models;
}
