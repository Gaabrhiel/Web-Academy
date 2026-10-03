import type { Technology } from './helpersTypes.js';

export function listTechnologies(technologies: Technology[]) {
  const list = technologies
    .filter((technology) => technology.poweredByNodejs)
    .map((technology) => `<li>${technology.name} - ${technology.type}</li>`);

  return `
<ul>
${list.join('')}
</ul>
`;
}
