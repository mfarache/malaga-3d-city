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
    pos: new THREE.Vector3(1180, 230, 430),
    target: new THREE.Vector3(862, 140, 182),
    duration: 2.5
  },
  alcazaba: {
    name: 'La Alcazaba y el Teatro Romano',
    description: 'La fortaleza morisca y las ruinas romanas al pie de la colina',
    pos: new THREE.Vector3(230, 100, 130),
    target: new THREE.Vector3(488, 60, -76),
    duration: 2.5
  },
  malagueta: {
    name: 'Playa de la Malagueta y Paseo Marítimo',
    description: 'El paseo costero, las palmeras y el bullicio de la costa',
    pos: new THREE.Vector3(1380, 60, -400),
    target: new THREE.Vector3(1150, 8, -640),
    duration: 2.5
  },
  cathedral: {
    name: 'Catedral de Málaga (La Manquita)',
    description: 'La catedral gótica renacentista y sus torres gemelas',
    pos: new THREE.Vector3(300, 78, -72),
    target: new THREE.Vector3(160, 40, -181),
    duration: 2.5
  },
  port: {
    name: 'Puerto de Málaga & Muelle Uno',
    description: 'La dársena, el puerto deportivo y el muelle cultural',
    pos: new THREE.Vector3(260, 95, -520),
    target: new THREE.Vector3(700, 8, -1000),
    duration: 2.5
  }
};

/**
 * Show-reel shots: hard cuts between eased camera moves over the landmarks.
 * Each shot interpolates camera position and look-at target.
 */
export function createShowReel() {
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  return [
    { // 1. Aerial establishing shot over the bay
      fromPos: v(950, 950, 1950), fromTarget: v(0, 40, -300),
      toPos: v(480, 640, 1300), toTarget: v(0, 30, -250),
      duration: 8
    },
    { // 2. Gibralfaro castle orbit
      fromPos: v(1250, 270, 560), fromTarget: v(862, 150, 182),
      toPos: v(560, 175, 320), toTarget: v(862, 140, 182),
      duration: 7
    },
    { // 3. Alcazaba walls
      fromPos: v(120, 115, 170), fromTarget: v(488, 68, -76),
      toPos: v(790, 95, 70), toTarget: v(488, 68, -76),
      duration: 7
    },
    { // 4. Cathedral tilt-up
      fromPos: v(265, 40, -55), fromTarget: v(160, 38, -181),
      toPos: v(120, 100, -35), toTarget: v(160, 62, -181),
      duration: 7
    },
    { // 5. Malagueta beach skim
      fromPos: v(1380, 48, -400), fromTarget: v(1120, 8, -650),
      toPos: v(720, 42, -730), toTarget: v(1080, 8, -600),
      duration: 7
    },
    { // 6. Port, cranes and the cruise ship
      fromPos: v(680, 75, -820), fromTarget: v(1250, 12, -1300),
      toPos: v(280, 62, -1220), toTarget: v(1150, 16, -1400),
      duration: 7
    },
    { // 7. Sunset wide over the city
      fromPos: v(420, 230, 720), fromTarget: v(0, 40, -400),
      toPos: v(-220, 310, 1120), toTarget: v(0, 40, -300),
      duration: 8
    }
  ];
}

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
