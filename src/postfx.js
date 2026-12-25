import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const FS_VERT = /* glsl */`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

// ============================================================ Depth of field (full-res gather, reads scene depth texture)
const DOF_FRAG = /* glsl */`
  #include <common>
  #include <packing>
  varying vec2 vUv;
  uniform sampler2D tColor, tDepth;
  uniform vec2 uRes;
  uniform float uFocus, uAperture, uMaxBlur, uNear, uFar, uEnabled;

  float viewDist(float depth) { return -perspectiveDepthToViewZ(depth, uNear, uFar); }
  float blurPx(float d) {
    float coc = abs(1.0 - uFocus / max(d, 0.0005));
    return clamp(coc * uAperture * (uRes.y / 1000.0), 0.0, uMaxBlur * (uRes.y / 1000.0));
  }
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

  void main() {
    vec3 center = texture2D(tColor, vUv).rgb;
    if (uEnabled < 0.5) { gl_FragColor = vec4(center, 1.0); return; }
    float cd = viewDist(texture2D(tDepth, vUv).x);
    float R = blurPx(cd);
    if (R < 0.55) { gl_FragColor = vec4(center, 1.0); return; }
    float noise = ign(gl_FragCoord.xy + vec2(uFocus * 37.0, 3.7));
    const int N = 18;
    vec3 acc = center * 1.25;
    float wsum = 1.25;
    for (int i = 0; i < N; i++) {
      float fi = float(i) + 0.5;
      float rr = sqrt(fi / float(N));
      float th = fi * 2.39996323 + noise * 6.2831853;
      vec2 ofs = vec2(cos(th), sin(th)) * rr * R;
      vec2 uv = vUv + ofs / uRes;
      vec3 c = texture2D(tColor, uv).rgb;
      float d = viewDist(texture2D(tDepth, uv).x);
      float td = blurPx(d);
      float dist = rr * R;
      float w = 1.0;
      if (d > cd + max(0.004, cd * 0.025)) {
        // farther tap: only if its own blur radius reaches this pixel
        w = smoothstep(0.28, 0.95, td / max(dist, 0.75));
      } else if (d < cd - max(0.002, cd * 0.02)) {
        // closer tap (foreground bleed): contribute strongly when far out of focus
        w = 1.15;
      }
      // keep sharp foreground from smearing too far over blurred background
      if (d < cd - 0.04 && td < 1.2) w = smoothstep(0.40, 0.92, R / max(dist / max(td, 0.4), 1.0)) * 0.35 + 0.25;
      w *= 1.0 + smoothstep(0.85, 2.6, luma(c)) * 0.45;
      acc += c * w; wsum += w;
    }
    gl_FragColor = vec4(acc / wsum, 1.0);
  }
