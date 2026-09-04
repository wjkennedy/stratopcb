import { LaminarStructure } from './config';
import * as THREE from 'three';
export interface PCBRender {
    Top: LayerStruct;
    Btm: LayerStruct;
    OutLine: THREE.Object3D;
    Drill: THREE.Object3D;
}
export interface LayerStruct {
    Copper: THREE.Object3D;
    SolderMask: THREE.Object3D;
    Silkscreen: THREE.Object3D;
}
export declare const assemblyPCBToThreeJS: (scene: THREE.Scene, _pcb: PCBRender, thicknessConfig: LaminarStructure, oilColor?: number) => void;
