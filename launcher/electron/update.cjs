"use strict";
// SECURITY HARDENING: Remote release checks, downloads and updater execution are disabled.
// The application must be updated only after a separately reviewed, trusted build.
function createUpdateController({ publish } = {}) {
  const state = Object.freeze({ status: "disabled" });
  if (typeof publish === "function") publish(state);
  return {
    getState: () => state,
    checkOnce: async () => state,
    checkNow: async () => state,
    beginInstall: async () => { throw new Error("Remote updates disabled by security policy"); },
    cancelInstall: () => {},
  };
}
module.exports = { createUpdateController };
