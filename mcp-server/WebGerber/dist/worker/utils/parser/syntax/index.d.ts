import { Filetype } from '../types';
import { GerberNode } from '../tree';
import { LexerIterable, LexerState } from '../lexer';
export interface MatchResult {
    filetype: Filetype | undefined;
    nodes: GerberNode[];
    unmatched: string;
    lexerState: LexerState | undefined;
}
export declare function matchSyntax(tokens: LexerIterable, filetype?: Filetype): MatchResult;
