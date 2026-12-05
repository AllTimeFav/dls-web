import * as THREE from "three";

export interface BrandThreePalette {
  primary: THREE.Color;
  bright: THREE.Color;
  deep: THREE.Color;
  sand: THREE.Color;
  white: THREE.Color;
}

export function getBrandThreePalette(): BrandThreePalette {
  const styles = getComputedStyle(document.documentElement);
  const read = (token: string, fallback: string) =>
    styles.getPropertyValue(token).trim() || fallback;

  return {
    primary: new THREE.Color(read("--brand-primary", "#8a3751")),
    bright: new THREE.Color(read("--brand-primary-bright", "#a84565")),
    deep: new THREE.Color(read("--brand-deep", "#2c131e")),
    sand: new THREE.Color(read("--brand-sand", "#d3b0a5")),
    white: new THREE.Color("#ffffff"),
  };
}

export function configureRenderer(renderer: THREE.WebGLRenderer, width: number, height: number) {
  THREE.ColorManagement.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
}

export function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = (mesh as { material?: THREE.Material | THREE.Material[] }).material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat) {
      mat.dispose();
    }
  });
}
