import { GerberNode, MacroBlock, HoleShape, SimpleShape } from '../parser';
export declare const SIMPLE_TOOL = "simpleTool";
export declare const MACRO_TOOL = "macroTool";
export interface SimpleTool {
    type: typeof SIMPLE_TOOL;
    shape: SimpleShape;
    dcode: string;
    hole: HoleShape | undefined;
}
export interface MacroTool {
    type: typeof MACRO_TOOL;
    name: string;
    dcode: string;
    macro: MacroBlock[];
    variableValues: number[];
}
export type Tool = SimpleTool | MacroTool;
export interface ToolStore {
    _toolsByCode: Partial<Record<string, Tool>>;
    _macrosByName: Partial<Record<string, MacroBlock[]>>;
    use: (node: GerberNode) => Tool | undefined;
}
export declare function createToolStore(): ToolStore;
