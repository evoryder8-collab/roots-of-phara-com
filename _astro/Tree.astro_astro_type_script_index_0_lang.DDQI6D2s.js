function e(e,t,n){let r=e.getContext(`webgl2`,{premultipliedAlpha:!0});if(!r)throw Error(`WebGL2 is not available`);let i=r.createProgram();for(let[e,t]of[[r.VERTEX_SHADER,`#version 300 es
in vec2 corner; out vec2 uv;
void main() { uv = vec2(corner.x, 1. - corner.y); gl_Position = vec4(corner * 2. - 1., 0., 1.); }`],[r.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform sampler2D art, growth;
uniform vec2 gold;
uniform float ring, light;
in vec2 uv; out vec4 color;
const float SOFT = .05;
float bell(float x) { return exp(-x * x); }
void main() {
  vec4 wood = texture(art, uv);
  float place = texture(growth, uv).r * 2. - 1.;
  vec2 fromCentre = uv - .5;
  float radius = length(fromCentre);

  float filled = smoothstep(gold.x - SOFT, gold.x, place) * (1. - smoothstep(gold.y, gold.y + SOFT, place));
  float tip = max(bell((place - gold.x) / .07) * step(-.999, gold.x), bell((place - gold.y) / .07) * step(gold.y, .999));
  float pass = bell((place - light) / .2);

  if (radius > .396) {
    float height = abs(atan(fromCentre.x, fromCentre.y)) / 3.14159265;
    float front = ring * (1. + SOFT);
    filled = 1. - smoothstep(front - SOFT, front, height);
    tip = bell((height - front) / .05) * step(ring, .999) * step(.001, ring);
    pass = 0.;
  }

  float shine = max(tip * .8, pass);
  vec4 shadow = vec4(.004, .16, .13, 1.) * wood.a * .85;
  color = mix(shadow, wood, filled);
  color.rgb += wood.a * filled * shine * vec3(.5, .42, .24);

  float halo = 0.;
  for (float lod = 3.; lod < 6.; lod++) halo += textureLod(art, uv, lod).a / 3.;
  halo *= max(pass, tip * filled) * (1. - wood.a) * smoothstep(.5, .4, max(abs(fromCentre.x), abs(fromCentre.y)));
  color += vec4(vec3(1., .74, .3) * halo * .55, halo * .1);
}`]]){let n=r.createShader(e);r.shaderSource(n,t),r.compileShader(n),r.attachShader(i,n)}if(r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(`The tree shader did not link`);r.useProgram(i),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);for(let[e,a,o]of[[0,`art`,t],[1,`growth`,n]])r.activeTexture(r.TEXTURE0+e),r.bindTexture(r.TEXTURE_2D,r.createTexture()),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,o),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.uniform1i(r.getUniformLocation(i,a),e);let a=e=>r.getUniformLocation(i,e),o=a(`gold`),s=a(`ring`),c=a(`light`);return t=>{let n=Math.round(e.clientWidth*Math.min(devicePixelRatio,2));e.width!==n&&(e.width=e.height=n),r.viewport(0,0,n,n),r.uniform2f(o,...t.gold),r.uniform1f(s,t.ring),r.uniform1f(c,t.light),r.drawArrays(r.TRIANGLE_STRIP,0,4)}}var t=(e,t,n)=>Math.min(1,Math.max(0,(n-e)/(t-e))),n=e=>1-(1-e)**3,r=9,i=4.5;function a(e,a){let o=performance.now(),s=-1/0,c=0,l=0,u=!0,d=e=>{let l=(e-o)/1e3,f=(e-s)/1e3;a({gold:[-n(t(.1,1.9,l)),n(t(.1,3,l))],ring:n(t(1.1,3.2,l)),light:f<i?-1.6+f/i*3.2:r});let p=l<3.3||f<i;c=p&&u?requestAnimationFrame(d):0,p||m(5)},f=()=>{c||=requestAnimationFrame(d)},p=()=>{performance.now()-s<i*1e3||(s=performance.now(),f())},m=e=>{clearTimeout(l),l=window.setTimeout(()=>{u&&!document.hidden?p():m(e)},e*1e3)};new IntersectionObserver(([e])=>{(u=e.isIntersecting)&&f()}).observe(e),addEventListener(`resize`,f),e.addEventListener(`pointerdown`,p),f()}var o=document.querySelector(`[data-tree]`);o&&document.documentElement.classList.contains(`alive`)&&async function(t){let n=t.querySelector(`img`),r=new Image;r.src=`/_astro/growth.DCAWerxA.webp`,await Promise.all([n.decode(),r.decode()]);let i=document.createElement(`canvas`);i.setAttribute(`aria-hidden`,`true`),t.append(i);let o=e(i,n,r);i.addEventListener(`webglcontextlost`,()=>i.remove()),a(t,o)}(o).catch(()=>{o.querySelector(`canvas`)?.remove(),document.documentElement.classList.remove(`alive`)});