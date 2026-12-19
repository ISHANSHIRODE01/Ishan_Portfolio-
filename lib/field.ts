import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, NormalBlending,
  OrthographicCamera, Points, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer,
} from "three";

// All three surfaces use the same parameter grid. Blending the three weights
// moves each sample continuously, including when a transition is interrupted.
const vertexShader = `
uniform float time;
uniform float density;
uniform float wide;
uniform vec3 weights;
uniform vec2 pointer;
varying float tint;
varying float strength;
const float tau = 6.2831853;

vec3 wave(float u, float v) {
  float x = 2.0*u-1.0;
  float z = 2.0*v-1.0;
  float phase = 4.9*x - 2.8*z - time*.65;
  float y = .31*sin(phase) + .14*sin(6.0*x+3.7*z+time*.49)
          + .16*cos(3.6*z+time*.4) - .30*z + .09*x;
  return vec3(x*1.49, y, z*.76);
}

vec3 knot(float u, float v) {
  float a = u*tau;
  float b = v*tau;
  float r = .64 + .29*cos(a*3.0+time*.36);
  vec3 center = vec3(r*cos(a*2.0),r*sin(a*2.0),.4*sin(a*3.0+time*.36));
  vec3 tangent = normalize(vec3(-2.0*r*sin(2.*a),2.0*r*cos(2.*a),1.2*cos(3.*a+time*.36))
    - .87*sin(3.*a+time*.36)*vec3(cos(2.*a),sin(2.*a),0.));
  vec3 n = normalize(cross(tangent,vec3(0.,0.,1.)));
  return center + .155*(n*cos(b)+cross(tangent,n)*sin(b));
}

vec3 mobius(float u,float v) {
  float a = u*tau;
  float b = a*.5 + time*.38;
  float s = (v-.5)*.95;
  float r = .75+s*cos(b);
  return vec3(r*cos(a), .66*r*sin(a)+.72*s*sin(b), .72*r*sin(a)-.66*s*sin(b));
}

mat2 spin(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}

void main(){
  float u = position.x;
  float v = position.y;
  vec3 p = wave(u,v)*weights.x + knot(u,v)*weights.y*.84 + mobius(u,v)*weights.z*.87;
  p.xz *= spin(pointer.x*.28);
  p.yz *= spin(pointer.y*.28);
  p.xy *= spin(-.14*weights.x-.26*weights.z);
  p.x += .015;
  float depth = 1.0 + p.z*.14;
  vec2 screen = vec2(p.x / wide,p.y)*depth;
  float nearCursor = min(1., length(pointer)*6.)*exp(-10.*dot(screen-pointer,screen-pointer));
  screen += .10*(screen-pointer)*nearCursor;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(screen.x,screen.y,p.z,1.);
  tint = clamp(.53 + .38*p.x + .15*p.y + .11*sin(4.*v+time*.25), 0., 1.);
  float thread = step(.965,cos(v*6.2831853*16.));
  strength = (.66+.30*p.z+.26*thread + nearCursor*.3)*dot(weights,vec3(1.,.57,.65));
  gl_PointSize = density * (1.8 + .74*thread + .48*position.z + nearCursor*.8)*depth;
}`;

const fragmentShader = `
uniform vec3 left;
uniform vec3 middle;
uniform vec3 right;
varying float tint;
varying float strength;
void main(){
  float r = length(gl_PointCoord-.5);
  if(r>.5) discard;
  vec3 c = mix(mix(left,middle,smoothstep(.04,.54,tint)), right, smoothstep(.46,.96,tint));
  gl_FragColor=vec4(c,strength*(1.-smoothstep(.14,.5,r)));
  #include <colorspace_fragment>
}`;

export type FieldSettings = { mode: number; paused: boolean; dark: boolean; reduced: boolean };

export function createField(canvas: HTMLCanvasElement, initial: FieldSettings) {
  const renderer = new WebGLRenderer({canvas, alpha:true, powerPreference:"low-power"});
  const scene = new Scene();
  const camera = new OrthographicCamera(-1,1,1,-1,.1,10);
  camera.position.z = 4;
  const geometry = new BufferGeometry();
  const columns = canvas.clientWidth < 600 ? 250 : 420;
  const rows = columns === 250 ? 97 : 161;
  const coords = new Float32Array(columns*rows*3);
  for(let y=0;y<rows;y++) {
    for(let x=0;x<columns;x++) {
      const idx = (y*columns+x)*3;
      coords[idx] = x/(columns-1);
      coords[idx+1] = y/(rows-1);
      coords[idx+2] = Math.sin(idx*137.31);
    }
  }
  geometry.setAttribute("position", new BufferAttribute(coords,3));
  const weights = new Vector3(1,0,0);
  const target = new Vector3();
  const pointer = new Vector2();
  const aim = new Vector2();
  const uniforms = {
    time: {value:0}, density:{value:1}, wide:{value:1.25}, pointer:{value:pointer}, weights:{value:weights},
    left:{value:new Color()}, middle:{value:new Color()}, right:{value:new Color()},
  };
  const material = new ShaderMaterial({
    vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false,depthTest:false,
  });
  const mesh = new Points(geometry,material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  let settings = initial;
  let inView = false;
  let frame = 0;
  let last = 0;
  function draw(now: number) {
    frame = 0;
    if(!inView || document.hidden) return;
    const dt = Math.min(.05,(now-last)/1000);
    if (dt < .028) { request(); return; }
    last = now;
    if(!settings.paused) uniforms.time.value += dt;
    weights.lerp(target, settings.reduced || settings.paused ? 1 : 1-Math.exp(-6*dt));
    pointer.lerp(aim,settings.paused ? 1 : 1-Math.exp(-5*dt));
    renderer.render(scene,camera);
    if(!settings.paused) request();
  }
  function request() {
    if(!frame && inView && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w || !h) return;
    const ratio = Math.min(2,window.devicePixelRatio);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w,h,false);
    uniforms.wide.value = Math.max(1.18,Math.min(1.36,w/h*.82));
    uniforms.density.value = ratio*Math.max(.72,Math.min(1.9,w/(columns*1.72)));
    request();
  }
  function update(value: FieldSettings) {
    settings=value;
    target.set(0,0,0).setComponent(value.mode,1);
    material.blending=value.dark ? AdditiveBlending : NormalBlending;
    uniforms.left.value.set(value.dark ? "#22f4d2" : "#008e92");
    uniforms.middle.value.set(value.dark ? "#3693ff" : "#1256e4");
    uniforms.right.value.set(value.dark ? "#ac65ff" : "#6b27d2");
    request();
  }
  function move(event: PointerEvent) {
    if(settings.paused || settings.reduced) return;
    const bounds=canvas.getBoundingClientRect();
    aim.set(2*(event.clientX-bounds.left)/bounds.width-1,1-2*(event.clientY-bounds.top)/bounds.height);
  }
  const reset = () => aim.set(0,0);
  const view = new IntersectionObserver(([entry])=>{ inView=entry.isIntersecting; request(); });
  const size = new ResizeObserver(resize);
  update(initial);
  weights.copy(target);
  size.observe(canvas);
  view.observe(canvas);
  document.addEventListener("visibilitychange",request);
  canvas.addEventListener("pointermove",move);
  canvas.addEventListener("pointerleave",reset);
  return {
    update,
    dispose(){
      cancelAnimationFrame(frame);
      view.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange",request);
      canvas.removeEventListener("pointermove",move);
      canvas.removeEventListener("pointerleave",reset);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    }
  };
}
