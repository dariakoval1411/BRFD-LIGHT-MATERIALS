import * as THREE from 'three';
import { scene } from './scene';


export function createSpheres(): void {
    const materials: THREE.Material[] = [
        new THREE.MeshPhysicalMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.2, clearcoat: 0.1 }), // // złoty materiał (metaliczny, błyszczący, lekko wygładzony)
        new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 1, roughness: 0.1 }), // srebrny materiał (bardzo metaliczny, mało chropowaty)
        new THREE.MeshPhongMaterial({ color: 0xff0000, shininess: 100, specular: new THREE.Color(1, 1, 1) }), // czerwony materiał Phong (stary model oświetlenia, błyszczący, specularne odbicia)
        new THREE.MeshStandardMaterial({ color: 0x88ccee, metalness: 0, roughness: 0, transparent: true, opacity: 0.5 }), // półprzezroczysty niebieski materiał (przezroczystość, brak metaliczności)
        new THREE.MeshStandardMaterial({ color: 0x888888 }), // szary materiał (standardowy, neutralny)
        new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 1, metalness: 0 }) // czarny, bardzo matowy materiał (brak połysku, brak metaliczności)
    ];

    const radius = 6;
    const count = materials.length;

    for (let i = 0; i < count; i++) {
        const geometry = new THREE.SphereGeometry(1.5, 32, 32);
        const material = materials[i];

        const sphere = new THREE.Mesh(geometry, material);

        const angle = (i / count) * Math.PI * 2;
        sphere.position.x = radius * Math.cos(angle);
        sphere.position.z = radius * Math.sin(angle);
        sphere.position.y = 2.5;

        sphere.castShadow = true;
        scene.add(sphere);
    }
}