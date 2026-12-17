export interface IndicesResult {
    indices: number[];
    total_count: number;
}

export interface CounterResult {
    total_count: number;
}

export interface Result {
    result: IndicesResult | CounterResult;
    rule_id: string;
    key: ResultType;
}

export enum ResultType {
    count = 'count',
    indices = 'indices',
}

export function ParseResult(raw: any): Result | undefined {
    switch (raw?.key) {
        case ResultType.count:
            return {
                rule_id: raw.rule_id,
                result: {
                    total_count: raw.result,
                } as CounterResult,
                key: raw.key,
            };
        case ResultType.indices:
            return {
                rule_id: raw.rule_id,
                result: {
                    indices: raw.result,
                    total_count: raw.result.total_count,
                } as IndicesResult,
                key: raw.key,
            };
        default:
            return undefined;
    }
}