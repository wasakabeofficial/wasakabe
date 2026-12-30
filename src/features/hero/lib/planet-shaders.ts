export const PLANET_VERTEX_SHADER = `#version 300 es
void main() {
  // Un solo triángulo que cubre todo el lienzo: no hacen falta búferes de vértices.
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`;

export const PLANET_FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 canvasSize;
uniform float elapsedSeconds;
out vec4 fragmentColor;

const float PI = 3.14159265;
const float PLANET_RADIUS = 0.78;
const float AXIS_TILT = 0.41;
const float DOT_ROWS = 90.0;
const vec3 ATMOSPHERE_COLOR = vec3(0.49, 0.77, 0.91);
const vec3 CITY_COLOR = vec3(0.96, 0.85, 0.63);

float hashValue(vec3 position) {
  return fract(sin(dot(position, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

float valueNoise(vec3 position) {
  vec3 cell = floor(position);
  vec3 offset = fract(position);
  offset = offset * offset * (3.0 - 2.0 * offset);
  float nearLower = mix(hashValue(cell), hashValue(cell + vec3(1, 0, 0)), offset.x);
  float nearUpper = mix(hashValue(cell + vec3(0, 1, 0)), hashValue(cell + vec3(1, 1, 0)), offset.x);
  float farLower = mix(hashValue(cell + vec3(0, 0, 1)), hashValue(cell + vec3(1, 0, 1)), offset.x);
  float farUpper = mix(hashValue(cell + vec3(0, 1, 1)), hashValue(cell + vec3(1, 1, 1)), offset.x);
  return mix(mix(nearLower, nearUpper, offset.y), mix(farLower, farUpper, offset.y), offset.z);
}

float landAmount(vec3 surface) {
  float shape = valueNoise(surface * 2.1) * 0.65 + valueNoise(surface * 4.7) * 0.25 + valueNoise(surface * 9.5) * 0.10;
  return smoothstep(0.49, 0.54, shape);
}

vec3 rotateToSurface(vec3 normal) {
  vec3 tilted = vec3(
    cos(AXIS_TILT) * normal.x + sin(AXIS_TILT) * normal.y,
    cos(AXIS_TILT) * normal.y - sin(AXIS_TILT) * normal.x,
    normal.z
  );
  float angle = elapsedSeconds * 0.07;
  return vec3(
    cos(angle) * tilted.x + sin(angle) * tilted.z,
    tilted.y,
    cos(angle) * tilted.z - sin(angle) * tilted.x
  );
}

void main() {
  vec2 screenPosition = (gl_FragCoord.xy * 2.0 - canvasSize) / min(canvasSize.x, canvasSize.y);
  float distanceFromCenter = length(screenPosition);

  if (distanceFromCenter > PLANET_RADIUS) {
    float halo = exp(-(distanceFromCenter - PLANET_RADIUS) * 16.0);
    float litSide = clamp(dot(normalize(screenPosition), vec2(0.76, 0.65)) * 0.5 + 0.6, 0.0, 1.0);
    float strength = halo * litSide * 0.8;
    fragmentColor = vec4(ATMOSPHERE_COLOR * strength, strength);
    return;
  }

  float depth = sqrt(PLANET_RADIUS * PLANET_RADIUS - distanceFromCenter * distanceFromCenter);
  vec3 normal = vec3(screenPosition, depth) / PLANET_RADIUS;
  vec3 surface = rotateToSurface(normal);
  float daylight = smoothstep(-0.15, 0.65, dot(normal, normalize(vec3(0.65, 0.55, 0.45))));

  float longitude = atan(surface.x, surface.z);
  float latitude = asin(clamp(surface.y, -1.0, 1.0));

  // Los continentes se forman con puntos repartidos por latitud y longitud.
  float latitudeStep = PI / DOT_ROWS;
  float rowLatitude = (floor(latitude / latitudeStep) + 0.5) * latitudeStep;
  float columns = max(1.0, floor(2.0 * DOT_ROWS * cos(rowLatitude)));
  float longitudeStep = 2.0 * PI / columns;
  float columnLongitude = (floor(longitude / longitudeStep) + 0.5) * longitudeStep;
  vec3 dotCenter = vec3(
    cos(rowLatitude) * sin(columnLongitude),
    sin(rowLatitude),
    cos(rowLatitude) * cos(columnLongitude)
  );
  float dotShape = 1.0 - smoothstep(0.010, 0.016, distance(surface, dotCenter));
  float landDot = dotShape * landAmount(dotCenter);

  float meridian = abs(fract(longitude / (PI / 9.0)) - 0.5);
  float parallel = abs(fract(latitude / (PI / 9.0)) - 0.5);
  float gridLine = max(smoothstep(0.482, 0.5, meridian), smoothstep(0.482, 0.5, parallel));

  vec3 color = mix(vec3(0.03, 0.09, 0.14), vec3(0.07, 0.25, 0.38), daylight);
  color += ATMOSPHERE_COLOR * gridLine * (0.10 + 0.16 * daylight);
  color = mix(color, vec3(0.68, 0.87, 0.97), landDot * (0.25 + 0.75 * daylight));
  float cityLight = step(0.70, hashValue(dotCenter * 37.0));
  color = mix(color, CITY_COLOR, landDot * cityLight * (1.0 - daylight));
  float rimLight = pow(1.0 - normal.z, 3.0);
  color += ATMOSPHERE_COLOR * rimLight * (0.25 + 0.75 * daylight);

  fragmentColor = vec4(color, 1.0);
}
`;
