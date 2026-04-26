type AuditLevel = "INFO" | "WARN" | "ERROR";

export function logAuditEvent(eventName: string, level: AuditLevel, metadata: Record<string, unknown>) {
  const payload = {
    eventName,
    level,
    metadata,
    timestamp: new Date().toISOString()
  };

  console.log(JSON.stringify(payload));
}
