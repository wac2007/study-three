import { zip } from 'three/examples/jsm/libs/fflate.module.js';
import './style.css';
import {
  WebGLRenderer,
  PerspectiveCamera,
  Mesh,
  Scene,
  BoxGeometry,
  MeshPhongMaterial,
  DirectionalLight,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function setupCamera() {
  const fov = 75;
  const aspect = 2;
  const near = 0.1;
  const far = 5;
  return new PerspectiveCamera(fov, aspect, near, far);
}

function giveLight() {
  const color = 0xffffff;
  const intensity = 3;
  return new DirectionalLight(color, intensity);
}

function main() {
  const canvas = document.querySelector('#c');
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
  });

  const camera = setupCamera();
  camera.position.z = 2;

  const scene = new Scene();

  const light = giveLight();
  light.position.set(-1, 2, 4);
  scene.add(light);

  function makeInstance(geometry, color, x) {
    const material = new MeshPhongMaterial({ color });

    const cube = new Mesh(geometry, material);
    scene.add(cube);

    cube.position.x = x;

    return cube;
  }

  const geometry = new BoxGeometry(1, 1, 1);

  const cubes = [
    makeInstance(geometry, 0x44aa88, 0),
    makeInstance(geometry, 0x8844aa, -2),
    makeInstance(geometry, 0xaa8844, 2),
  ];

  function render(time) {
    time *= 0.001;
    cubes.forEach((cube, idx) => {
      const speed = 1 + idx * 0.1;
      const rot = time * speed;
      cube.rotation.x = rot;
      cube.rotation.y = rot;
    });
    renderer.render(scene, camera);

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

main();
