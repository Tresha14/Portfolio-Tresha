// Each strand follows a 3D curve, offset along its moving normal and binormal.
(() => {
  const canvas = document.querySelector('#sculpture');
  const ctx = canvas.getContext('2d');
  const play = document.querySelector('#play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { sin, cos, PI, hypot } = Math;
  const tau = 2 * PI;
  const forms = [
    {
      name: 'Trefoil',
      radius: 0.82,
      twist: 2,
      point: (t) => [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.1 * sin(3 * t)],
    },
    {
      name: 'Orbit',
      radius: 1.02,
      twist: 3,
      point: (t) => [2.52 * cos(t), 2.05 * sin(t), 1.45 * sin(3 * t)],
    },
    {
      name: 'Infinity',
      radius: 0.89,
      twist: 4,
      point: (t) => [2.64 * cos(t), 1.58 * sin(2 * t), 1.2 * sin(t)],
    },
  ];
  let index = 0,
    running = !reduced.matches,
    visible = true;
  let phase = 0,
    pitch = 0,
    yaw = 0,
    drag;
  const bands = 56,
    steps = 9,
    strands = 68;
  const paths = [];
  const markers = [];
  const unit = ([x, y, z]) => {
    const r = hypot(x, y, z);
    return [x / r, y / r, z / r];
  };
  const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
  function build() {
    const { name, point, radius, twist } = forms[index];
    document.querySelector('#figure').textContent = 'Fig. 0' + (index + 1) + ' / ' + name;
    paths.length = markers.length = 0;
    const frame = Array.from({ length: bands * steps + 1 }, (_, i) => {
      const t = (tau * i) / (bands * steps);
      const p = point(t),
        next = point(t + 0.001),
        prev = point(t - 0.001);
      const dir = unit(next.map((n, k) => n - prev[k]));
      const n = unit(cross(dir, [0, 0, 1]));
      return { p, t, n, b: cross(dir, n) };
    });
    for (let j = 0; j < strands; j++) {
      const a = (tau * j) / strands;
      const curve = frame.map(({ p, t, n, b }) => {
        const angle = a + t * twist;
        const r = radius * (1 + 0.14 * cos(3 * a + 2 * t) + 0.055 * sin(6 * a));
        return p.map((v, k) => v + r * (n[k] * cos(angle) + b[k] * sin(angle)));
      });
      for (let i = 0; i < bands; i++) {
        paths.push({
          coords: curve.slice(i * steps, i * steps + steps + 1),
          j,
          z: 0,
          xy: new Float32Array((steps + 1) * 2),
        });
      }
      if (j % 4 === 0) markers.push(curve);
    }
  }
  const colors = ['#548665', '#6ba35c', '#9ae76e', '#bdff6d', '#deff9b'];
  let angleX, angleY, angleZ, spinX, spinY, spinZ;
  let x, y, depth;
  function project([px, py, pz]) {
    const u = px * angleY + pz * spinY,
      v = pz * angleY - px * spinY;
    const w = py * angleX - v * spinX;
    depth = py * spinX + v * angleX;
    const scale = 1 / (1 - 0.038 * depth);
    x = (u * angleZ - w * spinZ) * scale;
    y = (u * spinZ + w * angleZ) * scale;
  }
  function draw() {
    const w = canvas.width,
      h = canvas.height;
    ctx.resetTransform();
    ctx.clearRect(0, 0, w, h);
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    const ax = pitch + 0.2 * sin(phase * 0.62) - 0.23,
      ay = yaw + 0.31 * cos(phase * 0.59);
    const az = [-0.48, 0.22, -0.29][index] + 0.18 * sin(phase * 0.43);
    angleX = cos(ax);
    spinX = sin(ax);
    angleY = cos(ay);
    spinY = sin(ay);
    angleZ = cos(az);
    spinZ = sin(az);
    for (const line of paths) {
      const { coords, xy } = line;
      for (let k = 0; k <= steps; k++) {
        project(coords[k]);
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
        xy[k * 2] = x;
        xy[k * 2 + 1] = y;
        if (k === 4) line.z = depth;
      }
    }
    // Fit the projected bounds as the viewer changes the angle.
    const scale = Math.min((0.9 * w) / (maxX - minX), (0.91 * h) / (maxY - minY), h / 6.45);
    ctx.translate(w * 0.52, h * 0.5);
    ctx.scale(scale, scale);
    ctx.translate(-(minX + maxX) / 2, -(minY + maxY) / 2);
    paths.sort((a, b) => a.z - b.z);
    ctx.lineCap = 'round';
    for (const { xy, z, j } of paths) {
      const level = Math.min(1, Math.max(0, (z + 2.1) / 4.1));
      const highlight = 0.5 + 0.5 * sin(j * 0.37 + phase * 1.5);
      ctx.strokeStyle = colors[Math.min(4, Math.floor(level * 4.6))];
      ctx.globalAlpha = 0.27 + level * 0.46 + highlight * 0.23;
      ctx.lineWidth = (0.008 + 0.009 * level) * (j % 9 === 0 ? 1.65 : 1);
      ctx.beginPath();
      ctx.moveTo(xy[0], xy[1]);
      for (let k = 1; k <= steps; k++) ctx.lineTo(xy[k * 2], xy[k * 2 + 1]);
      ctx.stroke();
    }
    ctx.fillStyle = '#edffbf';
    markers.forEach((curve, i) => {
      const pos = Math.floor(((phase * 0.089 + i * 0.618) % 1) * (curve.length - 1));
      project(curve[pos]);
      ctx.globalAlpha = Math.max(0.22, 0.76 + depth / 6);
      ctx.beginPath();
      ctx.arc(x, y, 0.026, 0, tau);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  let request = 0,
    last = 0;
  function loop(time) {
    if (time - last >= 40) {
      phase += Math.min(85, time - last) * 0.00067;
      last = time;
      draw();
    }
    request = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(request);
    if (running && visible && !document.hidden && !drag) request = requestAnimationFrame(loop);
    play.setAttribute('aria-label', running ? 'Pause animation' : 'Play animation');
    play.querySelector('use').setAttribute('href', running ? '#pause' : '#start');
  }
  function change(delta) {
    index = (index + delta + forms.length) % forms.length;
    yaw = pitch = phase = 0;
    build();
    draw();
  }
  document.querySelector('#prev').onclick = () => change(-1);
  document.querySelector('#next').onclick = () => change(1);
  play.onclick = () => {
    running = !running;
    sync();
  };
  reduced.onchange = () => {
    running = !reduced.matches;
    sync();
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, yaw, pitch];
    sync();
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    yaw = drag[2] + (e.clientX - drag[0]) * 0.009;
    pitch = drag[3] - (e.clientY - drag[1]) * 0.009;
    draw();
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    sync();
  };
  canvas.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'ArrowLeft') yaw -= 0.15;
    if (e.key === 'ArrowRight') yaw += 0.15;
    if (e.key === 'ArrowUp') pitch += 0.15;
    if (e.key === 'ArrowDown') pitch -= 0.15;
    draw();
  };
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  build();
  new ResizeObserver(() => {
    const dpr = Math.min(2, Math.max(1.5, devicePixelRatio));
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    draw();
  }).observe(canvas);
  sync();
})();
