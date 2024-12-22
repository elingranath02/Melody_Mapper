import React from "react";
import { columns } from "@/components/ui/columns";
import { DataTable } from "@/components/ui/data-table";
import { LeaderboardButton } from "../leaderboardButton";
export function LeaderboardView({
  data,
  onWorldButtonClicked,
  onUSAButtonClicked,
  onSwedenButtonClicked,
  disabledButton,
}) {
  function clickedSwedenACB() {
    onSwedenButtonClicked();
  }

  function clickedWorldACB() {
    onWorldButtonClicked();
  }

  function clickedUsaACB() {
    onUSAButtonClicked();
  }

  return (
    <div className="bg-[#226A81] min-h-screen">
      <div className="flex flex-col items-center">
        <h2 className="text-[65px] md:text-[75px] text-white baloo-2 mt-10">Leaderboard</h2>
        <div className="flex flex-row gap-1 md:gap-5 text-white font-bold">
          <LeaderboardButton
            disabled={disabledButton === "SWEDEN"}
            onClick={clickedSwedenACB}
            country={"SWEDEN"}
          />
          <LeaderboardButton
            disabled={disabledButton === "WORLD"}
            onClick={clickedWorldACB}
            country={"WORLD"}
          />
          <LeaderboardButton
            disabled={disabledButton === "USA"}
            onClick={clickedUsaACB}
            country={"USA"}
          />
        </div>
        <div className="w-full">
          <DataTable columns={columns} data={data} />
        </div>
      </div>
    </div>
  );
}
