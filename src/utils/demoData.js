// src/utils/demoData.js

const DEMOS = [{ label: "Upload Images", c: "a78bfa" }];

export function buildDemoTrayItems() {
  return DEMOS.map((d, i) => {
    const id = "demo_" + i;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='84' height='84'><rect width='84' height='84' rx='14' fill='%23${d.c}22'/><rect x='12' y='12' width='60' height='60' rx='10' fill='%23${d.c}55'/><text x='42' y='46' font-family='sans-serif' font-size='10' font-weight='700' fill='%23${d.c}' text-anchor='middle' dominant-baseline='middle'>${
      d.label.split(" ")[0]
    }</text></svg>`;

    return {
      id,
      src: "data:image/svg+xml," + svg,
      label: d.label,
    };
  });
}
