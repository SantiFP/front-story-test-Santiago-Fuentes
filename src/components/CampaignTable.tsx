import { useState } from "react";
import type { Campaign } from "../types";

type Props = {
  campaigns: Campaign[]; // list of campaigns to show
  onDelete: (id: string) => void; // function to delete a campaign, passed from parent
};

export default function CampaignTable({ campaigns, onDelete }: Props) {
  // state to know which field to sort by
  const [sortField, setSortField] = useState<"name" | "date" | "profit">("name");
  // state for sort direction
  const [direction, setDirection] = useState<"asc" | "desc">("asc");

  // sort the campaigns based on sortField and direction
  const sorted = [...campaigns].sort((a, b) => {
    let res = 0;
    if (sortField === "name") res = a.name.localeCompare(b.name);
    else if (sortField === "date") res = a.startDate.localeCompare(b.startDate);
    else if (sortField === "profit") res = a.revenue - a.cost - (b.revenue - b.cost);
    return direction === "asc" ? res : -res;
  });

  // function to toggle sorting
  const toggleSort = (field: "name" | "date" | "profit") => {
    if (sortField === field) setDirection(direction === "asc" ? "desc" : "asc");
    else {
      setSortField(field);
      setDirection("asc"); // default to ascending when changing field
    }
  };

  return (
    <div className="campaign-table-container">
      {/* Sort buttons */}
      <div className="controls">
        <button onClick={() => toggleSort("name")}>Sort by Name</button>
        <button onClick={() => toggleSort("date")}>Sort by Date</button>
        <button onClick={() => toggleSort("profit")}>Sort by Profit</button>
      </div>

      {/* Campaigns table */}
      <table className="campaign-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Start</th>
            <th>End</th>
            <th>Clicks</th>
            <th>Cost</th>
            <th>Revenue</th>
            <th>Profit</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.startDate}</td>
              <td>{c.endDate}</td>
              <td>{c.clicks}</td>
              <td>${c.cost}</td>
              <td>${c.revenue}</td>
              <td>${(c.revenue - c.cost).toFixed(2)}</td>
              {/* Delete button */}
              <td>
                <button className="delete-btn" onClick={() => onDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {/* Empty state */}
          {campaigns.length === 0 && (
            <tr>
              <td colSpan={8} style={{ textAlign: "center" }}>
                No campaigns yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
