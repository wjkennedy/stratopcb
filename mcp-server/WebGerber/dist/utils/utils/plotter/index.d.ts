import { GerberTree } from '../parser';
import { ImageTree } from './tree';
export * as BoundingBox from './bounding-box';
export { positionsEqual, TWO_PI } from './coordinate-math';
export * from './tree';
export declare function plot(tree: GerberTree, isOutline: boolean): ImageTree;
