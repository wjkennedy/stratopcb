import { ImageTree } from '../plotter';
import * as THREE from 'three';
export * from './config';
export * from './path';
export * from './pcb';
export * from './region';
export * from './renderer';
export * from './shape';
export declare const renderThree: (gerberData: ImageTree, _color: THREE.ColorRepresentation, _progress: ((number: number) => void) | undefined, outline: boolean) => THREE.Group;
