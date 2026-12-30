import { PLANET_FRAGMENT_SHADER, PLANET_VERTEX_SHADER } from "./planet-shaders";

const MAXIMUM_PIXEL_DENSITY = 1.75;

export interface PlanetRenderer {
  draw: (elapsedSeconds: number) => void;
  destroy: () => void;
}

function compileShader(
  renderingContext: WebGL2RenderingContext,
  shaderType: number,
  sourceCode: string,
) {
  const shader = renderingContext.createShader(shaderType)!;
  renderingContext.shaderSource(shader, sourceCode);
  renderingContext.compileShader(shader);
  if (
    !renderingContext.getShaderParameter(
      shader,
      renderingContext.COMPILE_STATUS,
    )
  ) {
    throw new Error(
      renderingContext.getShaderInfoLog(shader) ?? "El sombreador no compila.",
    );
  }
  return shader;
}

function createPlanetProgram(renderingContext: WebGL2RenderingContext) {
  const program = renderingContext.createProgram();
  const shaders = [
    compileShader(
      renderingContext,
      renderingContext.VERTEX_SHADER,
      PLANET_VERTEX_SHADER,
    ),
    compileShader(
      renderingContext,
      renderingContext.FRAGMENT_SHADER,
      PLANET_FRAGMENT_SHADER,
    ),
  ];
  for (const shader of shaders) {
    renderingContext.attachShader(program, shader);
    renderingContext.deleteShader(shader);
  }
  renderingContext.linkProgram(program);
  if (
    !renderingContext.getProgramParameter(program, renderingContext.LINK_STATUS)
  ) {
    throw new Error(
      renderingContext.getProgramInfoLog(program) ?? "El programa no enlaza.",
    );
  }
  return program;
}

export function createPlanetRenderer(
  canvas: HTMLCanvasElement,
): PlanetRenderer {
  const renderingContext = canvas.getContext("webgl2");
  if (!renderingContext) throw new Error("Este navegador no tiene WebGL2.");

  const program = createPlanetProgram(renderingContext);
  const canvasSizeLocation = renderingContext.getUniformLocation(
    program,
    "canvasSize",
  );
  const elapsedSecondsLocation = renderingContext.getUniformLocation(
    program,
    "elapsedSeconds",
  );

  return {
    draw(elapsedSeconds) {
      const pixelDensity = Math.min(
        window.devicePixelRatio || 1,
        MAXIMUM_PIXEL_DENSITY,
      );
      const width = Math.round(canvas.clientWidth * pixelDensity);
      const height = Math.round(canvas.clientHeight * pixelDensity);
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      renderingContext.viewport(0, 0, width, height);
      renderingContext.useProgram(program);
      renderingContext.uniform2f(canvasSizeLocation, width, height);
      renderingContext.uniform1f(elapsedSecondsLocation, elapsedSeconds);
      renderingContext.drawArrays(renderingContext.TRIANGLES, 0, 3);
    },
    destroy() {
      renderingContext.deleteProgram(program);
    },
  };
}
