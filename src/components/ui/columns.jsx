
export const columns = [
  {
    accessorKey: "rank",
    header: "Rank",
    cell: ({ row }) => <div className="text-center">{row.getValue("rank")}</div>,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="text-center">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "score",
    header: "Score",
    cell: ({ row }) => <div className="text-center">{row.getValue("score")}</div>,
    
  },
];
