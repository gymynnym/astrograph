import {
  AmbientLight,
  type BufferGeometry,
  DirectionalLight,
  DoubleSide,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Spherical,
  Vector3,
  WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { STLLoader } from 'three/addons/loaders/STLLoader.js'
import { createSoftwareModelRenderer } from './resource-model-software'

export const maxModelBytes = 32 * 1024 * 1024

export class WebGLModelError extends Error {}

function readGeometry(data: ArrayBuffer): BufferGeometry {
  if (data.byteLength < 84 || data.byteLength > maxModelBytes) {
    throw new Error('Invalid STL size')
  }
  const binarySize = 84 + new DataView(data).getUint32(80, true) * 50
  const header = new TextDecoder().decode(data.slice(0, 9))
  if (binarySize !== data.byteLength && !/^.{0,4}solid/.test(header)) {
    throw new Error('Invalid STL header')
  }

  const geometry = new STLLoader().parse(data)
  geometry.computeBoundingSphere()
  const sphere = geometry.boundingSphere
  const positions = geometry.getAttribute('position').count
  if (
    !positions ||
    positions % 3 ||
    !sphere ||
    !Number.isFinite(sphere.radius) ||
    sphere.radius <= 0
  ) {
    geometry.dispose()
    throw new Error('Invalid STL geometry')
  }
  geometry.translate(-sphere.center.x, -sphere.center.y, -sphere.center.z)
  geometry.scale(1 / sphere.radius, 1 / sphere.radius, 1 / sphere.radius)
  geometry.rotateX(-Math.PI / 2)
  return geometry
}

export type ResourceModelScene = {
  rotate: (radians: number) => void
  reset: () => void
  dispose: () => void
}

function createWebGLModelRenderer(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  geometry: BufferGeometry,
  baseColor: number,
) {
  const hasColors = geometry.hasAttribute('color')
  const material = new MeshStandardMaterial({
    color: hasColors ? 0xffffff : baseColor,
    vertexColors: hasColors,
    roughness: 0.65,
    side: DoubleSide,
  })
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  } catch (error) {
    material.dispose()
    throw new WebGLModelError('Could not initialize the model renderer', { cause: error })
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  scene.add(new Mesh(geometry, material), new AmbientLight(0xffffff, 1.35))
  const light = new DirectionalLight(0xffffff, 2.4)
  light.position.set(3, 4, 5)
  scene.add(light)
  const fill = new DirectionalLight(0xaecfff, 0.9)
  fill.position.set(-4, 1, -3)
  scene.add(fill)

  return {
    render: (camera: PerspectiveCamera) => renderer.render(scene, camera),
    resize: (width: number, height: number) => renderer.setSize(width, height, false),
    dispose: () => {
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}

export function mountResourceModel(
  host: HTMLDivElement,
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext | CanvasRenderingContext2D,
  data: ArrayBuffer,
  baseColor: number | undefined,
  onRenderError: () => void,
): ResourceModelScene {
  const geometry = readGeometry(data)
  const color = baseColor ?? 0x879fb7
  let renderer: ReturnType<typeof createSoftwareModelRenderer> & { dispose?: () => void }
  try {
    renderer =
      'createShader' in context
        ? createWebGLModelRenderer(canvas, context, geometry, color)
        : createSoftwareModelRenderer(context, geometry, color)
  } catch (error) {
    geometry.dispose()
    throw error
  }

  const camera = new PerspectiveCamera(40, 1, 0.05, 30)
  camera.position.set(2.15, 1.7, 2.4)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.minDistance = 1.25
  controls.maxDistance = 8
  controls.saveState()

  let frame = 0
  function render() {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      try {
        renderer.render(camera)
      } catch {
        onRenderError()
      }
    })
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.resize(width, height)
    render()
  }

  function updateOrbit(orbit: Spherical) {
    orbit.makeSafe()
    orbit.radius = MathUtils.clamp(orbit.radius, controls.minDistance, controls.maxDistance)
    camera.position.copy(new Vector3().setFromSpherical(orbit))
    controls.update()
  }

  function handleKey(event: KeyboardEvent) {
    const orbit = new Spherical().setFromVector3(camera.position)
    switch (event.key) {
      case 'ArrowLeft':
        orbit.theta -= 0.15
        break
      case 'ArrowRight':
        orbit.theta += 0.15
        break
      case 'ArrowUp':
        orbit.phi -= 0.15
        break
      case 'ArrowDown':
        orbit.phi += 0.15
        break
      case '+':
      case '=':
        orbit.radius /= 1.15
        break
      case '-':
        orbit.radius *= 1.15
        break
      default:
        return
    }
    event.preventDefault()
    updateOrbit(orbit)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(host)
  controls.addEventListener('change', render)
  canvas.addEventListener('keydown', handleKey)
  resize()

  return {
    rotate: (radians) => {
      const orbit = new Spherical().setFromVector3(camera.position)
      orbit.theta += radians
      updateOrbit(orbit)
    },
    reset: () => controls.reset(),
    dispose: () => {
      observer.disconnect()
      controls.removeEventListener('change', render)
      canvas.removeEventListener('keydown', handleKey)
      cancelAnimationFrame(frame)
      controls.dispose()
      renderer.dispose?.()
      geometry.dispose()
    },
  }
}
