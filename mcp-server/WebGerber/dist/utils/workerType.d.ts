import { GerberTree } from './utils/parser';
import { ImageTree } from './utils/plotter';
import * as THREE from 'three';
export interface WorkerMessage {
    data: WorkerMessageParse | WorkerMessagePlot | WorkerMessageRender | WorkerMessageParseAndPlotAndRender | WorkerMessagePlotAndRenderDrill;
}
export interface WorkerMessageParseAndPlotAndRender {
    mod: typeof ModParseAndPlotAndRender;
    uuid: string;
    data: string;
    outline: boolean;
    opt: gerberRenderOpt;
}
export interface WorkerMessageParseAndPlotAndRenderResp {
    mod: typeof ModParseAndPlotAndRender;
    uuid: string;
    data: THREE.Group;
}
export interface WorkerMessageParse {
    mod: typeof ModParse;
    uuid: string;
    data: string;
}
export interface WorkerMessageParseResp {
    mod: typeof ModParse;
    uuid: string;
    data: GerberTree;
}
export interface WorkerMessagePlot {
    mod: typeof ModPlot;
    uuid: string;
    data: GerberTree;
    outline: boolean;
}
export interface WorkerMessagePlotResp {
    mod: typeof ModPlot;
    uuid: string;
    data: ImageTree;
}
export interface gerberRenderOpt {
    _color: number;
    _progress?: boolean;
}
export interface WorkerMessageRender {
    mod: typeof ModRender;
    uuid: string;
    data: ImageTree;
    opt: gerberRenderOpt;
    outline: boolean;
}
export interface WorkerMessageRenderResp {
    mod: typeof ModRender;
    uuid: string;
    data: THREE.Object3DJSON;
}
export interface WorkerMessageRenderProgressResp {
    mod: typeof ModRenderProgress;
    uuid: string;
    data: number;
}
export interface WorkerMessagePlotAndRenderDrill {
    mod: typeof ModPlotAndRenderDrill;
    uuid: string;
    data: string[];
    opt: gerberRenderOpt;
}
export interface WorkerMessagePlotAndRenderDrillResp {
    mod: typeof ModPlotAndRenderDrill;
    uuid: string;
    data: THREE.Object3DJSON;
}
export declare const ModParseAndPlotAndRender = "parseAndPlotAndRender";
export declare const ModParse = "parse";
export declare const ModPlot = "plot";
export declare const ModRender = "render";
export declare const ModPlotAndRenderDrill = "renderDrill";
export declare const ModRenderProgress = "renderProgress";
export type WorkerMessageResp = WorkerMessageParseResp | WorkerMessagePlotResp | WorkerMessageRenderResp | WorkerMessageRenderProgressResp | WorkerMessageParseAndPlotAndRenderResp | WorkerMessagePlotAndRenderDrillResp;
