import { ImageGraphic, ImagePath, ImageRegion, ImageShape, Shape } from '../plotter';
import { SvgElement } from './types';
export declare function renderGraphic(node: ImageGraphic): SvgElement;
export declare function renderShape(node: ImageShape): SvgElement;
export declare function shapeToElement(shape: Shape): SvgElement;
export declare function renderPath(node: ImagePath | ImageRegion): SvgElement;
