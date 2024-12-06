import React from "react";
import { columns } from "@/components/ui/columns";
import { DataTable } from "@/components/ui/data-table";
export function LeaderboardView({ data }) {
  return (
    <div className="container mx-auto py-10 mt-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
