"use client";

import { useEffect } from "react";
import {
  getClientPublicIp,
  getOrCreateVisitorState,
  sendTrackingEvent,
} from "./analyticsClient";

export default function VisitorTracker() {
  useEffect(() => {
    const { visitorId, isUnique } = getOrCreateVisitorState();

    getClientPublicIp()
      .then((clientPublicIp) => {
        sendTrackingEvent("/api/track/visit", {
          visitorId,
          isUnique,
          path: window.location.pathname,
          clientPublicIp,
        });
      })
      .catch(() => {
        sendTrackingEvent("/api/track/visit", {
          visitorId,
          isUnique,
          path: window.location.pathname,
        });
      });
  }, []);

  return null;
}
