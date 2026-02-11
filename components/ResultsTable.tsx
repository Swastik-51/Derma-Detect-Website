"use client";

import { useMemo, useState } from "react";

import {
  Cell,
  Column,
  ResizableTableContainer,
  Row,
  Table,
  TableBody,
  TableHeader
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type ResultRow = {
  id: string;
  model: string;
  valAcc: string;
  parameters: string;
  size: string;
  highlight?: boolean;
};

const rows: ResultRow[] = [
  {
    id: "mobilenetv2",
    model: "MobileNetV2 (fine-tuned)",
    valAcc: "75",
    parameters: "10.34 M",
    size: "~40"
  },
  {
    id: "inceptionv3",
    model: "InceptionV3 (fine-tuned)",
    valAcc: "79",
    parameters: "22.86 M",
    size: "~92"
  },
  {
    id: "densenet121",
    model: "DenseNet121 (fine-tuned)",
    valAcc: "78",
    parameters: "20.24 M",
    size: "~80"
  },
  {
    id: "efficientnetb0",
    model: "EfficientNetB0 (fine-tuned)",
    valAcc: "72",
    parameters: "12.32 M",
    size: "~49"
  },
  {
    id: "resnet50",
    model: "ResNet50 (fine-tuned)",
    valAcc: "50",
    parameters: "23.58 M",
    size: "~98"
  },
  {
    id: "hybrid",
    model: "Hybrid CNN-ViT (Ours)",
    valAcc: "84",
    parameters: "4.95 M",
    size: "~19",
    highlight: true
  }
];

type SortDescriptor = {
  column?: string;
  direction?: "ascending" | "descending";
};

const parseValue = (value: string) => {
  const match = value.match(/[\d.]+/);
  return match ? Number(match[0]) : 0;
};

const sortRows = (data: ResultRow[], descriptor: SortDescriptor) => {
  if (!descriptor.column) {
    return data;
  }
  const sorted = [...data].sort((a, b) => {
    const key = descriptor.column as keyof ResultRow;
    const valueA = a[key];
    const valueB = b[key];

    if (typeof valueA === "string" && typeof valueB === "string") {
      const numericA = parseValue(valueA);
      const numericB = parseValue(valueB);
      if (numericA !== 0 || numericB !== 0) {
        return numericA - numericB;
      }
      return valueA.localeCompare(valueB);
    }
    return 0;
  });

  if (descriptor.direction === "descending") {
    sorted.reverse();
  }

  return sorted;
};

export default function ResultsTable() {
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "valAcc",
    direction: "descending"
  });

  const sortedRows = useMemo(
    () => sortRows(rows, sortDescriptor),
    [sortDescriptor]
  );

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <ResizableTableContainer className="w-full overflow-hidden">
        <Table
          aria-label="Internal evaluation table"
          sortDescriptor={sortDescriptor}
          onSortChange={setSortDescriptor}
          className="w-full table-fixed"
        >
          <TableHeader className="[&_tr]:border-white/10">
            <Column
              id="model"
              isRowHeader
              allowsSorting
              className="text-[11px] uppercase tracking-[0.3em] text-white/50"
            >
              Model
            </Column>
            <Column
              id="valAcc"
              allowsSorting
              className="text-[11px] uppercase tracking-[0.3em] text-white/50"
            >
              Val. Acc. (%)
            </Column>
            <Column
              id="parameters"
              allowsSorting
              className="text-[11px] uppercase tracking-[0.3em] text-white/50"
            >
              Parameters
            </Column>
            <Column
              id="size"
              allowsSorting
              className="text-[11px] uppercase tracking-[0.3em] text-white/50"
            >
              Size (MB)
            </Column>
          </TableHeader>
          <TableBody items={sortedRows} renderEmptyState={() => "No results found."}>
            {(item) => (
              <Row
                id={item.id}
                className={cn(
                  "border-white/10 transition-colors data-[hovered]:bg-white/[0.04]",
                  item.highlight && "highlight-row"
                )}
              >
                <Cell
                  className={cn(
                    "px-6 py-5 text-sm font-semibold text-white",
                    item.highlight && "relative z-10"
                  )}
                >
                  {item.model}
                </Cell>
                <Cell
                  className={cn(
                    "px-6 py-5 text-base font-semibold text-white",
                    item.highlight && "relative z-10"
                  )}
                >
                  {item.valAcc}
                </Cell>
                <Cell
                  className={cn(
                    "px-6 py-5 text-base font-semibold text-white",
                    item.highlight && "relative z-10"
                  )}
                >
                  {item.parameters}
                </Cell>
                <Cell
                  className={cn(
                    "px-6 py-5 text-base font-semibold text-white",
                    item.highlight && "relative z-10"
                  )}
                >
                  {item.size}
                </Cell>
              </Row>
            )}
          </TableBody>
        </Table>
      </ResizableTableContainer>
    </div>
  );
}
