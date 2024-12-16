import React from "react";
import { columns } from "@/components/ui/columns";
import { DataTable } from "@/components/ui/data-table";
export function LeaderboardView({ data }) {
  return (
    <div className="bg-[#226A81] h-screen">
      <div className="relative max-w-full mx-4 md:mx-20 top-20 bg-white">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
