import { ExtrudeGeometryOptions } from 'three';
export declare const extrudeSettings: ExtrudeGeometryOptions;
export interface colorSettings {
    Copper: number;
    SolderMask: number;
    Drill: number;
    Silkscreen: number;
    BaseBoard: number;
}
export declare const defaultColor: colorSettings;
export interface LaminarStructure {
    Copper: number;
    SolderMask: number;
    Oil: number;
    Total: number;
    Silkscreen: number;
}
export declare const DefaultLaminar: LaminarStructure;
