"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories, products, type Category } from "@/lib/data";
import { cn } from "@/lib/utils";

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return <Badge className="rounded-md bg-danger font-mono text-danger-foreground">Agotado</Badge>;
  if (stock < 10)
    return (
      <Badge className="rounded-md bg-warning font-mono text-warning-foreground">{stock} · bajo</Badge>
    );
  return (
    <Badge variant="secondary" className="rounded-md font-mono">
      {stock}
    </Badge>
  );
}

export function SalesTable() {
  const [category, setCategory] = useState<Category>("Todos");
  const rows = products.filter((p) => category === "Todos" || p.category === category);

  return (
    <section id="ventas" className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pt-12 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[clamp(28px,3.6vw,40px)] font-semibold tracking-[-0.035em]">
          Tus ventas, producto por producto.
        </h2>
        <Tabs value={category} onValueChange={(v) => setCategory(v as Category)}>
          <TabsList aria-label="Categorías" className="h-auto flex-wrap gap-1.5 bg-transparent p-0">
            {categories.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                className={cn(
                  "h-9 flex-none rounded-full border border-input px-3.5 text-[13px] text-foreground/75 after:hidden",
                  "data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
                )}
              >
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="overflow-hidden rounded-2xl border">
        <Table className="min-w-[620px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {["Producto", "Vendidos hoy", "Precio", "Ganancia", "Stock"].map((h) => (
                <TableHead key={h} className="h-12 px-5 text-muted-foreground">
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((p) => (
              <TableRow key={p.name}>
                <TableCell className="px-5 py-3.5 font-medium">{p.name}</TableCell>
                <TableCell className="px-5 font-mono">{p.sold}</TableCell>
                <TableCell className="px-5 font-mono">{p.price}</TableCell>
                <TableCell className="px-5 font-mono">{p.profit}</TableCell>
                <TableCell className="px-5">
                  <StockBadge stock={p.stock} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <p className="font-mono text-xs text-muted-foreground">Datos de ejemplo</p>
    </section>
  );
}