`;

export class DofPass extends Pass {
  constructor() {
    super();
    this.needsSwap = true;
    this.uniforms = {
      tColor: { value: null }, tDepth: { value: null }, uRes: { value: new THREE.Vector2(1, 1) },
      uFocus: { value: 1.0 }, uAperture: { value: 0.01 }, uMaxBlur: { value: 28 }, uNear: { value: 0.02 }, uFar: { value: 600 }, uEnabled: { value: 1 },
    };
    this.material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: FS_VERT, fragmentShader: DOF_FRAG, depthTest: false, depthWrite: false });
    this.fsQuad = new FullScreenQuad(this.material);
  }
  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tColor.value = readBuffer.texture;
    this.uniforms.tDepth.value = readBuffer.depthTexture;
    if (this.renderToScreen) { renderer.setRenderTarget(null); } else { renderer.setRenderTarget(writeBuffer); if (this.clear) renderer.clear(); }
    this.fsQuad.render(renderer);
  }
  dispose() { this.material.dispose(); this.fsQuad.dispose(); }
}

// ============================================================ Lens pass: compound eye, colour vision, grade, grain
export const LensShader = {
  uniforms: {
    tDiffuse: { value: null }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1000, 1000) }, uAspect: { value: 1.6 },
    uVision: { value: 1 }, uCells: { value: 90 }, uFacetShift: { value: 0.52 },
    uNat: { value: new THREE.Vector4(1.09, 1.055, 0.30, 0.0007) },      // sat, contrast, vignette, ca
    uBee: { value: new THREE.Vector4(1.14, 1.075, 0.48, 0.0020) },       // sat, contrast, vignette, ca
    uVignetteScale: { value: 1.0 }, uGrain: { value: 0.028 }, uExposureLDR: { value: 1.0 },
  },
  vertexShader: FS_VERT,
  fragmentShader: /* glsl */`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform vec2 uRes; uniform float uTime, uAspect, uVision, uCells, uFacetShift, uVignetteScale, uGrain, uExposureLDR;
    uniform vec4 uNat, uBee;
    varying vec2 vUv;

    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
    vec2 barrel(vec2 uv, float k) {
      // sample inward from the edge (barrel-looking wide lens, never samples outside the frame)
      vec2 c = uv - 0.5; c.x *= uAspect; float r2 = dot(c, c) / uAspect;
      c *= 1.0 - k * r2 - k * 0.38 * r2 * r2;
      c.x /= uAspect; return c + 0.5;
    }
    vec4 hexCoords(vec2 uv) {
      const vec2 r = vec2(1.0, 1.7320508);
      const vec2 h = r * 0.5;
      vec2 a = mod(uv, r) - h;
      vec2 b = mod(uv - h, r) - h;
      vec2 gv = dot(a, a) < dot(b, b) ? a : b;
      vec2 id = uv - gv;
      return vec4(gv, id);
    }
    vec3 sampleDirect(vec2 uv) {
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec3(0.0);
      return texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
    }
    vec3 sampleCA(vec2 uv, float ca, vec2 dir) {
      vec2 c = uv - 0.5;
      vec2 off = c * (0.25 + dot(c, c)) * ca + dir * ca * 0.5;
      return vec3(sampleDirect(uv + off).r, sampleDirect(uv).g, sampleDirect(uv - off).b);
    }
    vec3 beeGrade(vec3 c) {
      float l = luma(c);
      // approximate UV reflectance from the blue/violet end + bright pale surfaces
      float uvSig = clamp(0.10 * c.r + 0.05 * c.g + 0.55 * c.b + 0.28 * pow(l, 1.8), 0.0, 2.0);
      // trichromatic remap: UV -> violet-blue, blue -> blue, green -> green; warm ambers stay golden, pure reds fade
      float redExcess = smoothstep(0.44, 0.86, c.r - max(c.g, c.b));
      vec3 b = vec3(c.r * 0.72 + uvSig * 0.26, c.g * 0.98 + c.r * 0.05 + c.b * 0.06, c.b * 1.00 + uvSig * 0.24 + c.r * 0.06);
      b.r *= 1.0 - 0.58 * redExcess;
      b.g += 0.10 * redExcess * c.r;
      b = mix(vec3(luma(b)), b, 1.07);
      b = (b - 0.5) * 1.035 + 0.5;
      b += vec3(0.008, 0.0, 0.022) * (1.0 - smoothstep(0.0, 0.42, l));
      return b;
    }
    vec3 grade(vec3 c, vec4 g) {
      float l = luma(c);
      c = mix(vec3(l), c, g.x);
      c = (c - 0.5) * g.y + 0.5;
      return max(c, 0.0);
    }
    void main() {
      vec2 uv = vUv;
      vec2 c0 = uv - 0.5;

      // ----- natural lens path -----
      vec2 uvN = barrel(uv, 0.016);
      vec3 nat = sampleCA(uvN, uNat.w, c0);
      nat = grade(nat, uNat);
      // split tone: cool shadows, warm highs
      float lN = luma(nat);
      nat += (1.0 - smoothstep(0.0, 0.45, lN)) * vec3(-0.004, 0.0, 0.007);
      nat += smoothstep(0.55, 1.0, lN) * vec3(0.012, 0.005, -0.008);

      // ----- compound eye path (also computed for smooth cross-fade) -----
      vec3 comp = nat;
      if (uVision > 0.002) {
        vec2 duv = barrel(uv, 0.055);
        vec2 fuv = (duv - 0.5) * vec2(uAspect, 1.0) * uCells;
        vec4 hc = hexCoords(fuv);
        vec2 gv = hc.xy; vec2 id = hc.zw;
        float m = max(abs(gv.x), abs(gv.x) * 0.5 + abs(gv.y) * 0.8660254); // 0 centre .. 0.5 edge
        float edge = m * 2.0;
        // anisotropic lenslet bend: pull every facet toward its own centre, with a tiny prism dispersion
        vec2 gvAspect = gv / vec2(uAspect, 1.0) / uCells;
        vec2 base = duv - gvAspect * uFacetShift * (0.84 + 0.16 * edge);
        vec2 dispDir = normalize(gv + vec2(1e-5, 2e-5));
        vec2 disp = dispDir / vec2(uAspect, 1.0) / uCells * 0.085;
        vec3 facet;
        facet.r = sampleDirect(base + disp).r;
        facet.g = sampleDirect(base).g;
        facet.b = sampleDirect(base - disp).b;
        // micro jitter in facet sensitivity
        float rnd = hash(id + 3.1);
        facet *= 0.95 + 0.10 * rnd;
        // keep a good part of the crisp smooth image so the world stays sharp and legible
        vec3 smoothC = sampleCA(barrel(uv, 0.035), 0.0012, c0);
        facet = mix(smoothC, facet, 0.83);
        // ommatidia walls: soft hexagonal lattice with a faint ridge glint
        float rim = smoothstep(0.50, 0.28, m);
        facet *= mix(0.84, 1.0, rim) * vec3(0.98, 0.975, 1.0) + vec3(0.014, 0.010, 0.026) * smoothstep(0.34, 0.45, m);
        // facet border violet fringe
        float fr = smoothstep(0.46, 0.50, m);
        facet = mix(facet, facet * vec3(0.82, 0.76, 0.95) + vec3(0.006, 0.0, 0.020), fr * 0.45);
        // biological colour remapping: UV -> violet, blue, green
        comp = beeGrade(facet);
        comp = grade(comp, uBee) * 0.95;
        // compound split-tone
        float lB = luma(comp);
        comp += (1.0 - smoothstep(0.0, 0.48, lB)) * vec3(-0.008, 0.0, 0.020);
        comp += smoothstep(0.56, 1.0, lB) * vec3(0.018, 0.006, 0.012);
        // gentle edge halo (lenslet scattering)
        comp += vec3(0.035, 0.026, 0.06) * smoothstep(0.25, 0.0, edge) * smoothstep(0.55, 0.9, lB);
      }

      vec3 col = mix(nat, comp, smoothstep(0.0, 1.0, uVision));
      float sat = mix(uNat.x, uBee.x, uVision), con = mix(uNat.y, uBee.y, uVision);

      // ----- vignette: natural lens vs. oval compound-eye falloff -----
      vec2 vc = c0; vc.x *= mix(1.0, 0.86, uVision);
      float r2 = dot(vc, vc);
      float vigN = smoothstep(1.02, 0.26, r2 * 1.62);
      float vigB = smoothstep(1.00, 0.16, r2 * 1.68) * (0.92 + 0.08 * smoothstep(0.0, 0.4, abs(c0.y)));
      float vigAmt = mix(uNat.z, uBee.z, uVision) * uVignetteScale;
      float vig = mix(1.0, mix(vigN, vigB, uVision), vigAmt);
      col *= mix(1.0, vig, 0.86);
      // subtle cool edge tint in compound mode
      col = mix(col, col * vec3(0.80, 0.78, 1.0) + vec3(0.004, 0.0, 0.014), uVision * smoothstep(0.12, 0.62, r2) * 0.55);

      // ----- film grain & tiny exposure breathing -----
      col *= uExposureLDR;
      float n = hash(gl_FragCoord.xy + vec2(fract(uTime) * 413.7, fract(uTime * 0.37) * 177.3)) - 0.5;
      float gl = luma(col);
      col += n * uGrain * (1.05 - smoothstep(0.0, 1.0, gl) * 0.55);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export class LensPass extends Pass {
  constructor() {
    super();
    this.needsSwap = true;
    this.material = new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(LensShader.uniforms), vertexShader: LensShader.vertexShader, fragmentShader: LensShader.fragmentShader, depthTest: false, depthWrite: false });
    this.uniforms = this.material.uniforms;
    this.fsQuad = new FullScreenQuad(this.material);
  }
  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.tDiffuse.value = readBuffer.texture;
    if (this.renderToScreen) { renderer.setRenderTarget(null); } else { renderer.setRenderTarget(writeBuffer); if (this.clear) renderer.clear(); }
    this.fsQuad.render(renderer);
  }
  setSize(w, h) {
    this.uniforms.uRes.value.set(w, h);
    this.uniforms.uAspect.value = w / Math.max(1, h);
    // keep facet size constant in CSS pixels (about 12.5 px facets at 1000 px tall)
    this.uniforms.uCells.value = Math.max(60, Math.min(124, h / 10.5));
  }
  dispose() { this.material.dispose(); this.fsQuad.dispose(); }
}
