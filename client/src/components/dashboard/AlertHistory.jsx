import { useEffect, useState } from "react";
import { getAlertHistory } from "../../services/alertService";
import TimelineItem from "../common/TimelineItem";

function AlertHistory() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const data = await getAlertHistory();
        setAlerts(data.slice(0, 6));
      } catch (error) {
        console.error(error);
      }
    };

    loadAlerts();
  }, []);

  return (
    <div className="space-y-3">
      {alerts.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-white/10 bg-white/6 p-8 text-sm text-[var(--text-secondary)]">No recent alerts yet.</div>
      ) : (
        alerts.map((alert) => (
          <TimelineItem
            key={alert._id}
            title="SOS Alert"
            meta={`${new Date(alert.createdAt).toLocaleString()} · ${alert.status || "Sent"}`}
            description={`Location shared with your emergency contacts. Telegram status: ${alert.telegramSent ? "notified" : "pending"}.`}
            tone={alert.status === "Sent" ? "success" : "danger"}
          />
        ))
      )}
    </div>
  );
}

export default AlertHistory;
