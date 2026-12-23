// Trimmed three.js r160: only what index.html uses. Every material on the page is a ShaderMaterial,
// so the built-in material shaders, WebXR, shadow maps and environment maps are left out (see three-build.mjs).
// Rebuild in a temporary directory holding this file and three-build.mjs:
//   npm install --no-save three@0.160.0 esbuild@0.28.2 && node three-build.mjs
// then copy three-160.min.js and node_modules/three/LICENSE (as three-LICENSE.txt) into glass/.
export {AdditiveBlending,DoubleSide,HalfFloatType,NoBlending} from 'three/src/constants.js';
export {Box3} from 'three/src/math/Box3.js';
export {Vector2} from 'three/src/math/Vector2.js';
export {Vector3} from 'three/src/math/Vector3.js';
export {Vector4} from 'three/src/math/Vector4.js';
export {BufferAttribute} from 'three/src/core/BufferAttribute.js';
export {BufferGeometry} from 'three/src/core/BufferGeometry.js';
export {Clock} from 'three/src/core/Clock.js';
export {CatmullRomCurve3} from 'three/src/extras/curves/CatmullRomCurve3.js';
export {TubeGeometry} from 'three/src/geometries/TubeGeometry.js';
export {ShaderMaterial} from 'three/src/materials/ShaderMaterial.js';
export {PerspectiveCamera} from 'three/src/cameras/PerspectiveCamera.js';
export {Group} from 'three/src/objects/Group.js';
export {Mesh} from 'three/src/objects/Mesh.js';
export {Points} from 'three/src/objects/Points.js';
export {Scene} from 'three/src/scenes/Scene.js';
export {WebGLRenderTarget} from 'three/src/renderers/WebGLRenderTarget.js';
export {WebGLRenderer} from 'three/src/renderers/WebGLRenderer.js';
export {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
