import { getAllAirports, type AiCompatStatus } from '@/data/airports';

export type CompatibilityStatus = AiCompatStatus | '结果不确定';

export interface CompatibilityRecord {
  id: string;
  aiPlatform: string;
  aiSlug: string;
  brandName: string;
  brandSlug: string;
  brandRank: number;
  nodeRegion: string;
  client: string;
  testedFeature: string;
  testedAt: string;
  condition: string;
  status: CompatibilityStatus;
  result: string;
  limitations: string;
}

export const COMPATIBILITY_STATUS_META: Record<
  CompatibilityStatus,
  { label: CompatibilityStatus; tone: 'success' | 'warn' | 'danger' | 'neutral' | 'info'; symbol: string }
> = {
  已观察可用: { label: '已观察可用', tone: 'success', symbol: '●' },
  部分可用: { label: '部分可用', tone: 'warn', symbol: '◐' },
  已观察不可用: { label: '已观察不可用', tone: 'danger', symbol: '✕' },
  品牌资料说明: { label: '品牌资料说明', tone: 'info', symbol: '◈' },
  尚未测试: { label: '尚未测试', tone: 'neutral', symbol: '○' },
  结果不确定: { label: '结果不确定', tone: 'warn', symbol: '?' },
};

/**
 * Generated strictly from the unified 12-brand database (src/data/airports.ts).
 * Zero fabricated test data or fake unlock percentages.
 */
export function getCompatibilityMatrix(): CompatibilityRecord[] {
  const rows: CompatibilityRecord[] = [];
  for (const airport of getAllAirports()) {
    for (const c of airport.aiCompatibility) {
      rows.push({
        id: `compat-${airport.slug}-${c.slug}`,
        aiPlatform: c.product,
        aiSlug: c.slug,
        brandName: `${airport.name} ${airport.englishName}`,
        brandSlug: airport.slug,
        brandRank: airport.rank,
        nodeRegion: c.region,
        client: c.client,
        testedFeature: `${c.product} 连接与核心功能`,
        testedAt: c.testedAt,
        condition: c.condition,
        status: c.status,
        result: c.result,
        limitations: c.limitation,
      });
    }
  }
  return rows;
}
