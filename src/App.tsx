import { useEffect, useState } from "react";
import type { Campaign } from "./types";
import CampaignForm from "./components/CampaignForm";
import CampaignTable from "./components/CampaignTable";
import "./App.css";

const STORAGE_KEY = "campaigns";

export default function App() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
  }, [campaigns]);

  const addCampaign = (campaign: Campaign) => {
    setCampaigns((prev) => [campaign, ...prev]);
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Campaign Management Dashboard</h1>
      <CampaignForm onAdd={addCampaign} />
      <CampaignTable campaigns={campaigns} onDelete={deleteCampaign} />
    </div>
  );
}
