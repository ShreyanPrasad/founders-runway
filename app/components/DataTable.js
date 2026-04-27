import React from "react";

export function DataTable({ columns, data }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-white/5 shadow-inner">
      <table className="w-full text-left text-sm text-neutral-300 border-collapse">
        <thead className="bg-[#111827] text-xs uppercase tracking-wider text-neutral-400 border-b border-white/10 sticky top-0">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="px-6 py-4 font-semibold whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 bg-[#0a0e17]/50 backdrop-blur-sm">
          {data.map((row, rowIndex) => (
            <tr 
              key={rowIndex} 
              className="hover:bg-white/5 transition-colors duration-200 group"
            >
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="px-6 py-4 whitespace-nowrap group-hover:text-white transition-colors">
                  {col.cell ? col.cell(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
