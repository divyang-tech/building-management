import { lib } from 'crypto-js';

export function generateClasses<T extends string>(componentName: string, classes: T[]) {
  return classes.reduce(
    (acc, cls) => {
      acc[cls] = `Findle${componentName}-${cls}`;
      return acc;
    },
    {} as Record<T, string>
  );
}

export function randomStr(length = 8) {
  return lib.WordArray.random(length).toString();
}

export const generateStarClipPath = (points = 15, outerRadius = 50, innerRadius = 25) => {
  const step = (Math.PI * 2) / (points * 2);
  const coords = [];

  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = i * step - Math.PI / 2;

    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    coords.push(`${x}% ${y}%`);
  }

  return `polygon(${coords.join(',')})`;
};
