import { Code2, Globe, BarChart3, Database, Brain, Cog, Receipt, LineChart } from "lucide-react";

const map = { code: Code2, globe: Globe, chart: BarChart3, database: Database, brain: Brain, cog: Cog, receipt: Receipt, line: LineChart };

export default function Icon({ name, size = 22 }) {
  const C = map[name] || Code2;
  return <C size={size} aria-hidden="true" />;
}
