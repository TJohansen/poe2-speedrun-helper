// Coordinate system of the permanent foreground layer, in illustration pixels.
const width = 362, height = 420
const sprite = [12, 4, 338, 392]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const key = 'exiles-path.cloak'
let preference = null
try { preference = localStorage.getItem(key) } catch {}
export const moving = () => preference === null ? !reduced.matches : preference === 'on'
const changes = new EventTarget()
export function toggleWind() {
  preference = moving() ? 'off' : 'on'
  try { localStorage.setItem(key,preference) } catch {}
  changes.dispatchEvent(new Event('change'))
}

const smooth = n => {
  const x = Math.max(0,Math.min(1,n))
  return x*x*(3-2*x)
}

// A cross-section of the cape follows a gust as it travels from shoulder
// to hem. Depth, twist and lift share a phase. Pin the rigid silhouette
// all the way down to the sword and the rear boot.
function section(x,t) {
  const free = smooth((x-170)/157)
  const phase = t*2.16 - (x-145)*.029
  const ripple = t*3.71 - (x-145)*.049
  const gust = free*(.86 + .14*Math.cos(t*1.17))
  const lift = gust*(23*Math.sin(phase) + 5*Math.sin(ripple))
  const depth = gust*(24*Math.cos(phase) + 4*Math.cos(ripple))
  const twist = gust*.24*Math.sin(phase+.8)
  return {lift, depth, twist}
}

// Project vertical edges of the mesh and shade them from the local slope.
// The same vertices feed WebGL and the software renderer.
function mesh(t) {
  let lastDepth = 0
  const edges = []
  for (let x=0; x<=width; x+=2) {
    const {lift,depth,twist} = section(x,t)
    const light = 1 + .19*(depth-lastDepth)/2
    lastDepth = depth
    const scale = 900/(900-depth)
    const center = 205 + lift
    const stretch = Math.cos(twist)*scale
    edges.push({
      x: 150 + (x-150)*scale,
      y: center - 205*stretch,
      stretch, light
    })
  }
  return edges
}

function hardware(gl,source) {
  const program = gl.createProgram()
  for (const [type,code] of [
    [gl.VERTEX_SHADER, `
      attribute vec2 position, texcoord;
      attribute float brightness;
      varying vec2 uv;
      varying float light;
      void main() {
        uv = texcoord;
        light = brightness;
        gl_Position = vec4(position*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
      }`],
    [gl.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D artwork;
      varying vec2 uv;
      varying float light;
      void main() {
        vec4 paint = texture2D(artwork,uv);
        gl_FragColor = vec4(paint.rgb*light,paint.a);
      }`]
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader,code)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  for (const [name,count,offset] of [['position',2,0],['texcoord',2,8],['brightness',1,16]]) {
    const attr = gl.getAttribLocation(program,name)
    gl.enableVertexAttribArray(attr)
    gl.vertexAttribPointer(attr,count,gl.FLOAT,false,20,offset)
  }
  const vertices = new Float32Array((width/2+1)*10)
  return edges => {
    let n = 0
    for (let i=0;i<edges.length;i++) {
      const e = edges[i]
      for (let side=0;side<=1;side++) {
        vertices[n++] = e.x/width
        vertices[n++] = e.y/height + side*e.stretch
        vertices[n++] = i*2/width
        vertices[n++] = side
        vertices[n++] = e.light
      }
    }
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW)
    gl.drawArrays(gl.TRIANGLE_STRIP,0,n/5)
  }
}

function software(canvas,source) {
  const ctx = canvas.getContext('2d')
  const scale = canvas.width/width
  return edges => {
    ctx.clearRect(0,0,canvas.width,canvas.height)
    // Adjacent sections share rounded pixel boundaries to avoid seams.
    for (let i=0;i<edges.length-1;i++) {
      const e = edges[i]
      const left = Math.round(e.x*scale)
      const right = Math.round(edges[i+1].x*scale)
      ctx.drawImage(source,i*2*scale,0,2*scale,source.height,
        left,e.y*scale,right-left,e.stretch*source.height)
    }
  }
}

export function wind(canvas) {
  const spriteImage = new Image()
  spriteImage.src = 'art/exile.webp'
  let visible = false, frame, draw, last = 0
  function tick(now) {
    if (now-last>=32) {
      draw(mesh(now/1000))
      last = now
    }
    frame = requestAnimationFrame(tick)
  }
  function refresh() {
    cancelAnimationFrame(frame)
    canvas.hidden = !draw || !moving()
    canvas.parentElement.classList.toggle('animated',!canvas.hidden)
    if (!canvas.hidden && visible && !document.hidden) {
      draw(mesh(performance.now()/1000))
      frame = requestAnimationFrame(tick)
    }
  }
  function setup() {
    const source = document.createElement('canvas')
    source.width = canvas.width = width*2
    source.height = canvas.height = height*2
    source.getContext('2d').drawImage(spriteImage,...sprite.map(v=>v*2))
    const gl = canvas.getContext('webgl',{antialias:false,depth:false})
    try {
      draw = gl ? hardware(gl,source) : software(canvas,source)
    } catch (error) {
      console.warn('Falling back to Canvas for the cloak',error)
      const replacement = canvas.cloneNode(false)
      canvas.replaceWith(replacement)
      canvas = replacement
      draw = software(canvas,source)
    }
    refresh()
  }
  canvas.addEventListener('webglcontextlost',e => {
    e.preventDefault()
    draw = null
    refresh()
  })
  canvas.addEventListener('webglcontextrestored',setup)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  }).observe(canvas.parentElement)
  document.addEventListener('visibilitychange',refresh)
  changes.addEventListener('change',refresh)
  reduced.addEventListener('change',refresh)
  spriteImage.decode().then(setup).catch(error => console.warn('Using static character',error))
}
