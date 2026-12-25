import * as THREE from 'three';
import { SUN_DIR } from './layout.js';

export const globalUniforms = {
  uTime: { value: 0 },
  uWind: { value: 1.0 },
  uSunDir: { value: new THREE.Vector3(...SUN_DIR) },
  uSunColor: { value: new THREE.Color(1.0, 0.84, 0.62) },
};

function buildWind(kind, windAmp, windSpan, windFreq) {
  const ph = `float wPh = wOrigin.x * 1.31 + wOrigin.z * 1.87 + wOrigin.y * 0.9;
    float wSway = sin(uTime * ${windFreq.toFixed(2)} + wPh) + 0.42 * sin(uTime * ${(windFreq * 2.13).toFixed(2)} + wPh * 1.63 + 1.3);
    float wGust = 0.62 + 0.38 * sin(uTime * 0.31 + wOrigin.x * 0.21 + wOrigin.z * 0.17);
    float wAmp = ${windAmp.toFixed(4)};
    float wSpan = ${windSpan.toFixed(4)};`;
  if (kind === 'inst') return `
    ${ph}
    float wAmt = pow(clamp(transformed.y / wSpan, 0.0, 1.0), 1.65);
    transformed.z += wSway * wGust * wAmt * wAmp;
    transformed.x += cos(uTime * ${(windFreq * 0.83).toFixed(2)} + wPh * 0.7) * wGust * wAmt * wAmp * 0.42;
  `;
  if (kind === 'petal') return `
    ${ph}
    float wAmt = pow(clamp(transformed.z / wSpan, 0.0, 1.5), 1.8);
    transformed.y += (0.6 * wSway + 0.3) * wGust * wAmt * wAmp;
    transformed.x += cos(uTime * ${(windFreq * 0.91).toFixed(2)} + wPh) * wGust * wAmt * wAmp * 0.55;
  `;
  if (kind === 'leaf') return `
    ${ph}
    float wAmt = pow(clamp(max(transformed.z, 0.0) / wSpan, 0.0, 1.3), 1.7);
    transformed.y += (0.55 * wSway + 0.2 * sin(uTime * ${(windFreq * 2.7).toFixed(2)} + wPh * 1.9)) * wGust * wAmt * wAmp;
    transformed.x += cos(uTime * ${(windFreq * 0.7).toFixed(2)} + wPh) * wGust * wAmt * wAmp * 0.5;
  `;
  if (kind === 'card') return `
    ${ph}
    float wAmt = clamp(length(position.xy) / max(wSpan, 0.001), 0.0, 1.5);
    transformed.z += wSway * wGust * (0.25 + wAmt) * wAmp;
    transformed.x += sin(uTime * ${(windFreq * 1.4).toFixed(2)} + wPh) * wGust * wAmt * wAmp * 0.4;
  `;
  return '';
}

/**
 * Patch a standard/physical material with wind sway, a world position varying and
 * optional sun-through-petal translucency. Works for instanced and regular meshes.
 */
export function patchFoliage(material, {
  wind = 'none', windAmp = 0.04, windSpan = 1.0, windFreq = 1.2,
  translucency = 0, transColor = new THREE.Color(0.85, 0.95, 0.3), key = '',
} = {}) {
  const windCode = buildWind(wind, windAmp, windSpan, windFreq);
  const customKey = `fol-${wind}-${windAmp}-${windSpan}-${windFreq}-${translucency > 0 ? 't' : 'n'}-${key}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = globalUniforms.uTime;
    shader.uniforms.uWind = globalUniforms.uWind;
    shader.uniforms.uSunDir = globalUniforms.uSunDir;
    shader.uniforms.uSunColor = globalUniforms.uSunColor;
    shader.uniforms.uTransStrength = { value: translucency };
    shader.uniforms.uTransColor = { value: transColor };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uTime;
        uniform float uWind;
        varying vec3 vWPosF;
      `)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 wOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 wOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        ${windCode}
        vec4 wPosF4 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wPosF4 = instanceMatrix * wPosF4;
        #endif
        vWPosF = (modelMatrix * wPosF4).xyz;
      `);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uTransStrength;
        uniform vec3 uTransColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWPosF;
      `);
    if (translucency > 0) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        {
          vec3 camToFrag = normalize(vWPosF - cameraPosition);
          float back = pow(clamp(dot(camToFrag, normalize(uSunDir)), 0.0, 1.0), 2.0);
          vec3 nrm = normalize(normal);
          float thin = 0.35 + 0.65 * abs(dot(nrm, normalize(vViewPosition)));
          outgoingLight += diffuseColor.rgb * uTransColor * uSunColor * (back * thin * uTransStrength);
        }
        #include <opaque_fragment>
      `);
    }
  };
  material.customProgramCacheKey = () => customKey;
  return material;
}

export function makeDewMaterial(opts = {}) {
  // A fast faux-water bead: zero transmission pass, pure clearcoat lens highlights over the petal.
  return new THREE.MeshPhysicalMaterial({
    color: 0xf2fbff, roughness: 0.025, metalness: 0.0, ior: 1.333,
    clearcoat: 1.0, clearcoatRoughness: 0.012, reflectivity: 1.0,
    transparent: true, opacity: 0.46, depthWrite: false,
    envMapIntensity: 2.6, specularIntensity: 1.25, specularColor: 0xffffff,
    ...opts,
  });
}

export function makeSmoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
