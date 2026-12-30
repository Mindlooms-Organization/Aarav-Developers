import type { makeModels } from "./project-models";
type Model = ReturnType<typeof makeModels>[number];
export type ModelView = { yaw: number; tilt: number; zoom: number };
// Real per-pixel depth testing resolves intersecting slabs, fins and cable supports.
export function createModelRenderer(canvas: HTMLCanvasElement, model: Model) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw new Error("WebGL unavailable");
  function shader(type: number, source: string) {
    const shader = gl!.createShader(type)!;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
      gl!.deleteShader(shader);
      throw new Error("Shader compilation failed");
    }
    return shader;
  }
  const vertex = shader(
    gl.VERTEX_SHADER,
    `attribute vec3 position;attribute vec3 color;varying vec3 tint;void main(){gl_Position=vec4(position,1.0);tint=color;}`,
  );
  const fragment = shader(
    gl.FRAGMENT_SHADER,
    `precision mediump float;varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.0);}`,
  );
  const program = gl.createProgram()!;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error("Shader link failed");
  gl.useProgram(program);
  const buffer = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const position = gl.getAttribLocation(program, "position"),
    color = gl.getAttribLocation(program, "color");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(color);
  gl.vertexAttribPointer(color, 3, gl.FLOAT, false, 24, 12);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.clearColor(0, 0, 0, 0);
  const triangles: { point: number[]; color: number[] }[] = [];
  for (const face of model.faces) {
    const rgb = [1, 3, 5].map(
      (i) => parseInt(face.color.slice(i, i + 2), 16) / 255,
    );
    const a = face.points[0],
      b = face.points[1],
      c = face.points[2];
    const u = b.map((n, i) => n - a[i]),
      v = c.map((n, i) => n - a[i]);
    const normal = face.normal || [
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0],
    ];
    const length = Math.hypot(...normal) || 1;
    const illumination =
      0.77 +
      0.23 *
        Math.max(
          0,
          (normal[0] * -0.4 + normal[1] * 0.8 + normal[2] * 0.45) / length,
        );
    const tint = rgb.map((n) => n * illumination);
    for (let i = 1; i < face.points.length - 1; i++)
      for (const point of [a, face.points[i], face.points[i + 1]])
        triangles.push({ point, color: tint });
  }
  const data = new Float32Array(triangles.length * 6);
  return {
    draw(view: ModelView) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(devicePixelRatio, 2),
        pw = Math.round(w * dpr),
        ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const cy = Math.cos(view.yaw),
        sy = Math.sin(view.yaw),
        ct = Math.cos(view.tilt),
        st = Math.sin(view.tilt);
      const scale =
        Math.min(
          w / (Math.hypot(model.size.w, model.size.d) * 1.24),
          h / (model.size.h + model.size.d * 0.6 + 1),
        ) * view.zoom;
      triangles.forEach(({ point: p, color: c }, i) => {
        const x = p[0] * cy + p[2] * sy,
          z = -p[0] * sy + p[2] * cy,
          y = p[1] - model.size.h * 0.45;
        data[i * 6] = (x * scale * 2) / w;
        data[i * 6 + 1] = ((y * ct - z * st) * scale * 2) / h;
        data[i * 6 + 2] = -(z * ct + y * st) / 40;
        data.set(c, i * 6 + 3);
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, triangles.length);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}
