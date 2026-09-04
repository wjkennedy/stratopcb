import { Position } from 'unist';
import { Token } from '../lexer';
import { Coordinates, InterpolateModeType, GraphicType } from '../types';
export declare function tokensToCoordinates(tokens: Token[]): Coordinates;
export declare function tokensToMode(tokens: Token[]): InterpolateModeType | undefined;
export declare function tokensToGraphic(tokens: Token[]): GraphicType | undefined;
export declare function tokensToString(tokens: Token[]): string;
export declare function tokensToPosition(tokens: Token[], options?: Partial<{
    head: Token;
    length: number;
}>): Position;
