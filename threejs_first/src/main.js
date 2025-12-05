import * as THREE from "three";

//initialize the scene
const scene = new THREE.Scene();

//add objects to the scene
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshBasicMaterial({color: "red"});

const cubeMesh = new THREE.Mesh(
  cubeGeometry, 
  cubeMaterial
);

scene.add(cubeMesh);
console.log(scene);

//initialize the camera
const camera = new THREE.PerspectiveCamera(75, window.innerHeight/window.innerHeight, 0.1, 30);

//position the camera
camera.position.z = 5;
scene.add(camera);

//initialize the renderer
const canvas = document.querySelector('canvas.threejs');
const renderer = new THREE.WebGLRenderer({canvas: canvas});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.render(scene, camera);