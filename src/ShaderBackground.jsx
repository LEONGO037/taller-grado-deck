import { useEffect, useRef } from 'react';

const vertexSource = `attribute vec2 a_position;
void main(){gl_Position=vec4(a_position,0.0,1.0);}`;

// Inspired by the flowing plasma lines in the 21st.dev reference, recolored for
// the light academic palette. All geometry is generated locally in the browser.
const fragmentSource = `precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;
void main(){
  vec2 uv=gl_FragCoord.xy/u_resolution;
  float aspect=u_resolution.x/u_resolution.y;
  float x=uv.x*aspect;
  float t=u_time;
  vec3 base=vec3(0.929,0.949,0.973);
  float haze=exp(-pow((uv.y-0.43)*2.7,2.0))*0.065;
  base=mix(base,vec3(0.79,0.87,0.98),haze);
  float blue=0.0;
  float navy=0.0;
  float amber=0.0;
  for(int i=0;i<26;i++){
    float id=float(i);
    float lane=(id-12.5)/25.0;
    float frequency=3.2+mod(id,5.0)*0.17;
    float wave=sin(x*frequency+t*0.38+id*0.43)*0.105;
    wave+=sin(x*1.65-t*0.22+id*0.29)*0.07;
    float y=0.44+lane*0.34+wave;
    float dist=abs(uv.y-y);
    float line=1.0-smoothstep(0.0,0.0026,dist);
    float glow=exp(-dist*dist*3900.0)*0.22;
    float envelope=smoothstep(0.02,0.22,uv.x)*(1.0-smoothstep(0.90,1.02,uv.x));
    float energy=(line*0.095+glow*0.035)*envelope;
    if(mod(id,9.0)<1.0) amber+=energy*0.36;
    else if(mod(id,3.0)<1.0) navy+=energy*0.52;
    else blue+=energy*0.68;
  }
  vec3 color=base;
  color=mix(color,vec3(0.145,0.388,0.922),min(blue,0.19));
  color=mix(color,vec3(0.118,0.227,0.541),min(navy,0.14));
  color=mix(color,vec3(0.961,0.620,0.043),min(amber,0.045));
  gl_FragColor=vec4(color,1.0);
}`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ShaderBackground({ active }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    const vertex = createShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) return;
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    gl.useProgram(program);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'u_resolution');
    const time = gl.getUniformLocation(program, 'u_time');
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      render();
    };
    const render = () => {
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const tick = now => {
      if (!last || now - last >= 1000 / 30) {
        elapsed += last ? Math.min((now - last) / 1000, 0.1) : 0;
        last = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (active && !document.hidden) frame = requestAnimationFrame(tick);
      else render();
    };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', update);
    resize();
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', update);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, [active]);
  return <canvas ref={canvasRef} className="shader-background" aria-hidden="true" />;
}
