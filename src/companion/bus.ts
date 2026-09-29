/* shared state between DOM (hover/click/cursor) and the 3D companion loop */
export const compState = {
  cursor: { x: 0.5, y: 0.4 },
  hover: null as { x: number; y: number; label: string } | null,
  spinAt: -10,
};
