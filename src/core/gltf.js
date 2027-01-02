/**
 * GLTFLoader factory: every loader in the app gets the Meshopt decoder so
 * EXT_meshopt_compression assets (all of public/models) decode transparently.
 */
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export function makeGltfLoader() {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader;
}
