import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Count } from "./api";

interface ChartCardProps {
  title: string;
  description: string;
  data: Count[];
  children: React.ReactNode;
}

// Card around a chart, with the empty state and a text version for screen readers.
export function ChartCard({ title, description, data, children }: ChartCardProps) {
  const empty = data.every((item) => item.count === 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {empty ? (
          <p className="py-12 text-center text-muted-foreground">No data yet</p>
        ) : (
          <>
            <div aria-hidden>{children}</div>
            {/* The wrapper is needed: a table ignores the 1px size of sr-only. */}
            <div className="sr-only">
              <table>
                <caption>{title}</caption>
                <tbody>
                  {data.map((item) => (
                    <tr key={item.label}>
                      <th scope="row">{item.label}</th>
                      <td>{item.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
