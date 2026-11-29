import { type BufferGeometry, Color, Matrix4, type PerspectiveCamera, Vector3 } from 'three'

const maxPixelsPerSide = 240
const lightDirection = new Vector3(3, 4, 5).normalize()

function edge(ax: number, ay: number, bx: number, by: number, x: number, y: number) {
  return (bx - ax) * (y - ay) - (by - ay) * (x - ax)
}

export function createSoftwareModelRenderer(
  context: CanvasRenderingContext2D,
  geometry: BufferGeometry,
  baseColor: number,
) {
  const vertices = geometry.getAttribute('position')
  const normals = geometry.getAttribute('normal')
  const colors = geometry.getAttribute('color')
  const projected = new Float32Array(vertices.count * 3)
  const faceColors = new Uint8ClampedArray(vertices.count)
  const clipMatrix = new Matrix4()
  const point = new Vector3()
  const material = new Color(baseColor)
  const color = new Color()
  let image: ImageData | undefined
  let depth = new Float32Array(0)

  for (let i = 0; i < vertices.count; i += 3) {
    point.fromBufferAttribute(normals, i).normalize()
    const illumination = 0.65 + 0.42 * Math.max(0, point.dot(lightDirection))
    if (colors) color.setRGB(colors.getX(i), colors.getY(i), colors.getZ(i))
    else color.copy(material)
    color.multiplyScalar(illumination).convertLinearToSRGB()
    faceColors[i] = color.r * 255
    faceColors[i + 1] = color.g * 255
    faceColors[i + 2] = color.b * 255
  }

  function resize(width: number, height: number) {
    const scale = Math.min(window.devicePixelRatio, maxPixelsPerSide / Math.max(width, height))
    context.canvas.width = Math.max(1, Math.round(width * scale))
    context.canvas.height = Math.max(1, Math.round(height * scale))
    image = context.createImageData(context.canvas.width, context.canvas.height)
    depth = new Float32Array(image.width * image.height)
  }

  function render(camera: PerspectiveCamera) {
    if (!image) return
    const { width, height, data } = image
    data.fill(0)
    depth.fill(Number.POSITIVE_INFINITY)
    camera.updateMatrixWorld()
    clipMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)

    for (let i = 0; i < vertices.count; i++) {
      point.fromBufferAttribute(vertices, i).applyMatrix4(clipMatrix)
      projected[i * 3] = (point.x * 0.5 + 0.5) * width
      projected[i * 3 + 1] = (0.5 - point.y * 0.5) * height
      projected[i * 3 + 2] = point.z
    }

    // STL supplies triangle vertices in order. Rasterize each face against a depth buffer.
    for (let i = 0; i < projected.length; i += 9) {
      const ax = projected[i]
      const ay = projected[i + 1]
      const az = projected[i + 2]
      const bx = projected[i + 3]
      const by = projected[i + 4]
      const bz = projected[i + 5]
      const cx = projected[i + 6]
      const cy = projected[i + 7]
      const cz = projected[i + 8]
      const area = edge(ax, ay, bx, by, cx, cy)
      if (Math.abs(area) < 0.00001) continue
      const left = Math.max(0, Math.floor(Math.min(ax, bx, cx)))
      const right = Math.min(width - 1, Math.ceil(Math.max(ax, bx, cx)))
      const top = Math.max(0, Math.floor(Math.min(ay, by, cy)))
      const bottom = Math.min(height - 1, Math.ceil(Math.max(ay, by, cy)))
      const face = i / 3

      for (let y = top; y <= bottom; y++) {
        for (let x = left; x <= right; x++) {
          const a = edge(bx, by, cx, cy, x + 0.5, y + 0.5) / area
          const b = edge(cx, cy, ax, ay, x + 0.5, y + 0.5) / area
          const c = 1 - a - b
          if (a < 0 || b < 0 || c < 0) continue
          const z = az * a + bz * b + cz * c
          const pixel = y * width + x
          if (z >= depth[pixel]) continue
          depth[pixel] = z
          const offset = pixel * 4
          data[offset] = faceColors[face]
          data[offset + 1] = faceColors[face + 1]
          data[offset + 2] = faceColors[face + 2]
          data[offset + 3] = 255
        }
      }
    }

    context.putImageData(image, 0, 0)
  }

  return { resize, render }
}
