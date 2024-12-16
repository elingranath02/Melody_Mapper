import React from "react";
import { columns } from "@/components/ui/columns";
import { DataTable } from "@/components/ui/data-table";
export function LeaderboardView({ data }) {
  return (
    <div className="">
      <div className="max-w-full mx-4 md:mx-20 py-10 mt-10 ">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
