import {build} from 'esbuild';
import {resolve} from 'node:path';
const src=resolve('node_modules/three/src');
const stubs={
  // the page never enters VR and has no lights, shadows or environment maps
  'webxr/WebXRManager.js':`import {EventDispatcher} from '${src}/core/EventDispatcher.js';
    export class WebXRManager extends EventDispatcher{constructor(){super();this.enabled=false;this.isPresenting=false;this.cameraAutoUpdate=true}setAnimationLoop(){}getEnvironmentBlendMode(){return 'opaque'}getSession(){return null}dispose(){}}`,
  'webgl/WebGLCubeUVMaps.js':'export function WebGLCubeUVMaps(){return{get:t=>t,dispose(){}}}',
  'webgl/WebGLShadowMap.js':'export function WebGLShadowMap(){this.enabled=false;this.render=()=>{}}'
};
const keep=/(colorspace_fragment|colorspace_pars_fragment)\.glsl\.js$/;
const r=await build({entryPoints:['three-entry.js'],bundle:true,format:'esm',minify:true,outfile:'three-160.min.js',metafile:true,legalComments:'none',
  banner:{js:'/* three.js r160, trimmed build. Copyright 2010-2023 Three.js Authors. SPDX-License-Identifier: MIT */'},
  plugins:[{name:'trim',setup(b){
    b.onResolve({filter:/^three$/},()=>({path:src+'/Three.js',sideEffects:false}));
    b.onLoad({filter:/three[\\/]src[\\/]renderers[\\/].*\.js$/},a=>{
      const p=a.path.replaceAll('\\','/');
      for(const k in stubs)if(p.endsWith(k))return{contents:stubs[k],resolveDir:src};
      if(p.endsWith('.glsl.js')&&!keep.test(p))return{contents:p.includes('/ShaderLib/')?"export const vertex='';export const fragment='';":"export default '';"};
    });
  }}]});
const o=Object.values(r.metafile.outputs)[0];console.log(o.bytes,Object.entries(o.inputs).sort((a,b)=>b[1].bytesInOutput-a[1].bytesInOutput).slice(0,12).map(([k,v])=>k.split('/').pop()+' '+v.bytesInOutput).join(', '));
