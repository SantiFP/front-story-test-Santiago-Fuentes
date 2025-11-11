import { useState } from "react";
import type { Campaign } from "../types";

type Props = {
  onAdd: (campaign: Campaign) => void; // function to add a new campaign, passed from parent
};

export default function CampaignForm({ onAdd }: Props) {
  const [form, setForm] = useState({
    name: "",
    startDate: "",
    endDate: "",
    clicks: 0,
    cost: 0,
    revenue: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.startDate || !form.endDate) return;

    // Extra validation: endDate cannot be before startDate
    if (form.endDate < form.startDate) {
      alert("End Date cannot be earlier than Start Date");
      return;
    }

    onAdd({
      ...form,
      id: crypto.randomUUID(),
      clicks: Number(form.clicks),
      cost: Number(form.cost),
      revenue: Number(form.revenue),
    });

    setForm({
      name: "",
      startDate: "",
      endDate: "",
      clicks: 0,
      cost: 0,
      revenue: 0,
    });
  };

  return (
    <form className="campaign-form" onSubmit={handleSubmit}>
      <h2>Add Campaign</h2>

      <label htmlFor="name">Campaign Name</label>
      <input
        id="name"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Enter campaign name"
        required
      />

      <label htmlFor="startDate">Start Date</label>
      <input
        id="startDate"
        type="date"
        name="startDate"
        value={form.startDate}
        onChange={handleChange}
        required
      />

      <label htmlFor="endDate">End Date</label>
      <input
        id="endDate"
        type="date"
        name="endDate"
        value={form.endDate}
        onChange={handleChange}
        required
        min={form.startDate || undefined} // endDate cannot be before startDate
      />

      <label htmlFor="clicks">Clicks</label>
      <input
        id="clicks"
        type="number"
        name="clicks"
        value={form.clicks}
        onChange={handleChange}
        placeholder="Enter number of clicks"
        min={0}
        step={1}
      />

      <label htmlFor="cost">Cost</label>
      <input
        id="cost"
        type="number"
        name="cost"
        value={form.cost}
        onChange={handleChange}
        placeholder="Enter campaign cost"
        min={0}
        step={0.01}
      />

      <label htmlFor="revenue">Revenue</label>
      <input
        id="revenue"
        type="number"
        name="revenue"
        value={form.revenue}
        onChange={handleChange}
        placeholder="Enter campaign revenue"
        min={0}
        step={0.01}
      />

      <button type="submit">Add</button>
    </form>
  );
}
