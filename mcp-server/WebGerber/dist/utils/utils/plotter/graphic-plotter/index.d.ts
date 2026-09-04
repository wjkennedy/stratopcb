import { Filetype, GerberNode } from '../../parser';
import { Location } from '../location-store';
import { Tool } from '../tool-store';
import * as Tree from '../tree';
export interface GraphicPlotter {
    plot: (node: GerberNode, tool: Tool | undefined, location: Location) => Tree.ImageGraphic[];
}
export declare function createGraphicPlotter(filetype: Filetype, isOutline: boolean): GraphicPlotter;
