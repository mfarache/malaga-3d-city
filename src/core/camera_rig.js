/**
 * Interactive Camera Controls, Cinematic Flythrough Tours, and POI Navigation
 * for the Málaga 3D Digital Twin.
 */

import * as THREE from 'three';
import { projectToLocal } from '../geo/projection.js';

/**
 * Smooth camera flight tween utility
 */
export class CameraFlyTo {
  constructor(camera, controls) {
    this.camera = camera;
    this.controls = controls;
    this.isFlying = false;
    this.startPos = new THREE.Vector3();
    this.endPos = new THREE.Vector3();
    this.startTarget = new THREE.Vector3();
    this.endTarget = new THREE.Vector3();
    this.duration = 2.2; // seconds
    this.elapsed = 0;
  }

  flyTo(targetPos, targetLookAt, duration = 2.2) {
    this.startPos.copy(this.camera.position);
    this.startTarget.copy(this.controls.target);
    this.endPos.copy(targetPos);
    this.endTarget.copy(targetLookAt);
    this.duration = duration;
    this.elapsed = 0;
    this.isFlying = true;
  }

  update(delta) {
    if (!this.isFlying) return false;

    this.elapsed += delta;
    let t = Math.min(this.elapsed / this.duration, 1.0);

    // Smoothstep easing (smooth acceleration and deceleration)
    const ease = t * t * (3 - 2 * t);

    this.camera.position.lerpVectors(this.startPos, this.endPos, ease);
    this.controls.target.lerpVectors(this.startTarget, this.endTarget, ease);
    this.controls.update();

    if (t >= 1.0) {
      this.isFlying = false;
      return true;
    }
    return false;
  }
}

/**
 * Predefined cinematic camera tours and viewpoints in Málaga
 */
export const MALAGA_TOURS = {
  overview: {
    name: 'Panorámica Aérea de Málaga',
    description: 'Vista panorámica de la bahía, la Malagueta y la Alcazaba',
    pos: new THREE.Vector3(600, 700, 1400),
    target: new THREE.Vector3(0, 30, -200),
    duration: 3.0
  },
  gibralfaro: {
    name: 'Castillo de Gibralfaro & Mirador',
    description: 'El castillo nazarí con vistas espectaculares a la catedral y el mar',
    pos: new THREE.Vector3(1350, 190, 350),
    target: new THREE.Vector3(1150, 110, 180),
    duration: 2.5
  },
  alcazaba: {
    name: 'La Alcazaba y el Teatro Romano',
    description: 'La fortaleza morisca y las ruinas romanas al pie de la colina',
    pos: new THREE.Vector3(-350, 90, 350),
    target: new THREE.Vector3(-580, 40, 40),
    duration: 2.5
  },
  malagueta: {
    name: 'Playa de la Malagueta y Paseo Marítimo',
    description: 'El paseo costero, las palmeras y el bullicio de la costa',
    pos: new THREE.Vector3(200, 60, -500),
    target: new THREE.Vector3(0, 10, -1100),
    duration: 2.5
  },
  cathedral: {
    name: 'Catedral de Málaga (La Manquita)',
    description: 'La catedral gótica renacentista y sus torres gemelas',
    pos: new THREE.Vector3(150, 60, -150),
    target: new THREE.Vector3(-550, 25, 50),
    duration: 2.5
  },
  port: {
    name: 'Puerto de Málaga & Muelle Uno',
    description: 'La dársena, el puerto deportivo y el muelle cultural',
    pos: new THREE.Vector3(300, 80, -700),
    target: new THREE.Vector3(-200, 5, -1300),
    duration: 2.5
  }
};

/**
 * Generate a cinematic flythrough spline through key Málaga landmarks
 */
export function createCinematicTourPath() {
  const waypoints = [
    // 1. High aerial view over the bay & Malagueta beach
    new THREE.Vector3(800, 600, 1000),
    // 2. Approach Gibralfaro Castle
    new THREE.Vector3(1400, 220, 400),
    // 3. Descend towards Alcazaba & Roman Theatre
    new THREE.Vector3(-200, 120, 450),
    // 4. Fly over Cathedral & Picasso Museum
    new THREE.Vector3(-100, 70, -100),
    // 5. Low pass over Muelle Uno & Port
    new THREE.Vector3(200, 45, -800),
    // 6. Pull out over La Malagueta Beach
    new THREE.Vector3(600, 180, -600)
  ];

  const curve = new THREE.CatmullRomCurve3(waypoints, true, 'centripetal', 0.5);
  return curve;
}
