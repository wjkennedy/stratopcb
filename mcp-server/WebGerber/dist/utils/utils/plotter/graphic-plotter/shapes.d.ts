import { SimpleShape } from '../../parser';
import { Point } from '../location-store';
import * as Tree from '../tree';
export declare function createShape(shape: SimpleShape, point: Point): Tree.PLOT_SimpleShape;
export declare function shapeToSegments(shape: Tree.PLOT_SimpleShape): Tree.PathSegment[];
