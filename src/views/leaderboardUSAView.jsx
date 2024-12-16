import React from "react";
import { columns } from "@/components/ui/columns";
import { DataTable } from "@/components/ui/data-table";
export function LeaderboardUSAView({ data, onWorldButtonClicked, onSwedenButtonClicked }) {
  function clickedWorldACB() {
    onWorldButtonClicked();
  }

  function clickedSwedenACB() {
    onSwedenButtonClicked();
  }

  return (
    <div className="bg-[#226A81] h-screen">
      <div className="flex flex-row items-center justify-center space-x-5 text-white font-bold">
        <button
          onClick={clickedSwedenACB}
          className="text-center  mt-10 px-[25px] py-3 hover:scale-125 rounded-3xl text-lg  opacity-90 bg-[#053544]"
        >
          SWEDEN
        </button>
        <button
          onClick={clickedWorldACB}
          className="text-center  mt-10 px-[30px] py-3 hover:scale-125 transition-transform  rounded-3xl text-lg  opacity-90 bg-[#053544]"
        >
          WORLD
        </button>
        <button
          disabled
          className="text-center mt-10 px-[40px] py-3  transition-transform  rounded-3xl text-lg  opacity-60 bg-[#053544]"
        >
          USA
        </button>
      </div>
      <div className="relative max-w-full mx-4 md:mx-20 top-10 bg-white">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
