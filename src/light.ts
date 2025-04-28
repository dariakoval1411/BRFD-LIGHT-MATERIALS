import * as THREE from 'three';
import { scene } from './scene';

export const light: THREE.PointLight = new THREE.PointLight(0xffffff, 2, 100); 
light.position.set(10, 10, 10);
light.castShadow = true;


light.shadow.mapSize.width = 1024;
light.shadow.mapSize.height = 1024;
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 500;

scene.add(light);

const lightHelperGeometry = new THREE.SphereGeometry(0.3, 16, 16);
const lightHelperMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const lightHelper = new THREE.Mesh(lightHelperGeometry, lightHelperMaterial);
scene.add(lightHelper);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); 
scene.add(ambientLight);

export function setupLightControls(): void {

    const intensitySlider = document.getElementById('intensity') as HTMLInputElement;
    intensitySlider.addEventListener('input', () => {
      light.intensity = parseFloat(intensitySlider.value);
    });
  
    const posXSlider = document.getElementById('posX') as HTMLInputElement;
    posXSlider.addEventListener('input', () => {
      light.position.x = parseFloat(posXSlider.value);
      lightHelper.position.copy(light.position);
    });
  
    const posYSlider = document.getElementById('posY') as HTMLInputElement;
    posYSlider.addEventListener('input', () => {
      light.position.y = parseFloat(posYSlider.value);
      lightHelper.position.copy(light.position);
    });
  
    const posZSlider = document.getElementById('posZ') as HTMLInputElement;
    posZSlider.addEventListener('input', () => {
      light.position.z = parseFloat(posZSlider.value);
      lightHelper.position.copy(light.position);
    });
}

lightHelper.position.copy(light.position);