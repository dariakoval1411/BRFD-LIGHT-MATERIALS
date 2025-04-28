import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
import { scene } from './scene';

export async function setupEnvironment(): Promise<void> {
    const loader = new RGBELoader();
    const hdrTexture = await loader.loadAsync('https://threejs.org/examples/textures/equirectangular/quarry_01_1k.hdr');
    hdrTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = hdrTexture;
}