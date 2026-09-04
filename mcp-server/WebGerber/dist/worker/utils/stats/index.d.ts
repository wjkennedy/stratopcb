import * as Parser from '../parser';
export interface DrillUsage {
    diameter: number;
    count: number;
}
export interface DrillStats {
    drillHits: DrillUsage[];
    drillRoutes: DrillUsage[];
    totalDrills: number;
    totalRoutes: number;
    minDrillSize: number;
    maxDrillSize: number;
}
/**
 * Method to collect drill stats of parsed drill files.
 *
 * @example
 * ```ts
 * import {createParser} from '@tracespace/parser'
 * import {collectDrillStats} from '@tracespace/stats'
 *
 * const parser = createParser()
 *
 * parser.feed(...)
 *
 * const tree = parser.result()
 * const stats = collectDrillStats([tree])
 * ```
 *
 * @category Stats
 */
export declare function collectDrillStats(trees: Parser.Root[]): DrillStats;
