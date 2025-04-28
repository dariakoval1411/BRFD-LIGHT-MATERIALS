import { scene } from './scene';
import { camera } from './camera';
import { renderer } from './renderer';
import { controls } from './controls';
import { createSpheres } from './spheres';
import { createPlane } from './plane';
import { setupLightControls } from './light';
import { setupEnvironment } from './environment';

function animate(): void {
  requestAnimationFrame(animate);

  controls.update();

  renderer.render(scene, camera);
}

animate();
// setupEnvironment().then(() => {
//     createSpheres();
//   });
createSpheres();
setupLightControls();
createPlane();