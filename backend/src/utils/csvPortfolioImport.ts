import { parse } from 'csv-parse/sync';

export interface ParsedTransaction {
    assetSymbol: string;
    quantity: number;
    purchasePrice: number;
    currentPrice?: number;
}

function stripBom(text: string): string {
    return text.replace(/^\uFEFF/, '');
}

function normalizeKey(key: string): string {
    return key
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, '_')
        .replace(/[^a-z0-9_]/g, '');
}

function buildRowMap(row: Record<string, string>): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(row)) {
        out[normalizeKey(k)] = String(v ?? '').trim();
    }
    return out;
}

function pick(m: Record<string, string>, keys: string[]): string | undefined {
    for (const k of keys) {
        const nk = normalizeKey(k);
        if (m[nk] !== undefined && m[nk] !== '') return m[nk];
    }
    return undefined;
}

function parseMoney(s: string): number | null {
    const t = s.replace(/[$,]/g, '').trim();
    if (t === '') return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
}

/**
 * Parse a broker-export-style CSV. Expected columns (flexible names):
 * Symbol/Ticker, Quantity/Qty/Shares, Purchase price / Cost / Avg cost,
 * optional Current price / Market value per share.
 */
export function parsePortfolioCsv(csvText: string): { rows: ParsedTransaction[]; errors: string[] } {
    const errors: string[] = [];
    const rows: ParsedTransaction[] = [];
    const text = stripBom(csvText).trim();
    if (!text) {
        errors.push('CSV is empty');
        return { rows, errors };
    }

    let records: Record<string, string>[];
    try {
        records = parse(text, {
            columns: true,
            skip_empty_lines: true,
            trim: true,
            relax_column_count: true,
        }) as Record<string, string>[];
    } catch (e: any) {
        errors.push(e?.message || 'Could not parse CSV');
        return { rows, errors };
    }

    if (!records.length) {
        errors.push('No data rows found (need a header row and at least one data row)');
        return { rows, errors };
    }

    const symbolKeys = ['symbol', 'ticker', 'instrument', 'asset', 'stock', 'security', 'name'];
    const qtyKeys = ['quantity', 'qty', 'shares', 'units', 'amount', 'volume'];
    const buyKeys = [
        'purchase_price',
        'cost_basis',
        'avg_cost',
        'average_cost',
        'buy_price',
        'cost',
        'price',
        'unit_cost',
        'open_price',
    ];
    const curKeys = ['current_price', 'market_price', 'last_price', 'last', 'market_value'];

    records.forEach((raw, idx) => {
        const line = idx + 2;
        const m = buildRowMap(raw);
        const symRaw = pick(m, symbolKeys);
        if (!symRaw) {
            errors.push(`Row ${line}: missing symbol column`);
            return;
        }
        const assetSymbol = symRaw.toUpperCase().replace(/\s+/g, '');
        if (!/^[A-Z0-9.\-/]+$/.test(assetSymbol) || assetSymbol.length > 32) {
            errors.push(`Row ${line}: invalid symbol "${symRaw}"`);
            return;
        }

        const qtyRaw = pick(m, qtyKeys);
        const qty = qtyRaw ? parseMoney(qtyRaw) : null;
        if (qty === null || qty <= 0) {
            errors.push(`Row ${line}: invalid quantity`);
            return;
        }

        const buyRaw = pick(m, buyKeys);
        const purchasePrice = buyRaw ? parseMoney(buyRaw) : null;
        if (purchasePrice === null || purchasePrice <= 0) {
            errors.push(`Row ${line}: invalid purchase / cost price`);
            return;
        }

        const curRaw = pick(m, curKeys);
        let currentPrice: number | undefined;
        if (curRaw) {
            const c = parseMoney(curRaw);
            if (c !== null && c > 0) currentPrice = c;
        }

        rows.push({
            assetSymbol,
            quantity: qty,
            purchasePrice,
            ...(currentPrice !== undefined ? { currentPrice } : {}),
        });
    });

    return { rows, errors };
}
