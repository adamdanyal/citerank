import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PLANS, type PlanId } from '@/config/plans';
import { ANSWER_COST_USD, type FreeReportStats } from '@/lib/billing/free-report-admin';
import { formatDateTime, formatNumber } from '@/lib/format';

const usd = (value: number, digits = 2) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

function Stat({ title, value, sub }: { title: string; value: string; sub?: string }) {
  return (
    <Card className="gap-1 py-4">
      <CardHeader className="px-4">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
      </CardHeader>
      {sub && <CardContent className="px-4 text-sm text-muted-foreground">{sub}</CardContent>}
    </Card>
  );
}

/** The staff page (ours): the free reports made in accounts, in place of the report cards of the old website form. */
export function FreeReportAdmin({ stats }: { stats: FreeReportStats }) {
  const t = useTranslations('freeReportAdmin');
  const { month, rows } = stats;
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-xl font-semibold">{t('title')}</h1>
        <p className="mt-1 max-w-prose text-sm text-muted-foreground">
          {t('description', { rate: usd(ANSWER_COST_USD, 4) })}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat title={t('today')} value={formatNumber(stats.today)} />
        <Stat title={t('month')} value={formatNumber(month.reports)} />
        <Stat
          title={t('monthCost')}
          value={usd(month.costUsd)}
          sub={
            month.reports > 0
              ? t('each', { cost: usd(month.costUsd / month.reports) })
              : undefined
          }
        />
        <Stat title={t('bought')} value={formatNumber(month.bought)} />
      </div>

      <Card className="py-4">
        <CardHeader className="px-4">
          <CardTitle className="text-base">{t('list')}</CardTitle>
        </CardHeader>
        <CardContent className="px-4">
          {rows.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('empty')}</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('columns.date')}</TableHead>
                  <TableHead>{t('columns.brand')}</TableHead>
                  <TableHead>{t('columns.domain')}</TableHead>
                  <TableHead className="text-end">{t('columns.answers')}</TableHead>
                  <TableHead className="text-end">{t('columns.named')}</TableHead>
                  <TableHead className="text-end">{t('columns.cost')}</TableHead>
                  <TableHead>{t('columns.state')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={`${row.brand}-${row.at}`}>
                    <TableCell className="tabular-nums">{formatDateTime(row.at)}</TableCell>
                    <TableCell className="font-medium">{row.brand}</TableCell>
                    <TableCell className="text-muted-foreground">{row.domain ?? '—'}</TableCell>
                    <TableCell className="text-end tabular-nums">
                      {formatNumber(row.answers)}
                    </TableCell>
                    <TableCell className="text-end tabular-nums">
                      {t('named', {
                        named: row.named,
                        share: row.answers > 0 ? Math.round((row.named / row.answers) * 100) : 0,
                      })}
                    </TableCell>
                    <TableCell className="text-end tabular-nums">{usd(row.costUsd)}</TableCell>
                    <TableCell>
                      {row.state === 'bought'
                        ? t('state.bought', {
                            plan: PLANS[row.plan as PlanId]?.name ?? row.plan ?? '',
                          })
                        : t(`state.${row.state}`)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
