export type Mode = 'easy' | 'medium' | 'hard';

export type Level = {
    key: Mode;
    label: string;
    columns: number;
    rows: number;
    previewMs: number;
    flipBackMs: number;
    parSeconds: number;
}

export const LEVELS: Record<Mode, Level>={
    easy:{
        key: 'easy',
        label: 'Easy',
        columns:3,
        rows: 4,
        previewMs:2000,
        flipBackMs: 900,
        parSeconds:45,
    },
    medium:{
        key:'medium',
        label:'Medium',
        columns:4,
        rows:4,
        previewMs:1500,
        flipBackMs:800,
        parSeconds:75
    },
    hard:{
        key:'hard',
        label:'Hard',
        columns:4,
        rows:6,
        previewMs:1000,
        flipBackMs:650,
        parSeconds:130
    }
}

export const MODE_ORDER: Mode[]=['easy','medium', 'hard']

export const pairsIn = (level: Level) =>(level.rows * level.columns)/2;