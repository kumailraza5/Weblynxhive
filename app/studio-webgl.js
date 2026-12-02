// WebGL2 studio laptop: modeled geometry, physically inspired metal lighting and real project textures.
// No external 3D runtime or CDN; mobile rendering has a static-image fallback.
const vertexSource = `#version 300 es
in vec3 aPos; in vec3 aNormal; in vec2 aUv;
uniform mat4 uModel, uCamera;
out vec3 vNormal, vWorld; out vec2 vUv;
void main(){vec4 p=uModel*vec4(aPos,1.);vWorld=p.xyz;vNormal=mat3(uModel)*aNormal;vUv=aUv;gl_Position=uCamera*p;}`;
const fragmentSource = `#version 300 es
precision highp float;
in vec3 vNormal,vWorld; in vec2 vUv;
uniform vec3 uColor,uEye;
uniform float uMetal,uGloss,uScreen,uBlend;
uniform sampler2D uImageA,uImageB;
out vec4 outputColor;
void main(){
 if(uScreen>.5){
   vec3 a=texture(uImageA,vUv).rgb,b=texture(uImageB,vUv).rgb;
   outputColor=vec4(pow(mix(a,b,uBlend),vec3(.96))*1.04,1.);return;
 }
 vec3 n=normalize(vNormal),v=normalize(uEye-vWorld);
 vec3 key=normalize(vec3(-.60,.95,1.1)),rim=normalize(vec3(.75,.3,-1.));
 float diffuse=max(dot(n,key),0.),fill=max(dot(n,rim),0.);
 float glint=pow(max(dot(reflect(-key,n),v),0.),mix(12.,105.,uGloss));
 float teal=pow(max(dot(reflect(-rim,n),v),0.),mix(6.,55.,uGloss));
 float fresnel=pow(1.-max(dot(n,v),0.),4.);
 vec3 lit=uColor*(.45+.60*diffuse+.17*fill);
 lit+=vec3(.9,1.,.98)*glint*(.12+.45*uMetal);
 lit+=vec3(.01,.8,.55)*teal*.3*uMetal;
 lit+=vec3(.23,.37,.32)*fresnel*.16*uMetal;
 outputColor=vec4(lit,1.);
}`;
const identity=()=>Float32Array.from([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function multiply(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o;}
function translate(x,y,z){const a=identity();a[12]=x;a[13]=y;a[14]=z;return a;}
function scale(x,y,z){const a=identity();a[0]=x;a[5]=y;a[10]=z;return a;}
function rotateX(t){const a=identity(),c=Math.cos(t),s=Math.sin(t);a[5]=c;a[6]=s;a[9]=-s;a[10]=c;return a;}
function rotateY(t){const a=identity(),c=Math.cos(t),s=Math.sin(t);a[0]=c;a[2]=-s;a[8]=s;a[10]=c;return a;}
function perspective(fovy,aspect,n,f){const o=new Float32Array(16),q=1/Math.tan(fovy/2);o[0]=q/aspect;o[5]=q;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o;}
function lookAt(eye,target){let z=eye.map((v,i)=>v-target[i]),l=Math.hypot(...z);z=z.map(v=>v/l);let x=[z[2],0,-z[0]];l=Math.hypot(...x);x=x.map(v=>v/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];const o=identity();o[0]=x[0];o[4]=x[1];o[8]=x[2];o[1]=y[0];o[5]=y[1];o[9]=y[2];o[2]=z[0];o[6]=z[1];o[10]=z[2];o[12]=-x.reduce((s,v,i)=>s+v*eye[i],0);o[13]=-y.reduce((s,v,i)=>s+v*eye[i],0);o[14]=-z.reduce((s,v,i)=>s+v*eye[i],0);return o;}
const faces=[
 [[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],
 [[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]],
 [[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],
 [[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],
 [[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],
 [[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]]
];
function box(w,h,d,x=0,y=0,z=0){const out=[],uv=[[0,0],[1,0],[1,1],[0,1]];for(const [n,v] of faces){for(const i of [0,1,2,0,2,3])out.push(v[i][0]*w/2+x,v[i][1]*h/2+y,v[i][2]*d/2+z,...n,...uv[i]);}return out;}
export function makeScene(canvas,initialImage,onReady=()=>{}){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,powerPreference:'low-power'});
 if(!gl)return null;
 function compile(type,source){const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'Shader compilation failed');return shader;}
 const program=gl.createProgram(),vs=compile(gl.VERTEX_SHADER,vertexSource),fs=compile(gl.FRAGMENT_SHADER,fragmentSource);
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Program link failed');
 gl.deleteShader(vs);gl.deleteShader(fs);gl.useProgram(program);
 const attrib=n=>gl.getAttribLocation(program,n),uniform=n=>gl.getUniformLocation(program,n);
 const u={model:uniform('uModel'),camera:uniform('uCamera'),color:uniform('uColor'),eye:uniform('uEye'),metal:uniform('uMetal'),gloss:uniform('uGloss'),screen:uniform('uScreen'),blend:uniform('uBlend')};
 function mesh(vertices){const vao=gl.createVertexArray(),buffer=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);for(let i=0;i<3;i++){const a=attrib(['aPos','aNormal','aUv'][i]);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,i===2?2:3,gl.FLOAT,false,32,[0,12,24][i]);}gl.bindVertexArray(null);return {vao,buffer,n:vertices.length/8};}
 // Dedicated 16:9 quad: its UVs span the full display, rather than a box with six textured faces.
 function screenQuad(w,h){const a=[[-w/2,-h/2,0,0,0,1,0,0],[w/2,-h/2,0,0,0,1,1,0],[w/2,h/2,0,0,0,1,1,1],[-w/2,h/2,0,0,0,1,0,1]];return [0,1,2,0,2,3].flatMap(i=>a[i]);}
 const unit=mesh(box(1,1,1)),screen=mesh(screenQuad(3.63,2.04));
 const keys=[];for(let row=0;row<4;row++)for(let col=0;col<13;col++)keys.push(...box(col===12?.17:.205,.018,.135,-1.43+col*.239,-.574,-.47+row*.188));
 const keyboard=mesh(keys);
 let disposed=false,textureReady=false;
 function makeTexture(){const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([13,32,25,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return texture;}
 let current=makeTexture(),incoming=makeTexture(),imageUrl=initialImage,blend=0,fadeStart=0,pending=0;
 // Safari can rasterize SVG files as a tiny tile when uploaded directly to WebGL.
 // First paint each vector scene into an explicit 960x540 bitmap canvas.
 function rasterize(image){
  const surface=document.createElement('canvas');surface.width=960;surface.height=540;
  const ctx=surface.getContext('2d',{alpha:false});
  if(!ctx)throw Error('2D texture rasterization unavailable');
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.fillStyle='#091812';ctx.fillRect(0,0,960,540);
  ctx.drawImage(image,0,0,image.naturalWidth||960,image.naturalHeight||540,0,0,960,540);
  return surface;
 }
 function upload(target,url,finish){
  const generation=++pending;const image=new Image();
  image.onload=()=>{
   if(disposed||generation!==pending)return;
   try{
    const bitmap=rasterize(image);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,target);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap);
    if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL texture upload failed');
    finish();
   }catch(error){console.warn('Studio 3D texture not available:',error);}
  };
  image.onerror=()=>console.warn('Studio service image could not load:',url);
  image.decoding='async';
  image.src=url;
 }
 upload(current,initialImage,()=>{textureReady=true;});
 function setImage(url){if(url===imageUrl)return;imageUrl=url;upload(incoming,url,()=>{fadeStart=performance.now();blend=0;});}
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
 gl.uniform3f(u.eye,0,1.35,5.35);gl.uniform1i(uniform('uImageA'),0);gl.uniform1i(uniform('uImageB'),1);
 let angleX=0,angleY=0,paused=false,raf=0,seen=false,lastFrame=0;
 function shape(mesh,matrix,color,metal=.6,gloss=.8,textured=false){gl.uniformMatrix4fv(u.model,false,matrix);gl.uniform3fv(u.color,color);gl.uniform1f(u.metal,metal);gl.uniform1f(u.gloss,gloss);gl.uniform1f(u.screen,textured?1:0);gl.bindVertexArray(mesh.vao);gl.drawArrays(gl.TRIANGLES,0,mesh.n);}
 function resize(){const width=canvas.clientWidth||320,height=canvas.clientHeight||280,dpr=Math.min(window.devicePixelRatio||1,1.5),w=Math.round(width*dpr),h=Math.round(height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}gl.uniformMatrix4fv(u.camera,false,multiply(perspective(Math.PI/4.2,width/height,.1,100),lookAt([0,1.35,5.35],[0,.14,0])));}
 function frame(now){
  raf=requestAnimationFrame(frame);
  if(disposed||paused||now-lastFrame<33)return;
  lastFrame=now;resize();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(fadeStart){blend=Math.min(1,(now-fadeStart)/1100);if(blend===1){const t=current;current=incoming;incoming=t;fadeStart=0;blend=0;}}
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,current);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,incoming);gl.uniform1f(u.blend,blend);
  const t=now*.001;
  const root=multiply(translate(0,.025+Math.sin(t*.46)*.011,0),multiply(rotateY(-.14+angleY*.12+Math.sin(t*.27)*.035),rotateX(angleX*.055+Math.sin(t*.36)*.012)));
  const deck=multiply(root,translate(0,-.685,.25));
  shape(unit,multiply(deck,scale(4,.13,2.44)),[.31,.36,.34],.93,.88);
  shape(unit,multiply(root,multiply(translate(0,-.616,.25),scale(3.94,.007,2.4))),[.105,.13,.12],.75,.68);
  shape(keyboard,root,[.025,.034,.034],.30,.32);
  shape(unit,multiply(root,multiply(translate(0,-.566,.93),scale(1.28,.008,.62))),[.135,.16,.145],.62,.70);
  shape(unit,multiply(root,multiply(translate(0,-.564,.93),scale(1.25,.011,.60))),[.095,.116,.106],.2,.7);
  const lid=multiply(root,multiply(translate(0,-.625,-.89),multiply(rotateX(-.15),translate(0,1.22,0))));
  shape(unit,multiply(lid,scale(3.91,2.42,.095)),[.30,.34,.32],.96,.88);
  shape(unit,multiply(lid,multiply(translate(0,0,.052),scale(3.72,2.23,.006))),[.012,.02,.019],.4,.65);
  shape(screen,multiply(lid,translate(0,0,.067)),[1,1,1],0,0,true);
  shape(unit,multiply(lid,multiply(translate(0,-1.157,.06),scale(.3,.013,.004))),[.22,.255,.23],.7,.95);
  shape(unit,multiply(lid,multiply(translate(0,1.153,.06),scale(.035,.035,.008))),[.015,.02,.018],.6,.8);
  if(textureReady&&!seen){seen=true;onReady();}
 }
 raf=requestAnimationFrame(frame);
 return {setTilt(x,y){angleX=x;angleY=y;},setImage,setPaused(value){paused=value;},dispose(){disposed=true;cancelAnimationFrame(raf);for(const m of [unit,screen,keyboard]){gl.deleteBuffer(m.buffer);gl.deleteVertexArray(m.vao);}gl.deleteTexture(current);gl.deleteTexture(incoming);gl.deleteProgram(program);}};
}