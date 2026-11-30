// Hand-entered match results: only needed when Netstand does not have a match yet, or is wrong.
// Netstand's own results (read by scripts/update_observed.py) are used otherwise; an entry here wins over them.
// Shape: { team: "laurierboom-gambiet-2", round: 1, us: 6.5, them: 1.5,
//          ours:   [{ knsb: "9129890", pts: 1, c: "black" }, ...]          // board order; pts = our points
//          theirs: [{ knsb: "5955026" } or { name: "Jos Jaarsveld", r: 1540 }, ...] }
const RESULTS = [
  // Entered by hand until Netstand has the match sheet. Add 'partial: true' for a match still being played (it then gives way to Netstand's result as soon as that is complete).
  { team: "laurierboom-gambiet-2", round: 3, us: 4.5, them: 3.5,
    ours: [
      { knsb: "9116998", pts: 1 }, { knsb: "9129890", pts: 1 }, { knsb: "9135775", pts: 1 }, { knsb: "8571563", pts: 0.5 },
      { knsb: "9029889", pts: 0 }, { knsb: "9141077", pts: 1 }, { knsb: "9140648", pts: 0 }, { knsb: "7990015", pts: 0 },
    ],
    theirs: [
      { knsb: "9111157" }, { knsb: "9056729" }, { knsb: "8588470" }, { knsb: "8396762" },
      { knsb: "7625332" }, { knsb: "7304649" }, { knsb: "8484256" }, { knsb: "9124126" },
    ] },
];
