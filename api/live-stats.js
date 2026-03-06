export default function handler(req, res) {
  res.status(200).json({
    agentsPaused: 3,
    callsWaiting: 6,
    agentsReady: 10,
    serviceLevel: 88
  });
}
