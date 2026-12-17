# Acquisition Graph

[🇺🇸 English](graph.md) / [🇰🇷 &#xD55C;&#xAD6D;&#xC5B4;](graph.ko-KR.md)

The graph visualizes how to obtain a target item by connecting ingredients, crafting stations, and outputs in order.

## Layout and Controls

`buildPlan` (`src/features/astroneer/plan.ts`) resolves the dependency tree for the target item and selected acquisition methods, and `buildGraph` (`src/features/astroneer/plan-graph.ts`) turns it into React Flow nodes and edges. `useResourceLayout` lays out nodes automatically with ELK (`src/lib/graph-layout.ts`) and fits the graph into the viewport.

- **Orientation**: Defaults to horizontal (`RIGHT`) on landscape viewports and switches to vertical (`DOWN`) on portrait viewports. The header toggle switches orientation manually.
- **Navigation**: Pan and zoom with pointer gestures or the zoom/fit controls (`src/features/astroneer/graph-controls.tsx`). Clicking or tapping a node selects it and highlights its direct ingredients; double-clicking a node opens that item as the new graph target.

## Acquisition Details and Method Switching

The footer panel (`src/features/astroneer/acquisition-details.tsx`) shows the selected item, its active acquisition method, batch input quantities, output yield when greater than one, and any event or mission notes. When an item has multiple recipes or methods, a dropdown lets you switch methods and recompute the upstream graph immediately.

Selecting a resource node also opens a popover (`src/features/astroneer/resource-card.tsx`) listing acquisition locations—planets, terrain descriptions, and atmospheric resource concentrations in PPU where applicable.

## Resource Previews

Resource popovers display a visual preview when matching assets are bundled (`src/features/astroneer/resource-models.ts`):

- **3D STL model**: Save as `src/features/astroneer/data/models/<item-id>.stl` (with an optional still fallback image at `<item-id>.webp`). Three.js renders interactive WebGL2 models that rotate on drag and zoom on scroll or pinch, with touch rotation and reset buttons. When WebGL2 is unavailable or loses context, the viewport falls back to a 2D canvas software renderer (`src/features/astroneer/resource-model-software.ts`) or the still preview image.
- **In-game image**: Save as `src/features/astroneer/data/resource-appearances/<item-id>.webp`.
