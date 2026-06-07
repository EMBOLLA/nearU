import * as THREE from 'three';

export interface CameraStep {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

// Key frames along the scroll path (0 to 1)
export const cameraPoints: THREE.Vector3[] = [
  new THREE.Vector3(0, 14, 25),      // Step 0: Hero Section - High panoramic view
  new THREE.Vector3(8, 10, 15),      // Step 1: Bailleur Widget - Angular view of the district
  new THREE.Vector3(-3, 3, 7),       // Step 2: Tinder Mockup - Close street-level focus, illuminating a specific building
  new THREE.Vector3(0, 28, 4),       // Step 3: Footer - Sky-high aerial satellite zoom out
];

export const lookAtPoints: THREE.Vector3[] = [
  new THREE.Vector3(0, 2, 0),        // Focus center of city
  new THREE.Vector3(5, 1, 0),        // Focus on a district section
  new THREE.Vector3(-1.8, 2.5, 0),   // Focus onto the highlighted building
  new THREE.Vector3(0, 0, 0),        // Look straight down at the entire city layout
];

// Instantiatable Curves for continuous camera positioning and gaze targets
export const cameraCurve = new THREE.CatmullRomCurve3(cameraPoints);
export const lookAtCurve = new THREE.CatmullRomCurve3(lookAtPoints);
