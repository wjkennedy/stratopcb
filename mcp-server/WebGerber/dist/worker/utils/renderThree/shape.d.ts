import { OUTLINE, PLOT_CIRCLE, PLOT_POLYGON, PLOT_RECTANGLE, Position, ImageShape } from '../plotter';
import * as THREE from 'three';
export interface renderImageShapeResult {
    erase: boolean;
    geometry: THREE.BufferGeometry;
    type: typeof PLOT_CIRCLE | typeof PLOT_RECTANGLE | typeof PLOT_POLYGON | typeof OUTLINE;
}
export declare const renderImageShapePolygon: (points: Position[]) => THREE.BufferGeometry;
export declare const renderImageShape: (el: ImageShape) => renderImageShapeResult[];
