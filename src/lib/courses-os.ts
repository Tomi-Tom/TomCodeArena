import type { Challenge } from "./challenges";

export const osChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1-2: Process States & State Transitions
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-process-states",
    title: "Identify Process States",
    difficulty: "1-beginner",
    category: "Operating Systems",
    description:
      "Given a list of process events, return the final state of each process. States are: 'new', 'ready', 'running', 'waiting', 'terminated'. Events: 'admit' (new->ready), 'dispatch' (ready->running), 'interrupt' (running->ready), 'io_wait' (running->waiting), 'io_done' (waiting->ready), 'exit' (running->terminated). Each process starts in 'new'. Return an object mapping process id to its final state.",
    examples: [
      'processStates([["P1","admit"],["P1","dispatch"],["P1","exit"]]) => {"P1":"terminated"}',
      'processStates([["P1","admit"],["P1","dispatch"],["P1","io_wait"]]) => {"P1":"waiting"}',
    ],
    constraints: [
      "Events are always valid transitions",
      "1 <= events.length <= 100",
    ],
    functionName: "processStates",
    starterCode: `function processStates(events) {\n  // Track each process through its state transitions\n}`,
    testCases: [
      {
        input: [
          [["P1", "admit"], ["P1", "dispatch"], ["P1", "exit"]],
        ],
        expected: { P1: "terminated" },
        label: "Single process to termination",
      },
      {
        input: [
          [["P1", "admit"], ["P2", "admit"], ["P1", "dispatch"], ["P1", "io_wait"], ["P2", "dispatch"]],
        ],
        expected: { P1: "waiting", P2: "running" },
        label: "Two processes, one waiting",
      },
      {
        input: [
          [["P1", "admit"], ["P1", "dispatch"], ["P1", "interrupt"], ["P1", "dispatch"], ["P1", "exit"]],
        ],
        expected: { P1: "terminated" },
        label: "Process with interrupt then exit",
      },
    ],
    solution: `function processStates(events) {
  const transitions = {
    new: { admit: "ready" },
    ready: { dispatch: "running" },
    running: { interrupt: "ready", io_wait: "waiting", exit: "terminated" },
    waiting: { io_done: "ready" },
  };
  const states = {};
  for (const [pid, event] of events) {
    if (!states[pid]) states[pid] = "new";
    states[pid] = transitions[states[pid]][event];
  }
  return states;
}`,
  },
  {
    id: "os-state-transition-valid",
    title: "Validate State Transitions",
    difficulty: "1-beginner",
    category: "Operating Systems",
    description:
      "Given a sequence of state transitions for a single process, return true if every transition is valid according to the 5-state process model. Valid transitions: new->ready, ready->running, running->ready, running->waiting, running->terminated, waiting->ready.",
    examples: [
      'validTransitions(["new","ready","running","terminated"]) => true',
      'validTransitions(["new","running"]) => false',
    ],
    constraints: [
      "2 <= states.length <= 50",
      "States are always one of the 5 valid state names",
    ],
    functionName: "validTransitions",
    starterCode: `function validTransitions(states) {\n  // Check if each consecutive pair is a valid transition\n}`,
    testCases: [
      {
        input: [["new", "ready", "running", "terminated"]],
        expected: true,
        label: "Simple valid path",
      },
      {
        input: [["new", "running"]],
        expected: false,
        label: "Invalid: new to running",
      },
      {
        input: [["new", "ready", "running", "waiting", "ready", "running", "terminated"]],
        expected: true,
        label: "Valid path with I/O wait",
      },
      {
        input: [["new", "ready", "running", "ready", "running", "waiting", "terminated"]],
        expected: false,
        label: "Invalid: waiting to terminated",
      },
    ],
    solution: `function validTransitions(states) {
  const valid = new Set(["new->ready","ready->running","running->ready","running->waiting","running->terminated","waiting->ready"]);
  for (let i = 0; i < states.length - 1; i++) {
    if (!valid.has(states[i] + "->" + states[i + 1])) return false;
  }
  return true;
}`,
  },
  {
    id: "os-count-transitions",
    title: "Count State Transitions",
    difficulty: "2-novice",
    category: "Operating Systems",
    description:
      "Given a list of events for multiple processes, count how many times each type of state transition occurs across all processes. Return an object mapping transition strings (e.g. 'new->ready') to their count.",
    examples: [
      'countTransitions([["P1","admit"],["P2","admit"],["P1","dispatch"]]) => {"new->ready":2,"ready->running":1}',
    ],
    constraints: [
      "All events are valid",
      "1 <= events.length <= 200",
    ],
    functionName: "countTransitions",
    starterCode: `function countTransitions(events) {\n  // Track states and count each transition type\n}`,
    testCases: [
      {
        input: [
          [["P1", "admit"], ["P2", "admit"], ["P1", "dispatch"]],
        ],
        expected: { "new->ready": 2, "ready->running": 1 },
        label: "Basic transitions",
      },
      {
        input: [
          [["P1", "admit"], ["P1", "dispatch"], ["P1", "interrupt"], ["P1", "dispatch"], ["P1", "exit"]],
        ],
        expected: { "new->ready": 1, "ready->running": 2, "running->ready": 1, "running->terminated": 1 },
        label: "Multiple transitions for one process",
      },
    ],
    solution: `function countTransitions(events) {
  const trans = { admit: ["new","ready"], dispatch: ["ready","running"], interrupt: ["running","ready"], io_wait: ["running","waiting"], io_done: ["waiting","ready"], exit: ["running","terminated"] };
  const states = {};
  const counts = {};
  for (const [pid, event] of events) {
    if (!states[pid]) states[pid] = "new";
    const key = states[pid] + "->" + trans[event][1];
    counts[key] = (counts[key] || 0) + 1;
    states[pid] = trans[event][1];
  }
  return counts;
}`,
  },
  {
    id: "os-process-lifecycle",
    title: "Process Lifecycle Duration",
    difficulty: "2-novice",
    category: "Operating Systems",
    description:
      "Each event has a timestamp. Given events as [pid, event, time], compute the total time each process spent in each state. Return an object mapping pid to an object of state durations. Only include states the process actually entered.",
    examples: [
      'lifecycleDuration([["P1","admit",0],["P1","dispatch",3],["P1","exit",7]]) => {"P1":{"ready":3,"running":4}}',
    ],
    constraints: [
      "Times are non-negative integers in ascending order",
      "All transitions are valid",
    ],
    functionName: "lifecycleDuration",
    starterCode: `function lifecycleDuration(events) {\n  // Track time spent in each state per process\n}`,
    testCases: [
      {
        input: [
          [["P1", "admit", 0], ["P1", "dispatch", 3], ["P1", "exit", 7]],
        ],
        expected: { P1: { ready: 3, running: 4 } },
        label: "Simple lifecycle",
      },
      {
        input: [
          [["P1", "admit", 0], ["P1", "dispatch", 2], ["P1", "io_wait", 5], ["P1", "io_done", 10], ["P1", "dispatch", 12], ["P1", "exit", 15]],
        ],
        expected: { P1: { ready: 4, running: 6, waiting: 5 } },
        label: "Lifecycle with I/O wait",
      },
    ],
    solution: `function lifecycleDuration(events) {
  const trans = { admit:"ready", dispatch:"running", interrupt:"ready", io_wait:"waiting", io_done:"ready", exit:"terminated" };
  const stateMap = {};
  const enterTime = {};
  const result = {};
  for (const [pid, event, time] of events) {
    if (!stateMap[pid]) { stateMap[pid] = "new"; result[pid] = {}; }
    const oldState = stateMap[pid];
    const newState = trans[event];
    if (oldState !== "new" && enterTime[pid] !== undefined) {
      result[pid][oldState] = (result[pid][oldState] || 0) + (time - enterTime[pid]);
    }
    stateMap[pid] = newState;
    enterTime[pid] = time;
  }
  for (const pid in result) {
    if (Object.keys(result[pid]).length === 0) delete result[pid];
  }
  return result;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 3-4: Process Scheduling (FCFS, SJF, SRTF)
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-fcfs-scheduling",
    title: "FCFS Scheduling",
    difficulty: "3-basic",
    category: "Operating Systems",
    description:
      "Implement First-Come-First-Served scheduling. Given processes as [[pid, arrivalTime, burstTime], ...], return the execution order as an array of pids. Processes are served in order of arrival. If two arrive at the same time, use the one with the smaller pid string.",
    examples: [
      'fcfs([["P1",0,5],["P2",1,3],["P3",2,4]]) => ["P1","P2","P3"]',
    ],
    constraints: [
      "1 <= processes.length <= 20",
      "0 <= arrivalTime <= 100",
      "1 <= burstTime <= 50",
    ],
    functionName: "fcfs",
    starterCode: `function fcfs(processes) {\n  // Sort by arrival time and return execution order\n}`,
    testCases: [
      {
        input: [[["P1", 0, 5], ["P2", 1, 3], ["P3", 2, 4]]],
        expected: ["P1", "P2", "P3"],
        label: "Sequential arrivals",
      },
      {
        input: [[["P3", 0, 2], ["P1", 0, 4], ["P2", 0, 3]]],
        expected: ["P1", "P2", "P3"],
        label: "Same arrival, sort by pid",
      },
      {
        input: [[["P2", 3, 1], ["P1", 0, 6]]],
        expected: ["P1", "P2"],
        label: "Two processes",
      },
    ],
    solution: `function fcfs(processes) {
  return processes
    .slice()
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
    .map(p => p[0]);
}`,
  },
  {
    id: "os-fcfs-waiting-time",
    title: "FCFS Waiting & Turnaround Time",
    difficulty: "3-basic",
    category: "Operating Systems",
    description:
      "Given processes as [[pid, arrivalTime, burstTime], ...], compute the average waiting time and average turnaround time under FCFS scheduling. Return [avgWaiting, avgTurnaround] rounded to 2 decimal places. Waiting = start - arrival. Turnaround = completion - arrival.",
    examples: [
      'fcfsMetrics([["P1",0,5],["P2",1,3],["P3",2,4]]) => [2.33, 6.33]',
    ],
    constraints: [
      "1 <= processes.length <= 20",
    ],
    functionName: "fcfsMetrics",
    starterCode: `function fcfsMetrics(processes) {\n  // Calculate avg waiting and turnaround times for FCFS\n}`,
    testCases: [
      {
        input: [[["P1", 0, 5], ["P2", 1, 3], ["P3", 2, 4]]],
        expected: [2.33, 6.33],
        label: "Three processes",
      },
      {
        input: [[["P1", 0, 3], ["P2", 3, 5]]],
        expected: [0, 4],
        label: "No overlap",
      },
      {
        input: [[["P1", 0, 10], ["P2", 2, 1], ["P3", 3, 2]]],
        expected: [5, 9.33],
        label: "Long first process",
      },
    ],
    solution: `function fcfsMetrics(processes) {
  const sorted = processes.slice().sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]));
  let time = 0, totalWait = 0, totalTurn = 0;
  for (const [pid, arr, burst] of sorted) {
    if (time < arr) time = arr;
    const wait = time - arr;
    const turn = wait + burst;
    totalWait += wait;
    totalTurn += turn;
    time += burst;
  }
  const n = sorted.length;
  return [Math.round(totalWait / n * 100) / 100, Math.round(totalTurn / n * 100) / 100];
}`,
  },
  {
    id: "os-sjf-nonpreemptive",
    title: "SJF Non-Preemptive Scheduling",
    difficulty: "4-easy",
    category: "Operating Systems",
    description:
      "Implement Shortest Job First (non-preemptive). Given [[pid, arrivalTime, burstTime], ...], return the execution order. At each scheduling decision, pick the arrived process with the shortest burst. Ties broken by earlier arrival, then by pid.",
    examples: [
      'sjf([["P1",0,6],["P2",1,2],["P3",2,8],["P4",3,3]]) => ["P1","P2","P4","P3"]',
    ],
    constraints: [
      "1 <= processes.length <= 20",
    ],
    functionName: "sjf",
    starterCode: `function sjf(processes) {\n  // SJF non-preemptive scheduling\n}`,
    testCases: [
      {
        input: [[["P1", 0, 6], ["P2", 1, 2], ["P3", 2, 8], ["P4", 3, 3]]],
        expected: ["P1", "P2", "P4", "P3"],
        label: "Standard SJF",
      },
      {
        input: [[["P1", 0, 3], ["P2", 0, 1], ["P3", 0, 2]]],
        expected: ["P2", "P3", "P1"],
        label: "All arrive at 0",
      },
      {
        input: [[["P1", 0, 5], ["P2", 10, 2]]],
        expected: ["P1", "P2"],
        label: "Gap between arrivals",
      },
    ],
    solution: `function sjf(processes) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, burst, done: false }));
  const order = [];
  let time = 0, completed = 0;
  while (completed < procs.length) {
    const avail = procs.filter(p => !p.done && p.arr <= time);
    if (avail.length === 0) { time = Math.min(...procs.filter(p => !p.done).map(p => p.arr)); continue; }
    avail.sort((a, b) => a.burst - b.burst || a.arr - b.arr || a.id.localeCompare(b.id));
    const pick = avail[0];
    order.push(pick.id);
    time += pick.burst;
    pick.done = true;
    completed++;
  }
  return order;
}`,
  },
  {
    id: "os-gantt-chart",
    title: "Gantt Chart Simulation",
    difficulty: "4-easy",
    category: "Operating Systems",
    description:
      "Given processes [[pid, arrivalTime, burstTime], ...] and a scheduling policy ('fcfs' or 'sjf'), generate a Gantt chart as an array of [pid, startTime, endTime] entries. Use non-preemptive scheduling. If CPU is idle, add ['idle', start, end].",
    examples: [
      `ganttChart([["P1",0,3],["P2",5,2]], "fcfs") => [["P1",0,3],["idle",3,5],["P2",5,7]]`,
    ],
    constraints: [
      "1 <= processes.length <= 15",
      "Policy is 'fcfs' or 'sjf'",
    ],
    functionName: "ganttChart",
    starterCode: `function ganttChart(processes, policy) {\n  // Build Gantt chart entries with idle periods\n}`,
    testCases: [
      {
        input: [[["P1", 0, 3], ["P2", 5, 2]], "fcfs"],
        expected: [["P1", 0, 3], ["idle", 3, 5], ["P2", 5, 7]],
        label: "FCFS with idle gap",
      },
      {
        input: [[["P1", 0, 4], ["P2", 1, 2], ["P3", 2, 1]], "sjf"],
        expected: [["P1", 0, 4], ["P3", 4, 5], ["P2", 5, 7]],
        label: "SJF no idle",
      },
      {
        input: [[["P1", 0, 2], ["P2", 0, 3]], "fcfs"],
        expected: [["P1", 0, 2], ["P2", 2, 5]],
        label: "FCFS same arrival",
      },
    ],
    solution: `function ganttChart(processes, policy) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, burst, done: false }));
  const chart = [];
  let time = 0, completed = 0;
  while (completed < procs.length) {
    const avail = procs.filter(p => !p.done && p.arr <= time);
    if (avail.length === 0) {
      const next = Math.min(...procs.filter(p => !p.done).map(p => p.arr));
      chart.push(["idle", time, next]);
      time = next;
      continue;
    }
    if (policy === "sjf") avail.sort((a, b) => a.burst - b.burst || a.arr - b.arr || a.id.localeCompare(b.id));
    else avail.sort((a, b) => a.arr - b.arr || a.id.localeCompare(b.id));
    const pick = avail[0];
    chart.push([pick.id, time, time + pick.burst]);
    time += pick.burst;
    pick.done = true;
    completed++;
  }
  return chart;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-6: Priority Scheduling, Round Robin, MLFQ
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-priority-scheduling",
    title: "Priority Scheduling (Non-Preemptive)",
    difficulty: "5-elementary",
    category: "Operating Systems",
    description:
      "Given processes [[pid, arrivalTime, burstTime, priority], ...], schedule using non-preemptive priority scheduling. Lower priority number = higher priority. Return execution order as array of pids. Ties broken by arrival then pid.",
    examples: [
      'prioritySchedule([["P1",0,5,3],["P2",1,3,1],["P3",2,4,2]]) => ["P1","P2","P3"]',
    ],
    constraints: [
      "1 <= processes.length <= 20",
      "1 <= priority <= 10",
    ],
    functionName: "prioritySchedule",
    starterCode: `function prioritySchedule(processes) {\n  // Non-preemptive priority scheduling\n}`,
    testCases: [
      {
        input: [[["P1", 0, 5, 3], ["P2", 1, 3, 1], ["P3", 2, 4, 2]]],
        expected: ["P1", "P2", "P3"],
        label: "P1 runs first (already running)",
      },
      {
        input: [[["P1", 0, 2, 3], ["P2", 0, 3, 1], ["P3", 0, 1, 2]]],
        expected: ["P2", "P3", "P1"],
        label: "All arrive at 0, priority order",
      },
      {
        input: [[["P1", 0, 4, 2], ["P2", 1, 2, 1], ["P3", 1, 3, 1]]],
        expected: ["P1", "P2", "P3"],
        label: "Tie-breaking by arrival then pid",
      },
    ],
    solution: `function prioritySchedule(processes) {
  const procs = processes.map(([id, arr, burst, pri]) => ({ id, arr, burst, pri, done: false }));
  const order = [];
  let time = 0, completed = 0;
  while (completed < procs.length) {
    const avail = procs.filter(p => !p.done && p.arr <= time);
    if (avail.length === 0) { time = Math.min(...procs.filter(p => !p.done).map(p => p.arr)); continue; }
    avail.sort((a, b) => a.pri - b.pri || a.arr - b.arr || a.id.localeCompare(b.id));
    const pick = avail[0];
    order.push(pick.id);
    time += pick.burst;
    pick.done = true;
    completed++;
  }
  return order;
}`,
  },
  {
    id: "os-round-robin",
    title: "Round Robin Scheduling",
    difficulty: "5-elementary",
    category: "Operating Systems",
    description:
      "Implement Round Robin scheduling with a given time quantum. Given processes [[pid, arrivalTime, burstTime], ...] and quantum, return the Gantt chart as [[pid, start, end], ...]. Processes arriving at the current time are added to the queue before the current process is re-queued. Sort initial same-arrival processes by pid.",
    examples: [
      'roundRobin([["P1",0,5],["P2",1,3]], 2) => [["P1",0,2],["P2",2,4],["P1",4,6],["P2",6,7],["P1",7,8]]',
    ],
    constraints: [
      "1 <= quantum <= 10",
      "1 <= processes.length <= 10",
    ],
    functionName: "roundRobin",
    starterCode: `function roundRobin(processes, quantum) {\n  // Simulate Round Robin and return Gantt chart\n}`,
    testCases: [
      {
        input: [[["P1", 0, 5], ["P2", 1, 3]], 2],
        expected: [["P1", 0, 2], ["P2", 2, 4], ["P1", 4, 6], ["P2", 6, 7], ["P1", 7, 8]],
        label: "Quantum 2 basic",
      },
      {
        input: [[["P1", 0, 3], ["P2", 0, 3]], 3],
        expected: [["P1", 0, 3], ["P2", 3, 6]],
        label: "Quantum equals burst",
      },
      {
        input: [[["P1", 0, 4]], 2],
        expected: [["P1", 0, 2], ["P1", 2, 4]],
        label: "Single process, two quanta",
      },
    ],
    solution: `function roundRobin(processes, quantum) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, rem: burst })).sort((a, b) => a.arr - b.arr || a.id.localeCompare(b.id));
  const queue = [];
  const chart = [];
  let time = 0, idx = 0;
  // Add initially available
  while (idx < procs.length && procs[idx].arr <= time) { queue.push(procs[idx]); idx++; }
  while (queue.length > 0 || idx < procs.length) {
    if (queue.length === 0) { time = procs[idx].arr; while (idx < procs.length && procs[idx].arr <= time) { queue.push(procs[idx]); idx++; } }
    const p = queue.shift();
    const run = Math.min(quantum, p.rem);
    chart.push([p.id, time, time + run]);
    time += run;
    p.rem -= run;
    while (idx < procs.length && procs[idx].arr <= time) { queue.push(procs[idx]); idx++; }
    if (p.rem > 0) queue.push(p);
  }
  return chart;
}`,
  },
  {
    id: "os-rr-metrics",
    title: "Round Robin Metrics",
    difficulty: "6-intermediate-low",
    category: "Operating Systems",
    description:
      "Given processes [[pid, arrivalTime, burstTime], ...] and quantum, compute average waiting time and average turnaround time under Round Robin. Return [avgWaiting, avgTurnaround] rounded to 2 decimal places.",
    examples: [
      'rrMetrics([["P1",0,5],["P2",1,3],["P3",2,1]], 2) => [2.67, 5.67]',
    ],
    constraints: [
      "1 <= quantum <= 10",
      "1 <= processes.length <= 10",
    ],
    functionName: "rrMetrics",
    starterCode: `function rrMetrics(processes, quantum) {\n  // Simulate RR and compute avg waiting & turnaround\n}`,
    testCases: [
      {
        input: [[["P1", 0, 5], ["P2", 1, 3], ["P3", 2, 1]], 2],
        expected: [2.67, 5.67],
        label: "Three processes, quantum 2",
      },
      {
        input: [[["P1", 0, 4], ["P2", 0, 4]], 2],
        expected: [4, 6],
        label: "Two equal processes",
      },
    ],
    solution: `function rrMetrics(processes, quantum) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, burst, rem: burst })).sort((a, b) => a.arr - b.arr || a.id.localeCompare(b.id));
  const queue = [];
  let time = 0, idx = 0;
  const completion = {};
  while (idx < procs.length && procs[idx].arr <= time) { queue.push(procs[idx]); idx++; }
  while (queue.length > 0 || idx < procs.length) {
    if (queue.length === 0) { time = procs[idx].arr; while (idx < procs.length && procs[idx].arr <= time) { queue.push(procs[idx]); idx++; } }
    const p = queue.shift();
    const run = Math.min(quantum, p.rem);
    time += run;
    p.rem -= run;
    while (idx < procs.length && procs[idx].arr <= time) { queue.push(procs[idx]); idx++; }
    if (p.rem > 0) queue.push(p);
    else completion[p.id] = time;
  }
  let tw = 0, tt = 0;
  for (const p of procs) {
    const turn = completion[p.id] - p.arr;
    const wait = turn - p.burst;
    tw += wait;
    tt += turn;
  }
  const n = procs.length;
  return [Math.round(tw / n * 100) / 100, Math.round(tt / n * 100) / 100];
}`,
  },
  {
    id: "os-mlfq",
    title: "Multilevel Feedback Queue",
    difficulty: "6-intermediate-low",
    category: "Operating Systems",
    description:
      "Simulate a 3-level feedback queue. Queue 0 (highest priority) has quantum 2, Queue 1 has quantum 4, Queue 2 uses FCFS. A process starts in Queue 0. If it doesn't finish its quantum, it moves to the next lower queue. Given [[pid, arrivalTime, burstTime], ...], return the execution order as [pid, ...] (each pid appears each time it gets the CPU).",
    examples: [
      'mlfq([["P1",0,9],["P2",1,4]]) => ["P1","P2","P1","P2","P1"]',
    ],
    constraints: [
      "1 <= processes.length <= 8",
      "Queue levels: 0(q=2), 1(q=4), 2(FCFS)",
    ],
    functionName: "mlfq",
    starterCode: `function mlfq(processes) {\n  // 3-level feedback queue simulation\n}`,
    testCases: [
      {
        input: [[["P1", 0, 9], ["P2", 1, 4]]],
        expected: ["P1", "P2", "P1", "P2", "P1"],
        label: "Two processes, feedback demo",
      },
      {
        input: [[["P1", 0, 1]]],
        expected: ["P1"],
        label: "Single short process",
      },
      {
        input: [[["P1", 0, 3], ["P2", 0, 3]]],
        expected: ["P1", "P2", "P1", "P2"],
        label: "Two processes demoted to Q1",
      },
    ],
    solution: `function mlfq(processes) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, rem: burst, q: 0 })).sort((a, b) => a.arr - b.arr || a.id.localeCompare(b.id));
  const queues = [[], [], []];
  const quanta = [2, 4, Infinity];
  const order = [];
  let time = 0, idx = 0;
  const addArrivals = () => { while (idx < procs.length && procs[idx].arr <= time) { queues[0].push(procs[idx]); idx++; } };
  addArrivals();
  while (queues[0].length || queues[1].length || queues[2].length || idx < procs.length) {
    let p = null, qi = -1;
    for (let i = 0; i < 3; i++) { if (queues[i].length) { p = queues[i].shift(); qi = i; break; } }
    if (!p) { time = procs[idx].arr; addArrivals(); continue; }
    const run = Math.min(quanta[qi], p.rem);
    order.push(p.id);
    time += run;
    p.rem -= run;
    addArrivals();
    if (p.rem > 0) {
      const nq = Math.min(qi + 1, 2);
      p.q = nq;
      queues[nq].push(p);
    }
  }
  return order;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-6 (continued): SRTF
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-srtf",
    title: "SRTF Preemptive Scheduling",
    difficulty: "6-intermediate-low",
    category: "Operating Systems",
    description:
      "Implement Shortest Remaining Time First (preemptive SJF). Given [[pid, arrivalTime, burstTime], ...], return a Gantt chart [[pid, start, end], ...]. Merge consecutive entries for the same process.",
    examples: [
      'srtf([["P1",0,7],["P2",2,4],["P3",4,1],["P4",5,4]]) => [["P1",0,2],["P2",2,4],["P3",4,5],["P2",5,7],["P4",7,11],["P1",11,16]]',
    ],
    constraints: [
      "1 <= processes.length <= 10",
    ],
    functionName: "srtf",
    starterCode: `function srtf(processes) {\n  // Preemptive shortest remaining time first\n}`,
    testCases: [
      {
        input: [[["P1", 0, 7], ["P2", 2, 4], ["P3", 4, 1], ["P4", 5, 4]]],
        expected: [["P1", 0, 2], ["P2", 2, 4], ["P3", 4, 5], ["P2", 5, 7], ["P4", 7, 11], ["P1", 11, 16]],
        label: "Classic SRTF example",
      },
      {
        input: [[["P1", 0, 3], ["P2", 1, 1]]],
        expected: [["P1", 0, 1], ["P2", 1, 2], ["P1", 2, 4]],
        label: "Preemption then resume",
      },
    ],
    solution: `function srtf(processes) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, rem: burst }));
  const chart = [];
  let time = 0, completed = 0, n = procs.length;
  while (completed < n) {
    const avail = procs.filter(p => p.arr <= time && p.rem > 0);
    if (avail.length === 0) { time = Math.min(...procs.filter(p => p.rem > 0).map(p => p.arr)); continue; }
    avail.sort((a, b) => a.rem - b.rem || a.arr - b.arr || a.id.localeCompare(b.id));
    const pick = avail[0];
    const nextArr = procs.filter(p => p.arr > time && p.rem > 0).map(p => p.arr);
    const runUntil = nextArr.length ? Math.min(time + pick.rem, Math.min(...nextArr)) : time + pick.rem;
    if (chart.length && chart[chart.length - 1][0] === pick.id) {
      chart[chart.length - 1][2] = runUntil;
    } else {
      chart.push([pick.id, time, runUntil]);
    }
    pick.rem -= (runUntil - time);
    time = runUntil;
    if (pick.rem === 0) completed++;
  }
  return chart;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 7-8: Mutex/Semaphore, Producer-Consumer, etc.
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-mutex-simulation",
    title: "Mutex Lock Simulation",
    difficulty: "7-intermediate",
    category: "Operating Systems",
    description:
      "Simulate a mutex lock. Given operations [[thread, action], ...] where action is 'lock', 'unlock', or 'trylock', simulate the mutex. 'lock' blocks if locked (add to wait queue), 'unlock' releases and grants to next waiting thread, 'trylock' returns true if acquired, false if already locked. Return results for trylock operations and the final wait queue. Return { results: boolean[], waitQueue: string[] }.",
    examples: [
      'mutexSim([["T1","lock"],["T2","trylock"],["T1","unlock"],["T2","trylock"]]) => { results: [false, true], waitQueue: [] }',
    ],
    constraints: [
      "Actions are always valid (no double-unlock, etc.)",
    ],
    functionName: "mutexSim",
    starterCode: `function mutexSim(operations) {\n  // Simulate mutex with lock, unlock, trylock\n}`,
    testCases: [
      {
        input: [[["T1", "lock"], ["T2", "trylock"], ["T1", "unlock"], ["T2", "trylock"]]],
        expected: { results: [false, true], waitQueue: [] },
        label: "Trylock success and failure",
      },
      {
        input: [[["T1", "lock"], ["T2", "lock"], ["T3", "lock"], ["T1", "unlock"]]],
        expected: { results: [], waitQueue: ["T3"] },
        label: "Wait queue with pending threads",
      },
      {
        input: [[["T1", "lock"], ["T1", "unlock"]]],
        expected: { results: [], waitQueue: [] },
        label: "Simple lock/unlock",
      },
    ],
    solution: `function mutexSim(operations) {
  let locked = false, owner = null;
  const waitQueue = [];
  const results = [];
  for (const [thread, action] of operations) {
    if (action === "lock") {
      if (!locked) { locked = true; owner = thread; }
      else { waitQueue.push(thread); }
    } else if (action === "unlock") {
      if (waitQueue.length) { owner = waitQueue.shift(); }
      else { locked = false; owner = null; }
    } else if (action === "trylock") {
      if (!locked) { locked = true; owner = thread; results.push(true); }
      else { results.push(false); }
    }
  }
  return { results, waitQueue };
}`,
  },
  {
    id: "os-semaphore-simulation",
    title: "Counting Semaphore Simulation",
    difficulty: "7-intermediate",
    category: "Operating Systems",
    description:
      "Simulate a counting semaphore initialized with value n. Operations are [[thread, action], ...] where action is 'wait' (P/down) or 'signal' (V/up). 'wait' decrements; if value < 0, thread blocks. 'signal' increments; if value <= 0, unblock next waiting thread. Return { value: number, blocked: string[] } after all operations.",
    examples: [
      'semaphoreSim(1, [["T1","wait"],["T2","wait"],["T1","signal"]]) => { value: 0, blocked: [] }',
    ],
    constraints: [
      "0 <= initial value <= 10",
    ],
    functionName: "semaphoreSim",
    starterCode: `function semaphoreSim(initVal, operations) {\n  // Simulate counting semaphore\n}`,
    testCases: [
      {
        input: [1, [["T1", "wait"], ["T2", "wait"], ["T1", "signal"]]],
        expected: { value: 0, blocked: [] },
        label: "Semaphore(1) with signal unblocking",
      },
      {
        input: [2, [["T1", "wait"], ["T2", "wait"], ["T3", "wait"]]],
        expected: { value: -1, blocked: ["T3"] },
        label: "Semaphore(2) overflow",
      },
      {
        input: [0, [["T1", "wait"], ["T2", "wait"], ["T3", "signal"], ["T3", "signal"]]],
        expected: { value: 0, blocked: [] },
        label: "Start at 0, two waits then two signals",
      },
    ],
    solution: `function semaphoreSim(initVal, operations) {
  let value = initVal;
  const blocked = [];
  for (const [thread, action] of operations) {
    if (action === "wait") {
      value--;
      if (value < 0) blocked.push(thread);
    } else {
      value++;
      if (value <= 0) blocked.shift();
    }
  }
  return { value, blocked };
}`,
  },
  {
    id: "os-producer-consumer",
    title: "Producer-Consumer Simulation",
    difficulty: "8-intermediate-high",
    category: "Operating Systems",
    description:
      "Simulate a bounded buffer of size n. Operations are [[actor, action, item?], ...] where action is 'produce' (add item to buffer) or 'consume' (remove oldest item). If buffer is full on produce or empty on consume, the operation is 'blocked' and skipped. Return { buffer: any[], produced: number, consumed: number, blocked: number }.",
    examples: [
      'prodCons(2, [["P1","produce",1],["P1","produce",2],["P1","produce",3],["C1","consume"]]) => { buffer: [2], produced: 2, consumed: 1, blocked: 1 }',
    ],
    constraints: [
      "1 <= bufferSize <= 10",
    ],
    functionName: "prodCons",
    starterCode: `function prodCons(bufferSize, operations) {\n  // Bounded buffer producer-consumer\n}`,
    testCases: [
      {
        input: [2, [["P1", "produce", 1], ["P1", "produce", 2], ["P1", "produce", 3], ["C1", "consume"]]],
        expected: { buffer: [2], produced: 2, consumed: 1, blocked: 1 },
        label: "Buffer overflow blocked",
      },
      {
        input: [3, [["C1", "consume"], ["P1", "produce", "a"], ["P1", "produce", "b"], ["C1", "consume"], ["C1", "consume"]]],
        expected: { buffer: [], produced: 2, consumed: 1, blocked: 2 },
        label: "Consume from empty blocked",
      },
    ],
    solution: `function prodCons(bufferSize, operations) {
  const buffer = [];
  let produced = 0, consumed = 0, blocked = 0;
  for (const op of operations) {
    const [actor, action, item] = op;
    if (action === "produce") {
      if (buffer.length >= bufferSize) { blocked++; }
      else { buffer.push(item); produced++; }
    } else {
      if (buffer.length === 0) { blocked++; }
      else { buffer.shift(); consumed++; }
    }
  }
  return { buffer, produced, consumed, blocked };
}`,
  },
  {
    id: "os-readers-writers",
    title: "Readers-Writers Simulation",
    difficulty: "8-intermediate-high",
    category: "Operating Systems",
    description:
      "Simulate the readers-writers problem (readers preference). Operations: [[thread, action], ...] where action is 'read_start', 'read_end', 'write_start', 'write_end'. A writer needs exclusive access. Multiple readers can read simultaneously. If a writer is active, new readers/writers are blocked. If any reader is active, writers are blocked. Return { activeReaders: number, activeWriter: string|null, blockedReaders: string[], blockedWriters: string[] }.",
    examples: [
      'readersWriters([["R1","read_start"],["W1","write_start"],["R2","read_start"]]) => { activeReaders: 2, activeWriter: null, blockedWriters: ["W1"] }',
    ],
    constraints: [
      "Operations are in valid order per thread",
    ],
    functionName: "readersWriters",
    starterCode: `function readersWriters(operations) {\n  // Simulate readers-writers with readers preference\n}`,
    testCases: [
      {
        input: [[["R1", "read_start"], ["W1", "write_start"], ["R2", "read_start"]]],
        expected: { activeReaders: 2, activeWriter: null, blockedReaders: [], blockedWriters: ["W1"] },
        label: "Readers preference blocks writer",
      },
      {
        input: [[["W1", "write_start"], ["R1", "read_start"], ["W1", "write_end"]]],
        expected: { activeReaders: 1, activeWriter: null, blockedReaders: [], blockedWriters: [] },
        label: "Writer finishes, reader unblocked",
      },
      {
        input: [[["W1", "write_start"], ["W2", "write_start"]]],
        expected: { activeReaders: 0, activeWriter: "W1", blockedReaders: [], blockedWriters: ["W2"] },
        label: "Two writers, one blocked",
      },
    ],
    solution: `function readersWriters(operations) {
  let activeReaders = new Set(), activeWriter = null;
  const blockedReaders = [], blockedWriters = [];
  for (const [thread, action] of operations) {
    if (action === "read_start") {
      if (activeWriter) blockedReaders.push(thread);
      else activeReaders.add(thread);
    } else if (action === "read_end") {
      activeReaders.delete(thread);
      if (activeReaders.size === 0 && blockedWriters.length) {
        activeWriter = blockedWriters.shift();
      }
    } else if (action === "write_start") {
      if (activeWriter || activeReaders.size > 0) blockedWriters.push(thread);
      else activeWriter = thread;
    } else if (action === "write_end") {
      activeWriter = null;
      // Unblock waiting readers first (readers preference)
      while (blockedReaders.length) activeReaders.add(blockedReaders.shift());
      if (activeReaders.size === 0 && blockedWriters.length) activeWriter = blockedWriters.shift();
    }
  }
  return { activeReaders: activeReaders.size, activeWriter, blockedReaders: [...blockedReaders], blockedWriters: [...blockedWriters] };
}`,
  },
  {
    id: "os-dining-philosophers",
    title: "Dining Philosophers Detection",
    difficulty: "8-intermediate-high",
    category: "Operating Systems",
    description:
      "Simulate the dining philosophers problem. Given n philosophers sitting in a circle, each needs left fork (i) and right fork ((i+1)%n) to eat. Given a sequence of actions [[philosopher, action], ...] where action is 'pick_left', 'pick_right', 'put_left', 'put_right', 'eat'. Return true if a deadlock state is reached (all philosophers hold one fork and wait for another). Return false otherwise.",
    examples: [
      "diningPhilosophers(3, [[0,'pick_left'],[1,'pick_left'],[2,'pick_left']]) => true",
    ],
    constraints: [
      "2 <= n <= 10",
      "Philosophers numbered 0 to n-1",
    ],
    functionName: "diningPhilosophers",
    starterCode: `function diningPhilosophers(n, actions) {\n  // Detect deadlock in dining philosophers\n}`,
    testCases: [
      {
        input: [3, [[0, "pick_left"], [1, "pick_left"], [2, "pick_left"]]],
        expected: true,
        label: "Classic deadlock with 3 philosophers",
      },
      {
        input: [3, [[0, "pick_left"], [0, "pick_right"], [0, "eat"], [0, "put_left"], [0, "put_right"]]],
        expected: false,
        label: "One philosopher eats normally",
      },
      {
        input: [4, [[0, "pick_left"], [1, "pick_left"], [2, "pick_left"], [3, "pick_left"]]],
        expected: true,
        label: "Deadlock with 4 philosophers",
      },
    ],
    solution: `function diningPhilosophers(n, actions) {
  const forks = new Array(n).fill(-1); // -1 = free, else philosopher id
  const holding = new Array(n).fill(0); // count of forks held
  for (const [p, action] of actions) {
    const left = p, right = (p + 1) % n;
    if (action === "pick_left") { if (forks[left] === -1) { forks[left] = p; holding[p]++; } }
    else if (action === "pick_right") { if (forks[right] === -1) { forks[right] = p; holding[p]++; } }
    else if (action === "put_left") { forks[left] = -1; holding[p]--; }
    else if (action === "put_right") { forks[right] = -1; holding[p]--; }
    // Check deadlock: every philosopher holds exactly 1 fork
    const allHoldOne = holding.every(h => h === 1);
    if (allHoldOne) return true;
  }
  return false;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9-10: Deadlock Detection, Banker's Algorithm
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-resource-allocation-graph",
    title: "Resource Allocation Graph Cycle",
    difficulty: "9-advanced-low",
    category: "Operating Systems",
    description:
      "Given a resource allocation graph as edges [[from, to], ...] where 'P1->R1' means process P1 requests resource R1 and 'R1->P1' means resource R1 is assigned to P1, detect if there is a cycle (deadlock). Nodes starting with 'P' are processes, 'R' are resources (single instance each). Return true if a cycle exists.",
    examples: [
      'ragCycle([["P1","R1"],["R1","P2"],["P2","R2"],["R2","P1"]]) => true',
    ],
    constraints: [
      "Single instance per resource type",
      "1 <= edges.length <= 50",
    ],
    functionName: "ragCycle",
    starterCode: `function ragCycle(edges) {\n  // Detect cycle in resource allocation graph\n}`,
    testCases: [
      {
        input: [[["P1", "R1"], ["R1", "P2"], ["P2", "R2"], ["R2", "P1"]]],
        expected: true,
        label: "Simple deadlock cycle",
      },
      {
        input: [[["P1", "R1"], ["R1", "P2"], ["P2", "R2"]]],
        expected: false,
        label: "No cycle",
      },
      {
        input: [[["P1", "R1"], ["R1", "P1"]]],
        expected: true,
        label: "Self-loop cycle (process holds and requests same resource)",
      },
    ],
    solution: `function ragCycle(edges) {
  const adj = {};
  for (const [from, to] of edges) {
    if (!adj[from]) adj[from] = [];
    adj[from].push(to);
  }
  const nodes = new Set(edges.flat());
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};
  for (const n of nodes) color[n] = WHITE;
  function dfs(node) {
    color[node] = GRAY;
    for (const nb of (adj[node] || [])) {
      if (color[nb] === GRAY) return true;
      if (color[nb] === WHITE && dfs(nb)) return true;
    }
    color[node] = BLACK;
    return false;
  }
  for (const n of nodes) {
    if (color[n] === WHITE && dfs(n)) return true;
  }
  return false;
}`,
  },
  {
    id: "os-deadlock-detection",
    title: "Deadlock Detection Algorithm",
    difficulty: "9-advanced-low",
    category: "Operating Systems",
    description:
      "Implement the deadlock detection algorithm for multiple resource instances. Given: available (array of available resources), allocation (matrix of currently allocated resources per process), request (matrix of currently requested resources per process). Return the list of deadlocked process indices (sorted). A process is deadlocked if it cannot finish even after all non-deadlocked processes release their resources.",
    examples: [
      "deadlockDetect([0,0], [[1,0],[0,1],[0,0]], [[0,1],[1,0],[0,0]]) => [0,1]",
    ],
    constraints: [
      "1 <= processes <= 10",
      "1 <= resource types <= 5",
    ],
    functionName: "deadlockDetect",
    starterCode: `function deadlockDetect(available, allocation, request) {\n  // Find deadlocked processes\n}`,
    testCases: [
      {
        input: [[0, 0], [[1, 0], [0, 1], [0, 0]], [[0, 1], [1, 0], [0, 0]]],
        expected: [0, 1],
        label: "Two deadlocked, one free",
      },
      {
        input: [[1, 0], [[1, 0], [0, 1]], [[0, 1], [1, 0]]],
        expected: [],
        label: "No deadlock (enough available)",
      },
      {
        input: [[0], [[1], [1], [1]], [[1], [1], [0]]],
        expected: [0, 1],
        label: "Single resource type, partial deadlock",
      },
    ],
    solution: `function deadlockDetect(available, allocation, request) {
  const n = allocation.length, m = available.length;
  const work = [...available];
  const finish = new Array(n).fill(false);
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < n; i++) {
      if (finish[i]) continue;
      let canFinish = true;
      for (let j = 0; j < m; j++) { if (request[i][j] > work[j]) { canFinish = false; break; } }
      if (canFinish) {
        for (let j = 0; j < m; j++) work[j] += allocation[i][j];
        finish[i] = true;
        changed = true;
      }
    }
  }
  return finish.map((f, i) => f ? -1 : i).filter(i => i >= 0);
}`,
  },
  {
    id: "os-bankers-safety",
    title: "Banker's Algorithm - Safety Check",
    difficulty: "10-advanced",
    category: "Operating Systems",
    description:
      "Implement the safety algorithm from the Banker's algorithm. Given available resources, max demand matrix, and allocation matrix, determine if the system is in a safe state. If safe, return the safe sequence (array of process indices). If not safe, return null.",
    examples: [
      "bankersSafety([3,3,2], [[7,5,3],[3,2,2],[9,0,2],[2,2,2],[4,3,3]], [[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]]) => [1,3,4,0,2]",
    ],
    constraints: [
      "Need matrix = Max - Allocation",
      "1 <= processes <= 10",
    ],
    functionName: "bankersSafety",
    starterCode: `function bankersSafety(available, max, allocation) {\n  // Find safe sequence or return null\n}`,
    testCases: [
      {
        input: [
          [3, 3, 2],
          [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]],
          [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]],
        ],
        expected: [1, 3, 4, 0, 2],
        label: "Classic Banker's example - safe",
      },
      {
        input: [
          [0],
          [[2], [1]],
          [[1], [1]],
        ],
        expected: null,
        label: "Unsafe state",
      },
    ],
    solution: `function bankersSafety(available, max, allocation) {
  const n = allocation.length, m = available.length;
  const need = max.map((row, i) => row.map((v, j) => v - allocation[i][j]));
  const work = [...available];
  const finish = new Array(n).fill(false);
  const seq = [];
  let found = true;
  while (found && seq.length < n) {
    found = false;
    for (let i = 0; i < n; i++) {
      if (finish[i]) continue;
      let ok = true;
      for (let j = 0; j < m; j++) { if (need[i][j] > work[j]) { ok = false; break; } }
      if (ok) {
        for (let j = 0; j < m; j++) work[j] += allocation[i][j];
        finish[i] = true;
        seq.push(i);
        found = true;
        break;
      }
    }
  }
  return seq.length === n ? seq : null;
}`,
  },
  {
    id: "os-bankers-request",
    title: "Banker's Algorithm - Resource Request",
    difficulty: "10-advanced",
    category: "Operating Systems",
    description:
      "Extend the Banker's algorithm to handle a resource request. Given available, max, allocation, and a request [processIdx, requestVector], determine if the request can be safely granted. Return true if granting keeps the system safe, false otherwise.",
    examples: [
      "bankersRequest([3,3,2], [[7,5,3],[3,2,2],[9,0,2]], [[0,1,0],[2,0,0],[3,0,2]], [1,[1,0,2]]) => true",
    ],
    constraints: [
      "Request must not exceed need or available",
    ],
    functionName: "bankersRequest",
    starterCode: `function bankersRequest(available, max, allocation, request) {\n  // Check if request can be safely granted\n}`,
    testCases: [
      {
        input: [
          [3, 3, 2],
          [[7, 5, 3], [3, 2, 2], [9, 0, 2]],
          [[0, 1, 0], [2, 0, 0], [3, 0, 2]],
          [1, [1, 0, 2]],
        ],
        expected: true,
        label: "Safe request",
      },
      {
        input: [
          [1, 0],
          [[3, 2], [2, 1]],
          [[2, 1], [1, 1]],
          [0, [1, 0]],
        ],
        expected: false,
        label: "Unsafe request",
      },
    ],
    solution: `function bankersRequest(available, max, allocation, request) {
  const [pi, req] = request;
  const n = allocation.length, m = available.length;
  const need = max.map((row, i) => row.map((v, j) => v - allocation[i][j]));
  for (let j = 0; j < m; j++) { if (req[j] > need[pi][j] || req[j] > available[j]) return false; }
  const newAvail = available.map((v, j) => v - req[j]);
  const newAlloc = allocation.map((row, i) => i === pi ? row.map((v, j) => v + req[j]) : [...row]);
  const newNeed = max.map((row, i) => row.map((v, j) => v - newAlloc[i][j]));
  const work = [...newAvail];
  const finish = new Array(n).fill(false);
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < n; i++) {
      if (finish[i]) continue;
      let ok = true;
      for (let j = 0; j < m; j++) { if (newNeed[i][j] > work[j]) { ok = false; break; } }
      if (ok) { for (let j = 0; j < m; j++) work[j] += newAlloc[i][j]; finish[i] = true; changed = true; }
    }
  }
  return finish.every(Boolean);
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 11-12: Memory Management (Partitions, Fit Algorithms)
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-fixed-partitions",
    title: "Fixed Partition Allocation",
    difficulty: "11-advanced-high",
    category: "Operating Systems",
    description:
      "Simulate fixed partition memory allocation. Given partition sizes and process sizes, assign each process to the first partition that fits (in order of partitions). Return an array mapping process index to partition index, or -1 if no partition fits. Each partition can hold at most one process.",
    examples: [
      "fixedPartitions([100, 500, 200, 300, 600], [212, 417, 112, 426]) => [2, 4, 3, -1]",
    ],
    constraints: [
      "1 <= partitions.length <= 20",
      "1 <= processes.length <= 20",
    ],
    functionName: "fixedPartitions",
    starterCode: `function fixedPartitions(partitions, processSizes) {\n  // Assign processes to first-fit fixed partitions\n}`,
    testCases: [
      {
        input: [[100, 500, 200, 300, 600], [212, 417, 112, 426]],
        expected: [2, 1, 0, 4],
        label: "Standard fixed partition assignment",
      },
      {
        input: [[50, 50], [60, 40, 40]],
        expected: [-1, 0, 1],
        label: "First process doesn't fit",
      },
    ],
    solution: `function fixedPartitions(partitions, processSizes) {
  const used = new Array(partitions.length).fill(false);
  return processSizes.map(size => {
    for (let i = 0; i < partitions.length; i++) {
      if (!used[i] && partitions[i] >= size) { used[i] = true; return i; }
    }
    return -1;
  });
}`,
  },
  {
    id: "os-first-fit",
    title: "First Fit Memory Allocation",
    difficulty: "11-advanced-high",
    category: "Operating Systems",
    description:
      "Implement First Fit dynamic memory allocation. Start with a single free block of given total size. Process operations: ['alloc', pid, size] to allocate or ['free', pid] to deallocate. For alloc, find the first free block large enough and allocate from its start. Return the memory map as an array of [pid|'free', start, size] sorted by start address.",
    examples: [
      `firstFit(1000, [["alloc","P1",200],["alloc","P2",300],["free","P1"],["alloc","P3",150]]) => [["P3",0,150],["free",150,50],["P2",200,300],["free",500,500]]`,
    ],
    constraints: [
      "1 <= totalSize <= 10000",
    ],
    functionName: "firstFit",
    starterCode: `function firstFit(totalSize, operations) {\n  // Simulate first fit memory allocation\n}`,
    testCases: [
      {
        input: [1000, [["alloc", "P1", 200], ["alloc", "P2", 300], ["free", "P1"], ["alloc", "P3", 150]]],
        expected: [["P3", 0, 150], ["free", 150, 50], ["P2", 200, 300], ["free", 500, 500]],
        label: "First fit with free and realloc",
      },
      {
        input: [100, [["alloc", "P1", 100], ["free", "P1"]]],
        expected: [["free", 0, 100]],
        label: "Alloc and free entire memory",
      },
    ],
    solution: `function firstFit(totalSize, operations) {
  let blocks = [{ pid: "free", start: 0, size: totalSize }];
  for (const op of operations) {
    if (op[0] === "alloc") {
      const [, pid, size] = op;
      for (let i = 0; i < blocks.length; i++) {
        if (blocks[i].pid === "free" && blocks[i].size >= size) {
          const b = blocks[i];
          const newBlocks = [{ pid, start: b.start, size }];
          if (b.size > size) newBlocks.push({ pid: "free", start: b.start + size, size: b.size - size });
          blocks.splice(i, 1, ...newBlocks);
          break;
        }
      }
    } else {
      const [, pid] = op;
      const idx = blocks.findIndex(b => b.pid === pid);
      if (idx >= 0) {
        blocks[idx].pid = "free";
        // Merge adjacent free blocks
        const merged = [blocks[0]];
        for (let i = 1; i < blocks.length; i++) {
          const last = merged[merged.length - 1];
          if (last.pid === "free" && blocks[i].pid === "free") {
            last.size += blocks[i].size;
          } else {
            merged.push(blocks[i]);
          }
        }
        blocks = merged;
      }
    }
  }
  return blocks.map(b => [b.pid, b.start, b.size]);
}`,
  },
  {
    id: "os-best-fit",
    title: "Best Fit Memory Allocation",
    difficulty: "12-expert-low",
    category: "Operating Systems",
    description:
      "Implement Best Fit allocation. Given a list of free block sizes and a list of process sizes, assign each process to the smallest free block that fits. Return an array of assigned block indices (-1 if none fits). Once a block is used, it is no longer available.",
    examples: [
      "bestFit([100, 500, 200, 300, 600], [212, 417, 112, 426]) => [3, 1, 0, 4]",
    ],
    constraints: [
      "1 <= blocks.length, processes.length <= 20",
    ],
    functionName: "bestFit",
    starterCode: `function bestFit(blocks, processSizes) {\n  // Best fit: smallest block that fits\n}`,
    testCases: [
      {
        input: [[100, 500, 200, 300, 600], [212, 417, 112, 426]],
        expected: [3, 1, 0, 4],
        label: "Best fit assignment",
      },
      {
        input: [[50, 100, 60], [55, 55, 55]],
        expected: [2, 0, -1],
        label: "Third process has no fit",
      },
    ],
    solution: `function bestFit(blocks, processSizes) {
  const avail = blocks.map((s, i) => ({ size: s, idx: i, used: false }));
  return processSizes.map(size => {
    let best = -1, bestSize = Infinity;
    for (const b of avail) {
      if (!b.used && b.size >= size && b.size < bestSize) { best = b.idx; bestSize = b.size; }
    }
    if (best >= 0) avail.find(b => b.idx === best).used = true;
    return best;
  });
}`,
  },
  {
    id: "os-worst-fit",
    title: "Worst Fit Memory Allocation",
    difficulty: "12-expert-low",
    category: "Operating Systems",
    description:
      "Implement Worst Fit allocation. Assign each process to the largest available free block. Return array of block indices (-1 if none fits). Ties broken by smaller index.",
    examples: [
      "worstFit([100, 500, 200, 300, 600], [212, 417, 112]) => [4, 1, 3]",
    ],
    constraints: [
      "1 <= blocks.length, processes.length <= 20",
    ],
    functionName: "worstFit",
    starterCode: `function worstFit(blocks, processSizes) {\n  // Worst fit: largest available block\n}`,
    testCases: [
      {
        input: [[100, 500, 200, 300, 600], [212, 417, 112]],
        expected: [4, 1, 3],
        label: "Worst fit picks largest",
      },
      {
        input: [[100, 100], [150]],
        expected: [-1],
        label: "No block large enough",
      },
    ],
    solution: `function worstFit(blocks, processSizes) {
  const avail = blocks.map((s, i) => ({ size: s, idx: i, used: false }));
  return processSizes.map(size => {
    let worst = -1, worstSize = -1;
    for (const b of avail) {
      if (!b.used && b.size >= size && (b.size > worstSize || (b.size === worstSize && b.idx < worst))) {
        worst = b.idx; worstSize = b.size;
      }
    }
    if (worst >= 0) avail.find(b => b.idx === worst).used = true;
    return worst;
  });
}`,
  },
  {
    id: "os-fragmentation",
    title: "Calculate Memory Fragmentation",
    difficulty: "12-expert-low",
    category: "Operating Systems",
    description:
      "Given a memory map as [[pid|'free', start, size], ...] sorted by start, calculate internal and external fragmentation. Internal fragmentation = total wasted space inside allocated partitions (given as extra parameter partitionSizes showing the partition each process was allocated from). External fragmentation = total free memory that exists but cannot satisfy the next request of given size. Return { internal: number, external: number }.",
    examples: [
      `fragmentation([["P1",0,90],["free",100,50],["P2",150,180],["free",350,50]], [100, 200], 80) => { internal: 30, external: 100 }`,
    ],
    constraints: [
      "Memory blocks are contiguous and sorted",
    ],
    functionName: "fragmentation",
    starterCode: `function fragmentation(memoryMap, partitionSizes, nextRequestSize) {\n  // Calculate internal and external fragmentation\n}`,
    testCases: [
      {
        input: [[["P1", 0, 90], ["free", 100, 50], ["P2", 150, 180], ["free", 350, 50]], [100, 200], 80],
        expected: { internal: 30, external: 100 },
        label: "Both fragmentations present",
      },
      {
        input: [[["P1", 0, 100], ["free", 100, 200]], [100], 150],
        expected: { internal: 0, external: 0 },
        label: "No internal, free block large enough",
      },
    ],
    solution: `function fragmentation(memoryMap, partitionSizes, nextRequestSize) {
  let internal = 0;
  let pidIdx = 0;
  for (const [pid] of memoryMap) {
    if (pid !== "free") {
      internal += partitionSizes[pidIdx] - memoryMap.find(b => b[0] === pid)[2];
      pidIdx++;
    }
  }
  const freeBlocks = memoryMap.filter(b => b[0] === "free");
  const totalFree = freeBlocks.reduce((s, b) => s + b[2], 0);
  const canFit = freeBlocks.some(b => b[2] >= nextRequestSize);
  const external = canFit ? 0 : totalFree;
  return { internal, external };
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13-14: Paging, TLB, Page Replacement
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-page-table-lookup",
    title: "Page Table Address Translation",
    difficulty: "13-expert",
    category: "Operating Systems",
    description:
      "Given a page table (array where index=page number, value=frame number, -1 if not in memory), page size, and a logical address, translate to a physical address. Return -1 if page fault. Physical address = frame * pageSize + offset.",
    examples: [
      "translateAddress([5, 3, -1, 7], 1024, 1030) => 4102",
    ],
    constraints: [
      "pageSize is a power of 2",
      "0 <= logicalAddress < pageTable.length * pageSize",
    ],
    functionName: "translateAddress",
    starterCode: `function translateAddress(pageTable, pageSize, logicalAddress) {\n  // Translate logical to physical address using page table\n}`,
    testCases: [
      {
        input: [[5, 3, -1, 7], 1024, 1030],
        expected: 3078,
        label: "Page 1, offset 6 -> frame 3",
      },
      {
        input: [[5, 3, -1, 7], 1024, 2048],
        expected: -1,
        label: "Page fault (page 2 not in memory)",
      },
      {
        input: [[2, 0, 1], 256, 0],
        expected: 512,
        label: "Address 0 -> frame 2 * 256",
      },
    ],
    solution: `function translateAddress(pageTable, pageSize, logicalAddress) {
  const pageNum = Math.floor(logicalAddress / pageSize);
  const offset = logicalAddress % pageSize;
  if (pageTable[pageNum] === -1) return -1;
  return pageTable[pageNum] * pageSize + offset;
}`,
  },
  {
    id: "os-tlb-simulation",
    title: "TLB Simulation",
    difficulty: "13-expert",
    category: "Operating Systems",
    description:
      "Simulate a TLB (Translation Lookaside Buffer) with n entries using LRU replacement. Given a sequence of page accesses and a page table, return { hits: number, misses: number, tlbFinal: [pageNum, frameNum][] }. The TLB final state should be ordered most-recently-used first.",
    examples: [
      'tlbSim(2, [0,1,2,0,1], [5,3,7,2]) => { hits: 2, misses: 3, tlbFinal: [[1,3],[0,5]] }',
    ],
    constraints: [
      "1 <= tlbSize <= 16",
      "All pages are valid in the page table",
    ],
    functionName: "tlbSim",
    starterCode: `function tlbSim(tlbSize, pageAccesses, pageTable) {\n  // Simulate TLB with LRU replacement\n}`,
    testCases: [
      {
        input: [2, [0, 1, 2, 0, 1], [5, 3, 7, 2]],
        expected: { hits: 2, misses: 3, tlbFinal: [[1, 3], [0, 5]] },
        label: "LRU TLB with 2 entries",
      },
      {
        input: [3, [0, 0, 0], [10]],
        expected: { hits: 2, misses: 1, tlbFinal: [[0, 10]] },
        label: "Repeated access, all hits after first",
      },
    ],
    solution: `function tlbSim(tlbSize, pageAccesses, pageTable) {
  const tlb = []; // [{page, frame}], index 0 = MRU
  let hits = 0, misses = 0;
  for (const page of pageAccesses) {
    const idx = tlb.findIndex(e => e[0] === page);
    if (idx >= 0) {
      hits++;
      const entry = tlb.splice(idx, 1)[0];
      tlb.unshift(entry);
    } else {
      misses++;
      tlb.unshift([page, pageTable[page]]);
      if (tlb.length > tlbSize) tlb.pop();
    }
  }
  return { hits, misses, tlbFinal: tlb };
}`,
  },
  {
    id: "os-fifo-page-replacement",
    title: "FIFO Page Replacement",
    difficulty: "13-expert",
    category: "Operating Systems",
    description:
      "Implement FIFO page replacement. Given a reference string (array of page numbers) and number of frames, simulate FIFO and return the total number of page faults.",
    examples: [
      "fifoPageFaults([7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1], 3) => 15",
    ],
    constraints: [
      "1 <= frames <= 10",
      "1 <= referenceString.length <= 50",
    ],
    functionName: "fifoPageFaults",
    starterCode: `function fifoPageFaults(refString, frames) {\n  // FIFO page replacement, count faults\n}`,
    testCases: [
      {
        input: [[7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], 3],
        expected: 15,
        label: "Classic FIFO example",
      },
      {
        input: [[1, 2, 3, 4, 1, 2], 4],
        expected: 4,
        label: "All unique, no replacement needed",
      },
      {
        input: [[1, 1, 1, 1], 1],
        expected: 1,
        label: "Same page repeated",
      },
    ],
    solution: `function fifoPageFaults(refString, frames) {
  const mem = [];
  let faults = 0;
  for (const page of refString) {
    if (!mem.includes(page)) {
      faults++;
      if (mem.length >= frames) mem.shift();
      mem.push(page);
    }
  }
  return faults;
}`,
  },
  {
    id: "os-lru-page-replacement",
    title: "LRU Page Replacement",
    difficulty: "14-expert-high",
    category: "Operating Systems",
    description:
      "Implement LRU (Least Recently Used) page replacement. Given a reference string and number of frames, return the total page faults.",
    examples: [
      "lruPageFaults([7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1], 3) => 12",
    ],
    constraints: [
      "1 <= frames <= 10",
    ],
    functionName: "lruPageFaults",
    starterCode: `function lruPageFaults(refString, frames) {\n  // LRU page replacement\n}`,
    testCases: [
      {
        input: [[7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], 3],
        expected: 12,
        label: "Classic LRU example",
      },
      {
        input: [[1, 2, 3, 1, 2, 3], 3],
        expected: 3,
        label: "All fit, no replacement",
      },
    ],
    solution: `function lruPageFaults(refString, frames) {
  const mem = [];
  let faults = 0;
  for (const page of refString) {
    const idx = mem.indexOf(page);
    if (idx >= 0) {
      mem.splice(idx, 1);
      mem.push(page);
    } else {
      faults++;
      if (mem.length >= frames) mem.shift();
      mem.push(page);
    }
  }
  return faults;
}`,
  },
  {
    id: "os-optimal-page-replacement",
    title: "Optimal Page Replacement",
    difficulty: "14-expert-high",
    category: "Operating Systems",
    description:
      "Implement Optimal (Belady's) page replacement. Replace the page that will not be used for the longest time in the future. Return total page faults.",
    examples: [
      "optimalPageFaults([7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1], 3) => 9",
    ],
    constraints: [
      "1 <= frames <= 10",
    ],
    functionName: "optimalPageFaults",
    starterCode: `function optimalPageFaults(refString, frames) {\n  // Optimal page replacement\n}`,
    testCases: [
      {
        input: [[7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], 3],
        expected: 9,
        label: "Classic optimal example",
      },
      {
        input: [[1, 2, 3, 4], 4],
        expected: 4,
        label: "Each page loaded once",
      },
    ],
    solution: `function optimalPageFaults(refString, frames) {
  const mem = [];
  let faults = 0;
  for (let i = 0; i < refString.length; i++) {
    const page = refString[i];
    if (mem.includes(page)) continue;
    faults++;
    if (mem.length < frames) { mem.push(page); continue; }
    let farthest = -1, victim = 0;
    for (let m = 0; m < mem.length; m++) {
      const next = refString.indexOf(mem[m], i + 1);
      if (next === -1) { victim = m; break; }
      if (next > farthest) { farthest = next; victim = m; }
    }
    mem[victim] = page;
  }
  return faults;
}`,
  },
  {
    id: "os-clock-page-replacement",
    title: "Clock (Second Chance) Page Replacement",
    difficulty: "14-expert-high",
    category: "Operating Systems",
    description:
      "Implement the Clock (Second Chance) page replacement algorithm. Each frame has a reference bit. On page fault, sweep clockwise: if reference bit is 1, set to 0 and advance; if 0, replace. On page hit, set reference bit to 1. Return total page faults.",
    examples: [
      "clockPageFaults([1,2,3,4,1,2,5,1,2,3,4,5], 3) => 10",
    ],
    constraints: [
      "1 <= frames <= 10",
    ],
    functionName: "clockPageFaults",
    starterCode: `function clockPageFaults(refString, frames) {\n  // Clock (second chance) algorithm\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3],
        expected: 10,
        label: "Clock algorithm example",
      },
      {
        input: [[1, 1, 1, 1], 1],
        expected: 1,
        label: "Repeated same page",
      },
    ],
    solution: `function clockPageFaults(refString, frames) {
  const mem = new Array(frames).fill(-1);
  const ref = new Array(frames).fill(0);
  let pointer = 0, faults = 0;
  for (const page of refString) {
    const idx = mem.indexOf(page);
    if (idx >= 0) { ref[idx] = 1; continue; }
    faults++;
    while (ref[pointer] === 1) { ref[pointer] = 0; pointer = (pointer + 1) % frames; }
    mem[pointer] = page;
    ref[pointer] = 1;
    pointer = (pointer + 1) % frames;
  }
  return faults;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 15-16: Virtual Memory, Demand Paging, Thrashing
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-demand-paging-eat",
    title: "Effective Access Time",
    difficulty: "15-master-low",
    category: "Operating Systems",
    description:
      "Calculate the effective access time (EAT) for a demand paging system. Given: memoryAccessTime (ns), pageFaultServiceTime (ns), and pageFaultRate (0 to 1). EAT = (1 - p) * memoryAccessTime + p * pageFaultServiceTime. Return rounded to 2 decimal places.",
    examples: [
      "effectiveAccessTime(100, 8000000, 0.001) => 8099.9",
    ],
    constraints: [
      "0 <= pageFaultRate <= 1",
    ],
    functionName: "effectiveAccessTime",
    starterCode: `function effectiveAccessTime(memAccessTime, pfServiceTime, pfRate) {\n  // Calculate EAT for demand paging\n}`,
    testCases: [
      {
        input: [100, 8000000, 0.001],
        expected: 8099.9,
        label: "Typical demand paging EAT",
      },
      {
        input: [200, 10000000, 0],
        expected: 200,
        label: "No page faults",
      },
      {
        input: [100, 5000000, 0.5],
        expected: 2500050,
        label: "50% fault rate",
      },
    ],
    solution: `function effectiveAccessTime(memAccessTime, pfServiceTime, pfRate) {
  const eat = (1 - pfRate) * memAccessTime + pfRate * pfServiceTime;
  return Math.round(eat * 100) / 100;
}`,
  },
  {
    id: "os-working-set",
    title: "Working Set Calculation",
    difficulty: "15-master-low",
    category: "Operating Systems",
    description:
      "Given a page reference string and a window size (delta), compute the working set at each time step. The working set at time t is the set of distinct pages referenced in the window [t-delta+1, t]. Return an array of working set sizes for each time step (0-indexed).",
    examples: [
      "workingSet([1,2,3,2,1,3,4,5], 3) => [1,2,3,3,3,3,3,3]",
    ],
    constraints: [
      "1 <= delta <= refString.length",
    ],
    functionName: "workingSet",
    starterCode: `function workingSet(refString, delta) {\n  // Compute working set size at each step\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 2, 1, 3, 4, 5], 3],
        expected: [1, 2, 3, 3, 3, 3, 3, 3],
        label: "Window size 3",
      },
      {
        input: [[1, 1, 1, 1], 2],
        expected: [1, 1, 1, 1],
        label: "Same page repeated",
      },
      {
        input: [[1, 2, 3, 4, 5], 1],
        expected: [1, 1, 1, 1, 1],
        label: "Window size 1",
      },
    ],
    solution: `function workingSet(refString, delta) {
  return refString.map((_, t) => {
    const start = Math.max(0, t - delta + 1);
    const window = refString.slice(start, t + 1);
    return new Set(window).size;
  });
}`,
  },
  {
    id: "os-thrashing-detection",
    title: "Thrashing Detection",
    difficulty: "16-master",
    category: "Operating Systems",
    description:
      "Detect thrashing by monitoring page fault rate over a sliding window. Given a reference string, number of frames, and a window size, compute the page fault rate (faults/accesses) in each window. If any window has a fault rate above the threshold, return the first window index (0-based) where thrashing is detected. Return -1 if no thrashing. Use LRU for page replacement.",
    examples: [
      "detectThrashing([1,2,3,4,5,1,2,3,4,5], 2, 5, 0.7) => 0",
    ],
    constraints: [
      "Window size divides reference string length evenly",
    ],
    functionName: "detectThrashing",
    starterCode: `function detectThrashing(refString, frames, windowSize, threshold) {\n  // Detect thrashing using sliding window fault rate\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 5, 1, 2, 3, 4, 5], 2, 5, 0.7],
        expected: 0,
        label: "Thrashing from the start",
      },
      {
        input: [[1, 1, 1, 1, 2, 2, 2, 2], 2, 4, 0.5],
        expected: -1,
        label: "No thrashing, low fault rate",
      },
      {
        input: [[1, 2, 1, 2, 3, 4, 5, 6, 7, 8], 2, 5, 0.7],
        expected: 1,
        label: "Thrashing starts in second window",
      },
    ],
    solution: `function detectThrashing(refString, frames, windowSize, threshold) {
  const mem = [];
  const faults = [];
  for (const page of refString) {
    const idx = mem.indexOf(page);
    if (idx >= 0) { mem.splice(idx, 1); mem.push(page); faults.push(0); }
    else { if (mem.length >= frames) mem.shift(); mem.push(page); faults.push(1); }
  }
  const numWindows = Math.floor(faults.length / windowSize);
  for (let w = 0; w < numWindows; w++) {
    const windowFaults = faults.slice(w * windowSize, (w + 1) * windowSize);
    const rate = windowFaults.reduce((a, b) => a + b, 0) / windowSize;
    if (rate > threshold) return w;
  }
  return -1;
}`,
  },
  {
    id: "os-page-fault-frequency",
    title: "Page Fault Frequency Control",
    difficulty: "16-master",
    category: "Operating Systems",
    description:
      "Simulate page fault frequency (PFF) frame allocation. Given a reference string and initial frames, adjust frame count: if page fault rate in last window exceeds upper threshold, add a frame; if below lower threshold, remove a frame (minimum 1). Return array of frame counts after each window.",
    examples: [
      "pffControl([1,2,3,4,1,2,1,2], 2, 4, 0.7, 0.3) => [3, 2]",
    ],
    constraints: [
      "Minimum 1 frame at all times",
    ],
    functionName: "pffControl",
    starterCode: `function pffControl(refString, initialFrames, windowSize, upperThresh, lowerThresh) {\n  // Adjust frame count based on PFF\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 1, 2, 1, 2], 2, 4, 0.7, 0.3],
        expected: [3, 2],
        label: "Add then remove frame",
      },
      {
        input: [[1, 1, 1, 1], 2, 4, 0.5, 0.1],
        expected: [1],
        label: "Very low fault rate, remove frame",
      },
    ],
    solution: `function pffControl(refString, initialFrames, windowSize, upperThresh, lowerThresh) {
  let frames = initialFrames;
  const result = [];
  const mem = [];
  for (let w = 0; w < Math.floor(refString.length / windowSize); w++) {
    let faults = 0;
    for (let i = w * windowSize; i < (w + 1) * windowSize; i++) {
      const page = refString[i];
      const idx = mem.indexOf(page);
      if (idx >= 0) { mem.splice(idx, 1); mem.push(page); }
      else { faults++; if (mem.length >= frames) mem.shift(); mem.push(page); }
    }
    const rate = faults / windowSize;
    if (rate > upperThresh) frames++;
    else if (rate < lowerThresh) frames = Math.max(1, frames - 1);
    result.push(frames);
  }
  return result;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17-18: File System, Disk Scheduling
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-fat-table",
    title: "FAT File System Traversal",
    difficulty: "17-master-high",
    category: "Operating Systems",
    description:
      "Given a FAT (File Allocation Table) as an array where FAT[i] = next block index (or -1 for end of file), and a starting block, return the chain of blocks for the file.",
    examples: [
      "fatChain([3, -1, 0, 4, 2], 1) => [1]",
      "fatChain([3, -1, 0, 4, 2], 0) => [0, 3, 4, 2]",
    ],
    constraints: [
      "No cycles in valid FAT",
      "0 <= startBlock < FAT.length",
    ],
    functionName: "fatChain",
    starterCode: `function fatChain(fat, startBlock) {\n  // Follow FAT chain from start block\n}`,
    testCases: [
      {
        input: [[3, -1, 0, 4, 2], 0],
        expected: [0, 3, 4, 2],
        label: "Follow chain 0->3->4->2",
      },
      {
        input: [[3, -1, 0, 4, 2], 1],
        expected: [1],
        label: "Single block file",
      },
      {
        input: [[-1, 2, 3, -1], 1],
        expected: [1, 2, 3],
        label: "Sequential chain",
      },
    ],
    solution: `function fatChain(fat, startBlock) {
  const chain = [];
  let current = startBlock;
  while (current !== -1) {
    chain.push(current);
    current = fat[current];
  }
  return chain;
}`,
  },
  {
    id: "os-inode-lookup",
    title: "Inode Block Lookup",
    difficulty: "17-master-high",
    category: "Operating Systems",
    description:
      "Simulate inode-based file block lookup. An inode has: directBlocks (array of block numbers), singleIndirect (block number pointing to a block of block numbers), doubleIndirect (block number pointing to a block of single indirect blocks). Given the inode data and an indirectTable (map of block number to array of block numbers it points to), return all data blocks of the file in order.",
    examples: [
      'inodeBlocks({ direct: [10,11], single: 20, double: -1 }, { 20: [30,31,32] }) => [10,11,30,31,32]',
    ],
    constraints: [
      "-1 means not used for single/double indirect",
    ],
    functionName: "inodeBlocks",
    starterCode: `function inodeBlocks(inode, indirectTable) {\n  // Collect all data blocks from inode structure\n}`,
    testCases: [
      {
        input: [{ direct: [10, 11], single: 20, double: -1 }, { 20: [30, 31, 32] }],
        expected: [10, 11, 30, 31, 32],
        label: "Direct + single indirect",
      },
      {
        input: [{ direct: [1], single: -1, double: -1 }, {}],
        expected: [1],
        label: "Direct only",
      },
      {
        input: [{ direct: [1, 2], single: 10, double: 20 }, { 10: [3, 4], 20: [11, 12], 11: [5, 6], 12: [7, 8] }],
        expected: [1, 2, 3, 4, 5, 6, 7, 8],
        label: "Direct + single + double indirect",
      },
    ],
    solution: `function inodeBlocks(inode, indirectTable) {
  const blocks = [...inode.direct];
  if (inode.single !== -1 && indirectTable[inode.single]) {
    blocks.push(...indirectTable[inode.single]);
  }
  if (inode.double !== -1 && indirectTable[inode.double]) {
    for (const singleBlock of indirectTable[inode.double]) {
      if (indirectTable[singleBlock]) blocks.push(...indirectTable[singleBlock]);
    }
  }
  return blocks;
}`,
  },
  {
    id: "os-directory-tree",
    title: "Directory Tree Navigation",
    difficulty: "17-master-high",
    category: "Operating Systems",
    description:
      "Given a file system as a nested object where keys are names and values are either nested objects (directories) or null (files), resolve a path string (e.g. '/home/user/file.txt'). Return 'file' if it's a file, 'directory' if it's a directory, or 'not found' if the path doesn't exist.",
    examples: [
      `dirLookup({ home: { user: { "file.txt": null } } }, "/home/user/file.txt") => "file"`,
    ],
    constraints: [
      "Path always starts with '/'",
      "Root '/' is always a directory",
    ],
    functionName: "dirLookup",
    starterCode: `function dirLookup(fs, path) {\n  // Navigate directory tree and identify type\n}`,
    testCases: [
      {
        input: [{ home: { user: { "file.txt": null } } }, "/home/user/file.txt"],
        expected: "file",
        label: "File lookup",
      },
      {
        input: [{ home: { user: { "file.txt": null } } }, "/home/user"],
        expected: "directory",
        label: "Directory lookup",
      },
      {
        input: [{ home: { user: { "file.txt": null } } }, "/home/admin"],
        expected: "not found",
        label: "Non-existent path",
      },
      {
        input: [{ home: {} }, "/"],
        expected: "directory",
        label: "Root directory",
      },
    ],
    solution: `function dirLookup(fs, path) {
  if (path === "/") return "directory";
  const parts = path.split("/").filter(Boolean);
  let current = fs;
  for (let i = 0; i < parts.length; i++) {
    if (current === null || current === undefined || typeof current !== "object") return "not found";
    if (!(parts[i] in current)) return "not found";
    current = current[parts[i]];
  }
  if (current === null) return "file";
  if (typeof current === "object") return "directory";
  return "not found";
}`,
  },
  {
    id: "os-disk-fcfs",
    title: "Disk Scheduling - FCFS",
    difficulty: "18-grandmaster",
    category: "Operating Systems",
    description:
      "Given a disk with tracks 0 to maxTrack, an initial head position, and a queue of track requests, compute the total head movement using FCFS (First Come First Served) disk scheduling.",
    examples: [
      "diskFCFS(199, 50, [98, 183, 37, 122, 14, 124, 65, 67]) => 640",
    ],
    constraints: [
      "0 <= track requests <= maxTrack",
    ],
    functionName: "diskFCFS",
    starterCode: `function diskFCFS(maxTrack, head, requests) {\n  // Calculate total head movement for FCFS\n}`,
    testCases: [
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67]],
        expected: 640,
        label: "Classic FCFS disk example",
      },
      {
        input: [199, 100, [100, 100]],
        expected: 0,
        label: "No movement needed",
      },
    ],
    solution: `function diskFCFS(maxTrack, head, requests) {
  let total = 0, pos = head;
  for (const r of requests) { total += Math.abs(r - pos); pos = r; }
  return total;
}`,
  },
  {
    id: "os-disk-sstf",
    title: "Disk Scheduling - SSTF",
    difficulty: "18-grandmaster",
    category: "Operating Systems",
    description:
      "Implement SSTF (Shortest Seek Time First) disk scheduling. At each step, service the request closest to current head position. Return total head movement. Break ties by choosing the lower track number.",
    examples: [
      "diskSSTF(199, 50, [98, 183, 37, 122, 14, 124, 65, 67]) => 236",
    ],
    constraints: [
      "0 <= track requests <= maxTrack",
    ],
    functionName: "diskSSTF",
    starterCode: `function diskSSTF(maxTrack, head, requests) {\n  // SSTF disk scheduling\n}`,
    testCases: [
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67]],
        expected: 236,
        label: "Classic SSTF example",
      },
      {
        input: [199, 100, [50, 150]],
        expected: 100,
        label: "Equidistant, pick lower track",
      },
    ],
    solution: `function diskSSTF(maxTrack, head, requests) {
  const pending = [...requests];
  let total = 0, pos = head;
  while (pending.length) {
    pending.sort((a, b) => Math.abs(a - pos) - Math.abs(b - pos) || a - b);
    total += Math.abs(pending[0] - pos);
    pos = pending[0];
    pending.shift();
  }
  return total;
}`,
  },
  {
    id: "os-disk-scan",
    title: "Disk Scheduling - SCAN",
    difficulty: "18-grandmaster",
    category: "Operating Systems",
    description:
      "Implement SCAN (elevator) disk scheduling. The head moves in the given initial direction ('up' toward higher tracks or 'down' toward lower). It services requests along the way, goes to the end (0 or maxTrack), then reverses. Return total head movement.",
    examples: [
      'diskSCAN(199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "up") => 331',
    ],
    constraints: [
      "direction is 'up' or 'down'",
    ],
    functionName: "diskSCAN",
    starterCode: `function diskSCAN(maxTrack, head, requests, direction) {\n  // SCAN elevator algorithm\n}`,
    testCases: [
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "up"],
        expected: 331,
        label: "SCAN going up first",
      },
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "down"],
        expected: 236,
        label: "SCAN going down first",
      },
    ],
    solution: `function diskSCAN(maxTrack, head, requests, direction) {
  const sorted = [...requests].sort((a, b) => a - b);
  let total = 0;
  if (direction === "up") {
    const upper = sorted.filter(r => r >= head);
    const lower = sorted.filter(r => r < head).reverse();
    const order = [...upper, maxTrack, ...lower];
    let pos = head;
    for (const r of order) { total += Math.abs(r - pos); pos = r; }
  } else {
    const lower = sorted.filter(r => r <= head).reverse();
    const upper = sorted.filter(r => r > head);
    const order = [...lower, 0, ...upper];
    let pos = head;
    for (const r of order) { total += Math.abs(r - pos); pos = r; }
  }
  return total;
}`,
  },
  {
    id: "os-disk-cscan",
    title: "Disk Scheduling - C-SCAN",
    difficulty: "18-grandmaster",
    category: "Operating Systems",
    description:
      "Implement C-SCAN (Circular SCAN). The head moves in one direction, services requests, goes to the end, jumps to the other end (counting that movement), then continues in the same direction. Return total head movement.",
    examples: [
      'diskCSCAN(199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "up") => 395',
    ],
    constraints: [
      "Jump from end to start counts as movement (maxTrack distance for up, same for down)",
    ],
    functionName: "diskCSCAN",
    starterCode: `function diskCSCAN(maxTrack, head, requests, direction) {\n  // C-SCAN circular scan algorithm\n}`,
    testCases: [
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "up"],
        expected: 395,
        label: "C-SCAN going up",
      },
      {
        input: [199, 100, [10, 190], "up"],
        expected: 299,
        label: "Simple C-SCAN",
      },
    ],
    solution: `function diskCSCAN(maxTrack, head, requests, direction) {
  const sorted = [...requests].sort((a, b) => a - b);
  let total = 0;
  if (direction === "up") {
    const upper = sorted.filter(r => r >= head);
    const lower = sorted.filter(r => r < head);
    const order = [...upper, maxTrack, 0, ...lower];
    let pos = head;
    for (const r of order) { total += Math.abs(r - pos); pos = r; }
  } else {
    const lower = sorted.filter(r => r <= head).reverse();
    const upper = sorted.filter(r => r > head).reverse();
    const order = [...lower, 0, maxTrack, ...upper];
    let pos = head;
    for (const r of order) { total += Math.abs(r - pos); pos = r; }
  }
  return total;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 19-20: Shell Parser, Pipes, Process Tree, Signals
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-shell-parser",
    title: "Shell Command Parser",
    difficulty: "19-legendary",
    category: "Operating Systems",
    description:
      "Parse a simple shell command string into tokens. Handle: simple commands ('ls -la'), pipes ('ls | grep foo'), redirects ('echo hi > file.txt'), and background ('sleep 10 &'). Return an array of command objects { args: string[], pipe: boolean, redirect: { type: string, file: string } | null, background: boolean }.",
    examples: [
      `shellParse("ls -la | grep foo") => [{ args: ["ls", "-la"], pipe: true, redirect: null, background: false }, { args: ["grep", "foo"], pipe: false, redirect: null, background: false }]`,
    ],
    constraints: [
      "Supported operators: |, >, <, >>",
      "& only at end of entire command",
    ],
    functionName: "shellParse",
    starterCode: `function shellParse(command) {\n  // Parse shell command into structured tokens\n}`,
    testCases: [
      {
        input: ["ls -la | grep foo"],
        expected: [
          { args: ["ls", "-la"], pipe: true, redirect: null, background: false },
          { args: ["grep", "foo"], pipe: false, redirect: null, background: false },
        ],
        label: "Pipe command",
      },
      {
        input: ["echo hello > output.txt"],
        expected: [
          { args: ["echo", "hello"], pipe: false, redirect: { type: ">", file: "output.txt" }, background: false },
        ],
        label: "Output redirect",
      },
      {
        input: ["sleep 10 &"],
        expected: [
          { args: ["sleep", "10"], pipe: false, redirect: null, background: true },
        ],
        label: "Background process",
      },
      {
        input: ["cat < input.txt | sort > output.txt"],
        expected: [
          { args: ["cat"], pipe: true, redirect: { type: "<", file: "input.txt" }, background: false },
          { args: ["sort"], pipe: false, redirect: { type: ">", file: "output.txt" }, background: false },
        ],
        label: "Input redirect piped to output redirect",
      },
    ],
    solution: `function shellParse(command) {
  let bg = false;
  let cmd = command.trim();
  if (cmd.endsWith("&")) { bg = true; cmd = cmd.slice(0, -1).trim(); }
  const segments = cmd.split("|").map(s => s.trim());
  return segments.map((seg, i) => {
    const tokens = seg.split(/\\s+/);
    let redirect = null;
    const args = [];
    for (let j = 0; j < tokens.length; j++) {
      if (tokens[j] === ">" || tokens[j] === "<" || tokens[j] === ">>") {
        redirect = { type: tokens[j], file: tokens[j + 1] };
        j++;
      } else {
        args.push(tokens[j]);
      }
    }
    return {
      args,
      pipe: i < segments.length - 1,
      redirect,
      background: i === segments.length - 1 ? bg : false,
    };
  });
}`,
  },
  {
    id: "os-pipe-simulation",
    title: "Pipe Data Flow Simulation",
    difficulty: "19-legendary",
    category: "Operating Systems",
    description:
      "Simulate Unix pipe data flow. Given an array of transform functions (as strings: 'uppercase', 'reverse', 'sort_lines', 'unique', 'count_lines') and input data (string), apply each transform in sequence (simulating pipes). Return the final output string.",
    examples: [
      `pipeSimulate(["uppercase", "reverse"], "hello") => "OLLEH"`,
    ],
    constraints: [
      "sort_lines and unique work on newline-separated lines",
      "count_lines returns a number as a string",
    ],
    functionName: "pipeSimulate",
    starterCode: `function pipeSimulate(transforms, input) {\n  // Apply transforms in sequence like Unix pipes\n}`,
    testCases: [
      {
        input: [["uppercase", "reverse"], "hello"],
        expected: "OLLEH",
        label: "Uppercase then reverse",
      },
      {
        input: [["sort_lines", "unique"], "banana\napple\nbanana\ncherry\napple"],
        expected: "apple\nbanana\ncherry",
        label: "Sort then unique",
      },
      {
        input: [["count_lines"], "a\nb\nc"],
        expected: "3",
        label: "Count lines",
      },
      {
        input: [["uppercase", "sort_lines", "unique", "count_lines"], "b\na\nb\na"],
        expected: "2",
        label: "Chain of four transforms",
      },
    ],
    solution: `function pipeSimulate(transforms, input) {
  let data = input;
  for (const t of transforms) {
    if (t === "uppercase") data = data.toUpperCase();
    else if (t === "reverse") data = data.split("").reverse().join("");
    else if (t === "sort_lines") data = data.split("\\n").sort().join("\\n");
    else if (t === "unique") data = [...new Set(data.split("\\n"))].join("\\n");
    else if (t === "count_lines") data = String(data.split("\\n").length);
  }
  return data;
}`,
  },
  {
    id: "os-process-tree",
    title: "Process Tree Construction",
    difficulty: "19-legendary",
    category: "Operating Systems",
    description:
      "Given a list of fork operations [[parentPid, childPid], ...], build a process tree and return it as a nested object. The root process (pid 1) is given. Return { pid: number, children: [...] } recursively. Children should be sorted by pid.",
    examples: [
      'processTree([[1,2],[1,3],[2,4]]) => { pid: 1, children: [{ pid: 2, children: [{ pid: 4, children: [] }] }, { pid: 3, children: [] }] }',
    ],
    constraints: [
      "Root is always pid 1",
      "No orphan processes",
    ],
    functionName: "processTree",
    starterCode: `function processTree(forks) {\n  // Build process tree from fork operations\n}`,
    testCases: [
      {
        input: [[[1, 2], [1, 3], [2, 4]]],
        expected: {
          pid: 1,
          children: [
            { pid: 2, children: [{ pid: 4, children: [] }] },
            { pid: 3, children: [] },
          ],
        },
        label: "Basic process tree",
      },
      {
        input: [[[1, 2], [2, 3], [3, 4]]],
        expected: {
          pid: 1,
          children: [
            { pid: 2, children: [{ pid: 3, children: [{ pid: 4, children: [] }] }] },
          ],
        },
        label: "Linear chain",
      },
    ],
    solution: `function processTree(forks) {
  const childMap = {};
  for (const [parent, child] of forks) {
    if (!childMap[parent]) childMap[parent] = [];
    childMap[parent].push(child);
  }
  function build(pid) {
    const children = (childMap[pid] || []).sort((a, b) => a - b).map(c => build(c));
    return { pid, children };
  }
  return build(1);
}`,
  },
  {
    id: "os-signal-handling",
    title: "Signal Handling Simulation",
    difficulty: "20-impossible",
    category: "Operating Systems",
    description:
      "Simulate Unix signal handling for a set of processes. Given processes with registered signal handlers and a sequence of signals, determine the outcome. Processes have: pid, handlers (map of signal to action: 'handle', 'ignore', 'default'). Default actions: SIGTERM='terminate', SIGSTOP='stop', SIGCONT='continue', SIGKILL='terminate' (cannot be caught). Return final process states as { pid: state } where state is 'running', 'stopped', or 'terminated'.",
    examples: [
      `signalSim([{pid:1, handlers:{SIGTERM:"handle", SIGSTOP:"default"}}], [[1,"SIGTERM"],[1,"SIGSTOP"]]) => { 1: "stopped" }`,
    ],
    constraints: [
      "SIGKILL always terminates regardless of handler",
      "Signals to terminated processes are ignored",
    ],
    functionName: "signalSim",
    starterCode: `function signalSim(processes, signals) {\n  // Simulate signal delivery and handling\n}`,
    testCases: [
      {
        input: [
          [{ pid: 1, handlers: { SIGTERM: "handle", SIGSTOP: "default" } }],
          [[1, "SIGTERM"], [1, "SIGSTOP"]],
        ],
        expected: { 1: "stopped" },
        label: "SIGTERM handled, SIGSTOP stops",
      },
      {
        input: [
          [{ pid: 1, handlers: { SIGKILL: "handle" } }, { pid: 2, handlers: {} }],
          [[1, "SIGKILL"], [2, "SIGTERM"]],
        ],
        expected: { 1: "terminated", 2: "terminated" },
        label: "SIGKILL cannot be caught",
      },
      {
        input: [
          [{ pid: 1, handlers: { SIGTERM: "ignore" } }],
          [[1, "SIGTERM"], [1, "SIGTERM"]],
        ],
        expected: { 1: "running" },
        label: "SIGTERM ignored",
      },
      {
        input: [
          [{ pid: 1, handlers: { SIGSTOP: "default", SIGCONT: "default" } }],
          [[1, "SIGSTOP"], [1, "SIGCONT"]],
        ],
        expected: { 1: "running" },
        label: "Stop then continue",
      },
    ],
    solution: `function signalSim(processes, signals) {
  const defaultActions = { SIGTERM: "terminate", SIGSTOP: "stop", SIGCONT: "continue", SIGKILL: "terminate" };
  const states = {};
  const handlers = {};
  for (const p of processes) { states[p.pid] = "running"; handlers[p.pid] = p.handlers; }
  for (const [pid, sig] of signals) {
    if (states[pid] === "terminated") continue;
    if (sig === "SIGKILL") { states[pid] = "terminated"; continue; }
    const handler = handlers[pid][sig] || "default";
    if (handler === "ignore") continue;
    if (handler === "handle") continue; // handled, process continues
    // default action
    const action = defaultActions[sig];
    if (action === "terminate") states[pid] = "terminated";
    else if (action === "stop") states[pid] = "stopped";
    else if (action === "continue") states[pid] = "running";
  }
  return states;
}`,
  },
  {
    id: "os-fork-exec",
    title: "Fork-Exec Simulation",
    difficulty: "20-impossible",
    category: "Operating Systems",
    description:
      "Simulate fork() and exec() system calls. Given a program as a list of instructions for process 1: ['compute', 'fork', 'exec progB', 'compute', 'wait', 'exit']. fork creates a child that continues from the next instruction. exec replaces the current process with a new program. wait blocks until all children exit. Return the order of events as [[pid, action], ...].",
    examples: [
      `forkExec(["compute", "fork", "compute", "exit"]) => [[1,"compute"],[1,"fork"],[1,"compute"],[2,"compute"],[1,"exit"],[2,"exit"]]`,
    ],
    constraints: [
      "Child gets next available pid",
      "Parent executes before child at each step",
      "exec replaces remaining instructions with new program",
    ],
    functionName: "forkExec",
    starterCode: `function forkExec(program) {\n  // Simulate fork and exec system calls\n}`,
    testCases: [
      {
        input: [["compute", "fork", "compute", "exit"]],
        expected: [[1, "compute"], [1, "fork"], [1, "compute"], [2, "compute"], [1, "exit"], [2, "exit"]],
        label: "Simple fork, both compute and exit",
      },
      {
        input: [["fork", "exit"]],
        expected: [[1, "fork"], [1, "exit"], [2, "exit"]],
        label: "Fork then immediate exit",
      },
      {
        input: [["compute", "exit"]],
        expected: [[1, "compute"], [1, "exit"]],
        label: "No fork",
      },
    ],
    solution: `function forkExec(program) {
  let nextPid = 2;
  const procs = [{ pid: 1, instructions: [...program], pc: 0 }];
  const events = [];
  while (procs.some(p => p.pc < p.instructions.length)) {
    for (let i = 0; i < procs.length; i++) {
      const p = procs[i];
      if (p.pc >= p.instructions.length) continue;
      const inst = p.instructions[p.pc];
      if (inst === "fork") {
        events.push([p.pid, "fork"]);
        const child = { pid: nextPid++, instructions: p.instructions.slice(p.pc + 1), pc: 0 };
        procs.push(child);
      } else if (inst.startsWith("exec ")) {
        events.push([p.pid, inst]);
      } else if (inst === "wait") {
        events.push([p.pid, "wait"]);
      } else {
        events.push([p.pid, inst]);
      }
      p.pc++;
    }
  }
  return events;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // Additional challenges to reach 80+
  // ═══════════════════════════════════════════════════════════
  {
    id: "os-context-switch-cost",
    title: "Context Switch Overhead",
    difficulty: "2-novice",
    category: "Operating Systems",
    description:
      "Given a schedule of process executions and a context switch time, calculate the total completion time including context switch overhead. Context switches occur between different consecutive processes. Given [[pid, burstTime], ...] and switchCost, return total time.",
    examples: [
      'contextSwitchCost([["P1",5],["P2",3],["P1",4]], 2) => 16',
    ],
    constraints: [
      "0 <= switchCost <= 10",
    ],
    functionName: "contextSwitchCost",
    starterCode: `function contextSwitchCost(schedule, switchCost) {\n  // Calculate total time including context switch overhead\n}`,
    testCases: [
      {
        input: [[["P1", 5], ["P2", 3], ["P1", 4]], 2],
        expected: 16,
        label: "Two switches",
      },
      {
        input: [[["P1", 5], ["P1", 3]], 2],
        expected: 8,
        label: "Same process, no switch",
      },
      {
        input: [[["P1", 1], ["P2", 1], ["P3", 1]], 1],
        expected: 5,
        label: "Three processes, two switches",
      },
    ],
    solution: `function contextSwitchCost(schedule, switchCost) {
  let total = 0;
  for (let i = 0; i < schedule.length; i++) {
    if (i > 0 && schedule[i][0] !== schedule[i - 1][0]) total += switchCost;
    total += schedule[i][1];
  }
  return total;
}`,
  },
  {
    id: "os-cpu-utilization",
    title: "CPU Utilization",
    difficulty: "3-basic",
    category: "Operating Systems",
    description:
      "Given a Gantt chart [[pid, start, end], ...] where pid can be 'idle', calculate CPU utilization as a percentage (0-100) rounded to 2 decimal places. Utilization = busy time / total time * 100.",
    examples: [
      'cpuUtilization([["P1",0,5],["idle",5,7],["P2",7,10]]) => 80',
    ],
    constraints: [
      "Gantt chart is sorted by start time",
      "No gaps or overlaps",
    ],
    functionName: "cpuUtilization",
    starterCode: `function cpuUtilization(gantt) {\n  // Calculate CPU utilization percentage\n}`,
    testCases: [
      {
        input: [[["P1", 0, 5], ["idle", 5, 7], ["P2", 7, 10]]],
        expected: 80,
        label: "80% utilization",
      },
      {
        input: [[["P1", 0, 10]]],
        expected: 100,
        label: "100% utilization",
      },
      {
        input: [[["idle", 0, 10]]],
        expected: 0,
        label: "0% utilization",
      },
    ],
    solution: `function cpuUtilization(gantt) {
  const total = gantt[gantt.length - 1][2] - gantt[0][1];
  const busy = gantt.filter(g => g[0] !== "idle").reduce((s, g) => s + (g[2] - g[1]), 0);
  return Math.round(busy / total * 10000) / 100;
}`,
  },
  {
    id: "os-preemptive-priority",
    title: "Preemptive Priority Scheduling",
    difficulty: "6-intermediate-low",
    category: "Operating Systems",
    description:
      "Implement preemptive priority scheduling. Given [[pid, arrivalTime, burstTime, priority], ...], at every time unit check if a higher-priority (lower number) process has arrived and preempt. Return the Gantt chart [[pid, start, end], ...] with merged consecutive same-process entries.",
    examples: [
      'preemptivePriority([["P1",0,4,2],["P2",1,2,1]]) => [["P1",0,1],["P2",1,3],["P1",3,6]]',
    ],
    constraints: [
      "Lower number = higher priority",
    ],
    functionName: "preemptivePriority",
    starterCode: `function preemptivePriority(processes) {\n  // Preemptive priority scheduling\n}`,
    testCases: [
      {
        input: [[["P1", 0, 4, 2], ["P2", 1, 2, 1]]],
        expected: [["P1", 0, 1], ["P2", 1, 3], ["P1", 3, 6]],
        label: "P2 preempts P1",
      },
      {
        input: [[["P1", 0, 3, 1], ["P2", 1, 2, 2]]],
        expected: [["P1", 0, 3], ["P2", 3, 5]],
        label: "No preemption (P1 higher priority)",
      },
    ],
    solution: `function preemptivePriority(processes) {
  const procs = processes.map(([id, arr, burst, pri]) => ({ id, arr, rem: burst, pri }));
  const chart = [];
  let time = 0, completed = 0, n = procs.length;
  while (completed < n) {
    const avail = procs.filter(p => p.arr <= time && p.rem > 0);
    if (avail.length === 0) { time = Math.min(...procs.filter(p => p.rem > 0).map(p => p.arr)); continue; }
    avail.sort((a, b) => a.pri - b.pri || a.arr - b.arr || a.id.localeCompare(b.id));
    const pick = avail[0];
    if (chart.length && chart[chart.length - 1][0] === pick.id) {
      chart[chart.length - 1][2] = time + 1;
    } else {
      chart.push([pick.id, time, time + 1]);
    }
    pick.rem--;
    time++;
    if (pick.rem === 0) completed++;
  }
  return chart;
}`,
  },
  {
    id: "os-response-time",
    title: "Calculate Response Time",
    difficulty: "4-easy",
    category: "Operating Systems",
    description:
      "Given a Gantt chart [[pid, start, end], ...] and process arrival times as {pid: arrivalTime}, compute the response time for each process. Response time = first time the process gets CPU - arrival time. Return an object { pid: responseTime }.",
    examples: [
      'responseTime([["P1",0,3],["P2",3,5]], {"P1":0,"P2":1}) => {"P1":0,"P2":2}',
    ],
    constraints: [
      "All pids in the Gantt chart have an arrival time",
    ],
    functionName: "responseTime",
    starterCode: `function responseTime(gantt, arrivals) {\n  // Calculate response time for each process\n}`,
    testCases: [
      {
        input: [[["P1", 0, 3], ["P2", 3, 5]], { P1: 0, P2: 1 }],
        expected: { P1: 0, P2: 2 },
        label: "Basic response times",
      },
      {
        input: [[["P2", 0, 2], ["P1", 2, 5], ["P2", 5, 6]], { P1: 0, P2: 0 }],
        expected: { P1: 2, P2: 0 },
        label: "P1 waits for P2",
      },
    ],
    solution: `function responseTime(gantt, arrivals) {
  const result = {};
  for (const [pid, start] of gantt) {
    if (!(pid in result)) {
      result[pid] = start - arrivals[pid];
    }
  }
  return result;
}`,
  },
  {
    id: "os-multilevel-queue",
    title: "Multilevel Queue Scheduling",
    difficulty: "5-elementary",
    category: "Operating Systems",
    description:
      "Implement a 2-level queue: system processes (priority queue, higher priority) and user processes (FCFS). Given [[pid, arrivalTime, burstTime, type], ...] where type is 'system' or 'user', system processes always run before user processes. Within system, use non-preemptive priority (lower pid = higher priority). Return execution order.",
    examples: [
      'multilevelQueue([["P1",0,3,"user"],["P2",1,2,"system"],["P3",2,1,"user"]]) => ["P1","P2","P3"]',
    ],
    constraints: [
      "Non-preemptive within each level",
    ],
    functionName: "multilevelQueue",
    starterCode: `function multilevelQueue(processes) {\n  // Two-level queue: system before user\n}`,
    testCases: [
      {
        input: [[["P1", 0, 3, "user"], ["P2", 1, 2, "system"], ["P3", 2, 1, "user"]]],
        expected: ["P1", "P2", "P3"],
        label: "P1 already running, then system P2, then user P3",
      },
      {
        input: [[["P1", 0, 2, "system"], ["P2", 0, 3, "system"], ["P3", 0, 1, "user"]]],
        expected: ["P1", "P2", "P3"],
        label: "System processes first by pid",
      },
    ],
    solution: `function multilevelQueue(processes) {
  const procs = processes.map(([id, arr, burst, type]) => ({ id, arr, burst, type, done: false }));
  const order = [];
  let time = 0, completed = 0;
  while (completed < procs.length) {
    const sysAvail = procs.filter(p => !p.done && p.arr <= time && p.type === "system");
    const usrAvail = procs.filter(p => !p.done && p.arr <= time && p.type === "user");
    let pick;
    if (sysAvail.length) {
      sysAvail.sort((a, b) => a.id.localeCompare(b.id));
      pick = sysAvail[0];
    } else if (usrAvail.length) {
      usrAvail.sort((a, b) => a.arr - b.arr || a.id.localeCompare(b.id));
      pick = usrAvail[0];
    } else {
      time = Math.min(...procs.filter(p => !p.done).map(p => p.arr));
      continue;
    }
    order.push(pick.id);
    time += pick.burst;
    pick.done = true;
    completed++;
  }
  return order;
}`,
  },
  {
    id: "os-deadlock-avoidance-check",
    title: "Safe State After Allocation",
    difficulty: "9-advanced-low",
    category: "Operating Systems",
    description:
      "Given current available resources, allocation matrix, max matrix, and a proposed new process with its max demand, determine if admitting the new process keeps the system in a safe state. Return true/false.",
    examples: [
      "canAdmit([2,1], [[1,0],[0,1]], [[2,1],[1,1]], [1,1]) => true",
    ],
    constraints: [
      "New process starts with 0 allocation",
    ],
    functionName: "canAdmit",
    starterCode: `function canAdmit(available, allocation, max, newProcessMax) {\n  // Check if admitting new process is safe\n}`,
    testCases: [
      {
        input: [[2, 1], [[1, 0], [0, 1]], [[2, 1], [1, 1]], [1, 1]],
        expected: true,
        label: "Safe to admit",
      },
      {
        input: [[0, 0], [[1, 0], [0, 1]], [[1, 1], [1, 1]], [1, 1]],
        expected: false,
        label: "Unsafe - no resources available",
      },
    ],
    solution: `function canAdmit(available, allocation, max, newProcessMax) {
  const newAlloc = [...allocation, new Array(available.length).fill(0)];
  const newMax = [...max, newProcessMax];
  const n = newAlloc.length, m = available.length;
  const need = newMax.map((r, i) => r.map((v, j) => v - newAlloc[i][j]));
  const work = [...available];
  const finish = new Array(n).fill(false);
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < n; i++) {
      if (finish[i]) continue;
      let ok = true;
      for (let j = 0; j < m; j++) { if (need[i][j] > work[j]) { ok = false; break; } }
      if (ok) { for (let j = 0; j < m; j++) work[j] += newAlloc[i][j]; finish[i] = true; changed = true; }
    }
  }
  return finish.every(Boolean);
}`,
  },
  {
    id: "os-memory-compaction",
    title: "Memory Compaction",
    difficulty: "11-advanced-high",
    category: "Operating Systems",
    description:
      "Given a memory map [[pid|'free', start, size], ...], perform compaction by moving all allocated blocks to the beginning of memory (maintaining their order) and merging all free space at the end. Return the new memory map.",
    examples: [
      `compact([["P1",0,100],["free",100,50],["P2",150,200],["free",350,100]]) => [["P1",0,100],["P2",100,200],["free",300,150]]`,
    ],
    constraints: [
      "Memory map is sorted by start address",
    ],
    functionName: "compact",
    starterCode: `function compact(memoryMap) {\n  // Compact memory by moving all processes to the beginning\n}`,
    testCases: [
      {
        input: [[["P1", 0, 100], ["free", 100, 50], ["P2", 150, 200], ["free", 350, 100]]],
        expected: [["P1", 0, 100], ["P2", 100, 200], ["free", 300, 150]],
        label: "Compact two free regions",
      },
      {
        input: [[["free", 0, 50], ["P1", 50, 100]]],
        expected: [["P1", 0, 100], ["free", 100, 50]],
        label: "Free space at start",
      },
    ],
    solution: `function compact(memoryMap) {
  const allocated = memoryMap.filter(b => b[0] !== "free");
  const totalFree = memoryMap.filter(b => b[0] === "free").reduce((s, b) => s + b[2], 0);
  const result = [];
  let pos = 0;
  for (const [pid, , size] of allocated) {
    result.push([pid, pos, size]);
    pos += size;
  }
  if (totalFree > 0) result.push(["free", pos, totalFree]);
  return result;
}`,
  },
  {
    id: "os-buddy-system",
    title: "Buddy System Allocation",
    difficulty: "12-expert-low",
    category: "Operating Systems",
    description:
      "Simulate the buddy system memory allocation. Total memory is a power of 2. Allocations are rounded up to the nearest power of 2. Track free blocks by size. Operations: ['alloc', id, size] or ['free', id]. Return the list of free block sizes (sorted descending) after all operations.",
    examples: [
      `buddySystem(1024, [["alloc","A",100],["alloc","B",240],["free","A"]]) => [128, 256, 256]`,
    ],
    constraints: [
      "Total memory is a power of 2 (128 to 4096)",
      "Minimum block size is 1",
    ],
    functionName: "buddySystem",
    starterCode: `function buddySystem(totalMem, operations) {\n  // Buddy system allocation, return free block sizes\n}`,
    testCases: [
      {
        input: [1024, [["alloc", "A", 100], ["alloc", "B", 240], ["free", "A"]]],
        expected: [256, 256, 128],
        label: "Alloc 128 and 256, free 128",
      },
      {
        input: [256, [["alloc", "A", 50], ["alloc", "B", 50], ["free", "A"], ["free", "B"]]],
        expected: [256],
        label: "Alloc and free both, buddies merge",
      },
    ],
    solution: `function buddySystem(totalMem, operations) {
  function nextPow2(n) { let p = 1; while (p < n) p *= 2; return p; }
  // Track free list and allocations
  const freeBlocks = []; // [{start, size}]
  freeBlocks.push({ start: 0, size: totalMem });
  const allocations = {}; // id -> {start, size}

  for (const op of operations) {
    if (op[0] === "alloc") {
      const [, id, reqSize] = op;
      const size = nextPow2(reqSize);
      // Find smallest free block >= size
      freeBlocks.sort((a, b) => a.size - b.size || a.start - b.start);
      const idx = freeBlocks.findIndex(b => b.size >= size);
      if (idx === -1) continue;
      let block = freeBlocks.splice(idx, 1)[0];
      // Split until we get the right size
      while (block.size > size) {
        const half = block.size / 2;
        freeBlocks.push({ start: block.start + half, size: half });
        block = { start: block.start, size: half };
      }
      allocations[id] = block;
    } else {
      const [, id] = op;
      if (!allocations[id]) continue;
      let block = allocations[id];
      delete allocations[id];
      freeBlocks.push(block);
      // Merge buddies
      let merged = true;
      while (merged) {
        merged = false;
        for (let i = 0; i < freeBlocks.length; i++) {
          const b = freeBlocks[i];
          const buddyAddr = b.start ^ b.size; // XOR to find buddy address
          const j = freeBlocks.findIndex((b2, idx) => idx !== i && b2.start === buddyAddr && b2.size === b.size);
          if (j >= 0) {
            const newStart = Math.min(b.start, freeBlocks[j].start);
            const newSize = b.size * 2;
            freeBlocks.splice(Math.max(i, j), 1);
            freeBlocks.splice(Math.min(i, j), 1);
            freeBlocks.push({ start: newStart, size: newSize });
            merged = true;
            break;
          }
        }
      }
    }
  }
  return freeBlocks.map(b => b.size).sort((a, b) => b - a);
}`,
  },
  {
    id: "os-page-table-multilevel",
    title: "Two-Level Page Table Lookup",
    difficulty: "13-expert",
    category: "Operating Systems",
    description:
      "Simulate a two-level page table. Given a logical address, outerPageBits, innerPageBits, and offsetBits, split the address into outer page number, inner page number, and offset. Then look up: outerTable[outerPage] gives the inner table index, innerTables[innerTableIndex][innerPage] gives the frame number. Return the physical address or -1 for page fault (any entry is -1).",
    examples: [
      "twoLevelLookup(12345, 4, 4, 8, [0, 1, -1, 2], [[5, 3, -1, 7], [1, 2, 6, 0], [4, 8, 9, 3]]) => 1337",
    ],
    constraints: [
      "outerPageBits + innerPageBits + offsetBits = address bit width",
    ],
    functionName: "twoLevelLookup",
    starterCode: `function twoLevelLookup(logicalAddr, outerBits, innerBits, offsetBits, outerTable, innerTables) {\n  // Two-level page table address translation\n}`,
    testCases: [
      {
        input: [
          12345, 4, 4, 8,
          [0, 1, -1, 2],
          [[5, 3, -1, 7], [1, 2, 6, 0], [4, 8, 9, 3]],
        ],
        expected: -1,
        label: "Page fault in inner table",
      },
      {
        input: [
          256, 2, 2, 4,
          [0, 1],
          [[10, 20, 30, 40], [50, 60, 70, 80]],
        ],
        expected: 10 * 16,
        label: "Simple two-level lookup",
      },
    ],
    solution: `function twoLevelLookup(logicalAddr, outerBits, innerBits, offsetBits, outerTable, innerTables) {
  const offset = logicalAddr & ((1 << offsetBits) - 1);
  const innerPage = (logicalAddr >> offsetBits) & ((1 << innerBits) - 1);
  const outerPage = (logicalAddr >> (offsetBits + innerBits)) & ((1 << outerBits) - 1);
  if (outerPage >= outerTable.length || outerTable[outerPage] === -1) return -1;
  const innerTableIdx = outerTable[outerPage];
  if (innerPage >= innerTables[innerTableIdx].length || innerTables[innerTableIdx][innerPage] === -1) return -1;
  const frame = innerTables[innerTableIdx][innerPage];
  return frame * (1 << offsetBits) + offset;
}`,
  },
  {
    id: "os-belady-anomaly",
    title: "Detect Belady's Anomaly",
    difficulty: "14-expert-high",
    category: "Operating Systems",
    description:
      "Belady's anomaly occurs when increasing the number of frames increases page faults under FIFO. Given a reference string and a range of frame counts [minFrames, maxFrames], check if Belady's anomaly occurs (more faults with more frames for any consecutive pair). Return the first pair [f, f+1] where faults(f+1) > faults(f), or null if no anomaly.",
    examples: [
      "beladyAnomaly([1,2,3,4,1,2,5,1,2,3,4,5], 3, 5) => [3, 4]",
    ],
    constraints: [
      "Uses FIFO page replacement",
    ],
    functionName: "beladyAnomaly",
    starterCode: `function beladyAnomaly(refString, minFrames, maxFrames) {\n  // Detect Belady's anomaly in FIFO\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3, 5],
        expected: [3, 4],
        label: "Classic Belady's anomaly",
      },
      {
        input: [[1, 2, 3, 1, 2, 3], 1, 4],
        expected: null,
        label: "No anomaly",
      },
    ],
    solution: `function beladyAnomaly(refString, minFrames, maxFrames) {
  function fifoFaults(refs, frames) {
    const mem = [];
    let faults = 0;
    for (const page of refs) {
      if (!mem.includes(page)) { faults++; if (mem.length >= frames) mem.shift(); mem.push(page); }
    }
    return faults;
  }
  let prevFaults = fifoFaults(refString, minFrames);
  for (let f = minFrames + 1; f <= maxFrames; f++) {
    const faults = fifoFaults(refString, f);
    if (faults > prevFaults) return [f - 1, f];
    prevFaults = faults;
  }
  return null;
}`,
  },
  {
    id: "os-virtual-to-physical",
    title: "Virtual Address Space Mapping",
    difficulty: "15-master-low",
    category: "Operating Systems",
    description:
      "Given a virtual address space layout with segments (code, data, heap, stack), each with base and limit, and a virtual address, determine which segment it belongs to and compute the physical address. Segments: [{name, virtualBase, physicalBase, limit}]. Return {segment: string, physicalAddress: number} or {segment: 'fault', physicalAddress: -1} if out of bounds.",
    examples: [
      `segmentTranslate([{name:"code",virtualBase:0,physicalBase:1000,limit:500}], 100) => {segment:"code",physicalAddress:1100}`,
    ],
    constraints: [
      "Segments do not overlap in virtual space",
    ],
    functionName: "segmentTranslate",
    starterCode: `function segmentTranslate(segments, virtualAddr) {\n  // Translate virtual address using segmentation\n}`,
    testCases: [
      {
        input: [
          [{ name: "code", virtualBase: 0, physicalBase: 1000, limit: 500 }, { name: "data", virtualBase: 500, physicalBase: 3000, limit: 300 }],
          600,
        ],
        expected: { segment: "data", physicalAddress: 3100 },
        label: "Data segment",
      },
      {
        input: [
          [{ name: "code", virtualBase: 0, physicalBase: 1000, limit: 500 }],
          600,
        ],
        expected: { segment: "fault", physicalAddress: -1 },
        label: "Segmentation fault",
      },
    ],
    solution: `function segmentTranslate(segments, virtualAddr) {
  for (const seg of segments) {
    if (virtualAddr >= seg.virtualBase && virtualAddr < seg.virtualBase + seg.limit) {
      const offset = virtualAddr - seg.virtualBase;
      return { segment: seg.name, physicalAddress: seg.physicalBase + offset };
    }
  }
  return { segment: "fault", physicalAddress: -1 };
}`,
  },
  {
    id: "os-page-replacement-compare",
    title: "Compare Page Replacement Algorithms",
    difficulty: "15-master-low",
    category: "Operating Systems",
    description:
      "Given a reference string and number of frames, compute page faults for FIFO, LRU, and Optimal. Return {fifo: n, lru: n, optimal: n}.",
    examples: [
      "comparePageAlgs([7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1], 3) => {fifo:15,lru:12,optimal:9}",
    ],
    constraints: [
      "1 <= frames <= 10",
    ],
    functionName: "comparePageAlgs",
    starterCode: `function comparePageAlgs(refString, frames) {\n  // Compare FIFO, LRU, and Optimal page replacement\n}`,
    testCases: [
      {
        input: [[7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], 3],
        expected: { fifo: 15, lru: 12, optimal: 9 },
        label: "Classic comparison",
      },
      {
        input: [[1, 2, 3, 4], 4],
        expected: { fifo: 4, lru: 4, optimal: 4 },
        label: "All algorithms equal (enough frames)",
      },
    ],
    solution: `function comparePageAlgs(refString, frames) {
  function fifo(refs, f) { const m = []; let c = 0; for (const p of refs) { if (!m.includes(p)) { c++; if (m.length >= f) m.shift(); m.push(p); } } return c; }
  function lru(refs, f) { const m = []; let c = 0; for (const p of refs) { const i = m.indexOf(p); if (i >= 0) { m.splice(i, 1); m.push(p); } else { c++; if (m.length >= f) m.shift(); m.push(p); } } return c; }
  function optimal(refs, f) { const m = []; let c = 0; for (let i = 0; i < refs.length; i++) { if (m.includes(refs[i])) continue; c++; if (m.length < f) { m.push(refs[i]); continue; } let far = -1, v = 0; for (let j = 0; j < m.length; j++) { const nx = refs.indexOf(m[j], i + 1); if (nx === -1) { v = j; break; } if (nx > far) { far = nx; v = j; } } m[v] = refs[i]; } return c; }
  return { fifo: fifo(refString, frames), lru: lru(refString, frames), optimal: optimal(refString, frames) };
}`,
  },
  {
    id: "os-inverted-page-table",
    title: "Inverted Page Table Lookup",
    difficulty: "16-master",
    category: "Operating Systems",
    description:
      "Simulate an inverted page table. The table has one entry per physical frame: [{pid, pageNum}, ...]. Given a process id and virtual page number, search the table for a match. Return the frame number (index) or -1 if not found. Also return the number of entries searched (for performance analysis). Return { frame: number, searched: number }.",
    examples: [
      'invertedLookup([{pid:1,page:3},{pid:2,page:0},{pid:1,page:0}], 1, 0) => { frame: 2, searched: 3 }',
    ],
    constraints: [
      "Linear search through the table",
    ],
    functionName: "invertedLookup",
    starterCode: `function invertedLookup(table, pid, pageNum) {\n  // Search inverted page table\n}`,
    testCases: [
      {
        input: [[{ pid: 1, page: 3 }, { pid: 2, page: 0 }, { pid: 1, page: 0 }], 1, 0],
        expected: { frame: 2, searched: 3 },
        label: "Found at end of table",
      },
      {
        input: [[{ pid: 1, page: 0 }, { pid: 2, page: 0 }], 3, 0],
        expected: { frame: -1, searched: 2 },
        label: "Not found",
      },
    ],
    solution: `function invertedLookup(table, pid, pageNum) {
  for (let i = 0; i < table.length; i++) {
    if (table[i].pid === pid && table[i].page === pageNum) {
      return { frame: i, searched: i + 1 };
    }
  }
  return { frame: -1, searched: table.length };
}`,
  },
  {
    id: "os-fat-free-blocks",
    title: "FAT Free Block Management",
    difficulty: "17-master-high",
    category: "Operating Systems",
    description:
      "Given a FAT table where 0 means free and non-zero means allocated (next block or -1 for end), implement allocating n contiguous or non-contiguous blocks. Find n free blocks (first-fit), chain them together in the FAT, and return the updated FAT and the starting block. Return { fat: number[], startBlock: number } or { fat: number[], startBlock: -1 } if not enough free blocks.",
    examples: [
      'fatAlloc([0, -1, 0, 0, -1], 2) => { fat: [2, -1, -1, 0, -1], startBlock: 0 }',
    ],
    constraints: [
      "0 = free block in FAT",
    ],
    functionName: "fatAlloc",
    starterCode: `function fatAlloc(fat, numBlocks) {\n  // Allocate blocks in FAT\n}`,
    testCases: [
      {
        input: [[0, -1, 0, 0, -1], 2],
        expected: { fat: [2, -1, -1, 0, -1], startBlock: 0 },
        label: "Allocate 2 blocks from FAT",
      },
      {
        input: [[-1, -1, -1], 1],
        expected: { fat: [-1, -1, -1], startBlock: -1 },
        label: "No free blocks",
      },
      {
        input: [[0, 0, 0], 3],
        expected: { fat: [1, 2, -1], startBlock: 0 },
        label: "Allocate all blocks",
      },
    ],
    solution: `function fatAlloc(fat, numBlocks) {
  const newFat = [...fat];
  const freeBlocks = [];
  for (let i = 0; i < newFat.length; i++) {
    if (newFat[i] === 0) freeBlocks.push(i);
    if (freeBlocks.length === numBlocks) break;
  }
  if (freeBlocks.length < numBlocks) return { fat: [...fat], startBlock: -1 };
  for (let i = 0; i < freeBlocks.length - 1; i++) {
    newFat[freeBlocks[i]] = freeBlocks[i + 1];
  }
  newFat[freeBlocks[freeBlocks.length - 1]] = -1;
  return { fat: newFat, startBlock: freeBlocks[0] };
}`,
  },
  {
    id: "os-disk-look",
    title: "Disk Scheduling - LOOK",
    difficulty: "18-grandmaster",
    category: "Operating Systems",
    description:
      "Implement LOOK disk scheduling (like SCAN but doesn't go to the end of the disk). The head reverses direction at the last request in the current direction. Return total head movement.",
    examples: [
      'diskLOOK(199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "up") => 299',
    ],
    constraints: [
      "direction is 'up' or 'down'",
    ],
    functionName: "diskLOOK",
    starterCode: `function diskLOOK(maxTrack, head, requests, direction) {\n  // LOOK disk scheduling (no end-to-end sweep)\n}`,
    testCases: [
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "up"],
        expected: 299,
        label: "LOOK going up",
      },
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67], "down"],
        expected: 205,
        label: "LOOK going down",
      },
    ],
    solution: `function diskLOOK(maxTrack, head, requests, direction) {
  const sorted = [...requests].sort((a, b) => a - b);
  let total = 0;
  if (direction === "up") {
    const upper = sorted.filter(r => r >= head);
    const lower = sorted.filter(r => r < head).reverse();
    const order = [...upper, ...lower];
    let pos = head;
    for (const r of order) { total += Math.abs(r - pos); pos = r; }
  } else {
    const lower = sorted.filter(r => r <= head).reverse();
    const upper = sorted.filter(r => r > head);
    const order = [...lower, ...upper];
    let pos = head;
    for (const r of order) { total += Math.abs(r - pos); pos = r; }
  }
  return total;
}`,
  },
  {
    id: "os-process-scheduling-comparison",
    title: "Scheduling Algorithm Comparison",
    difficulty: "7-intermediate",
    category: "Operating Systems",
    description:
      "Given processes [[pid, arrivalTime, burstTime], ...], compute the average turnaround time for FCFS, SJF (non-preemptive), and SRTF (preemptive). Return { fcfs: number, sjf: number, srtf: number } rounded to 2 decimal places.",
    examples: [
      'scheduleCompare([["P1",0,8],["P2",1,4],["P3",2,2],["P4",3,1]]) => { fcfs: 10.25, sjf: 6.5, srtf: 5.75 }',
    ],
    constraints: [
      "1 <= processes.length <= 10",
    ],
    functionName: "scheduleCompare",
    starterCode: `function scheduleCompare(processes) {\n  // Compare avg turnaround for FCFS, SJF, SRTF\n}`,
    testCases: [
      {
        input: [[["P1", 0, 8], ["P2", 1, 4], ["P3", 2, 2], ["P4", 3, 1]]],
        expected: { fcfs: 10.25, sjf: 6.5, srtf: 5.75 },
        label: "Four processes comparison",
      },
      {
        input: [[["P1", 0, 3], ["P2", 0, 3]]],
        expected: { fcfs: 4.5, sjf: 4.5, srtf: 4.5 },
        label: "Equal burst, all same",
      },
    ],
    solution: `function scheduleCompare(processes) {
  const r = (v) => Math.round(v * 100) / 100;
  // FCFS
  const fcfsProcs = processes.map(([id,a,b]) => ({id,a,b})).sort((a,b) => a.a - b.a || a.id.localeCompare(b.id));
  let t = 0, fcfsTotal = 0;
  for (const p of fcfsProcs) { t = Math.max(t, p.a) + p.b; fcfsTotal += t - p.a; }
  // SJF
  const sjfProcs = processes.map(([id,a,b]) => ({id,a,b,done:false}));
  t = 0; let sjfTotal = 0, comp = 0;
  while (comp < sjfProcs.length) {
    const avail = sjfProcs.filter(p => !p.done && p.a <= t);
    if (!avail.length) { t = Math.min(...sjfProcs.filter(p=>!p.done).map(p=>p.a)); continue; }
    avail.sort((a,b) => a.b - b.b || a.a - b.a);
    const pick = avail[0]; t += pick.b; sjfTotal += t - pick.a; pick.done = true; comp++;
  }
  // SRTF
  const srtfProcs = processes.map(([id,a,b]) => ({id,a,rem:b,b}));
  t = 0; let srtfTotal = 0; comp = 0;
  while (comp < srtfProcs.length) {
    const avail = srtfProcs.filter(p => p.a <= t && p.rem > 0);
    if (!avail.length) { t = Math.min(...srtfProcs.filter(p=>p.rem>0).map(p=>p.a)); continue; }
    avail.sort((a,b) => a.rem - b.rem || a.a - b.a);
    const pick = avail[0]; pick.rem--; t++;
    if (pick.rem === 0) { srtfTotal += t - pick.a; comp++; }
  }
  const n = processes.length;
  return { fcfs: r(fcfsTotal/n), sjf: r(sjfTotal/n), srtf: r(srtfTotal/n) };
}`,
  },
  {
    id: "os-race-condition",
    title: "Race Condition Detector",
    difficulty: "7-intermediate",
    category: "Operating Systems",
    description:
      "Given a list of operations from multiple threads on shared variables [[thread, op, variable, value?], ...] where op is 'read' or 'write', detect if there are any potential race conditions. A race condition exists when two threads access the same variable and at least one is a write, with no synchronization between them. Return all variables that have race conditions, sorted alphabetically.",
    examples: [
      `raceDetect([["T1","write","x",1],["T2","read","x"],["T1","write","y",2]]) => ["x"]`,
    ],
    constraints: [
      "Assume no synchronization exists between threads",
    ],
    functionName: "raceDetect",
    starterCode: `function raceDetect(operations) {\n  // Detect variables with race conditions\n}`,
    testCases: [
      {
        input: [[["T1", "write", "x", 1], ["T2", "read", "x"], ["T1", "write", "y", 2]]],
        expected: ["x"],
        label: "Race on x, y accessed by one thread",
      },
      {
        input: [[["T1", "read", "x"], ["T2", "read", "x"]]],
        expected: [],
        label: "Both reads, no race",
      },
      {
        input: [[["T1", "write", "x", 1], ["T2", "write", "x", 2], ["T1", "write", "y", 1], ["T2", "read", "y"]]],
        expected: ["x", "y"],
        label: "Race on both variables",
      },
    ],
    solution: `function raceDetect(operations) {
  const access = {}; // variable -> { threads: Set, hasWrite: bool }
  for (const [thread, op, variable] of operations) {
    if (!access[variable]) access[variable] = { threads: new Set(), hasWrite: false };
    access[variable].threads.add(thread);
    if (op === "write") access[variable].hasWrite = true;
  }
  return Object.keys(access).filter(v => access[v].threads.size > 1 && access[v].hasWrite).sort();
}`,
  },
  {
    id: "os-resource-wait-graph",
    title: "Wait-For Graph",
    difficulty: "10-advanced",
    category: "Operating Systems",
    description:
      "Build a wait-for graph from resource allocation. Given holds (process holds resource) and waits (process waits for resource), create a wait-for graph between processes. Process Pi waits-for Pj if Pi waits for a resource held by Pj. Detect if there is a cycle. Return the cycle as array of pids or empty array if no cycle.",
    examples: [
      `waitForGraph([["P1","R1"],["P2","R2"]], [["P1","R2"],["P2","R1"]]) => ["P1","P2"]`,
    ],
    constraints: [
      "Single instance resources",
    ],
    functionName: "waitForGraph",
    starterCode: `function waitForGraph(holds, waits) {\n  // Build wait-for graph and detect cycle\n}`,
    testCases: [
      {
        input: [[["P1", "R1"], ["P2", "R2"]], [["P1", "R2"], ["P2", "R1"]]],
        expected: ["P1", "P2"],
        label: "Simple circular wait",
      },
      {
        input: [[["P1", "R1"]], [["P2", "R1"]]],
        expected: [],
        label: "P2 waits for P1, no cycle",
      },
      {
        input: [[["P1", "R1"], ["P2", "R2"], ["P3", "R3"]], [["P1", "R2"], ["P2", "R3"], ["P3", "R1"]]],
        expected: ["P1", "P2", "P3"],
        label: "Three-way circular wait",
      },
    ],
    solution: `function waitForGraph(holds, waits) {
  const heldBy = {}; // resource -> process
  for (const [pid, res] of holds) heldBy[res] = pid;
  const adj = {}; // process -> [processes it waits for]
  for (const [pid, res] of waits) {
    if (heldBy[res]) {
      if (!adj[pid]) adj[pid] = [];
      adj[pid].push(heldBy[res]);
    }
  }
  // DFS to find cycle
  const all = new Set([...holds.map(h => h[0]), ...waits.map(w => w[0])]);
  for (const start of all) {
    const visited = new Set();
    const path = [];
    function dfs(node) {
      if (visited.has(node)) {
        const idx = path.indexOf(node);
        if (idx >= 0) return path.slice(idx);
        return null;
      }
      visited.add(node);
      path.push(node);
      for (const nb of (adj[node] || [])) {
        const cycle = dfs(nb);
        if (cycle) return cycle;
      }
      path.pop();
      return null;
    }
    const cycle = dfs(start);
    if (cycle) return cycle;
  }
  return [];
}`,
  },
  {
    id: "os-disk-compare",
    title: "Compare Disk Scheduling Algorithms",
    difficulty: "19-legendary",
    category: "Operating Systems",
    description:
      "Given disk parameters and requests, compare total head movement for FCFS, SSTF, SCAN(up), and C-SCAN(up). Return { fcfs: n, sstf: n, scan: n, cscan: n }.",
    examples: [
      'diskCompare(199, 50, [98, 183, 37, 122, 14, 124, 65, 67]) => { fcfs: 640, sstf: 236, scan: 331, cscan: 395 }',
    ],
    constraints: [
      "0 <= requests[i] <= maxTrack",
    ],
    functionName: "diskCompare",
    starterCode: `function diskCompare(maxTrack, head, requests) {\n  // Compare all disk scheduling algorithms\n}`,
    testCases: [
      {
        input: [199, 50, [98, 183, 37, 122, 14, 124, 65, 67]],
        expected: { fcfs: 640, sstf: 236, scan: 331, cscan: 395 },
        label: "Classic disk scheduling comparison",
      },
    ],
    solution: `function diskCompare(maxTrack, head, requests) {
  // FCFS
  let fcfs = 0, pos = head;
  for (const r of requests) { fcfs += Math.abs(r - pos); pos = r; }
  // SSTF
  let sstf = 0; pos = head;
  const pend = [...requests];
  while (pend.length) {
    pend.sort((a, b) => Math.abs(a - pos) - Math.abs(b - pos) || a - b);
    sstf += Math.abs(pend[0] - pos); pos = pend[0]; pend.shift();
  }
  // SCAN up
  const sorted = [...requests].sort((a, b) => a - b);
  let scan = 0; pos = head;
  const upper = sorted.filter(r => r >= head);
  const lower = sorted.filter(r => r < head).reverse();
  for (const r of [...upper, maxTrack, ...lower]) { scan += Math.abs(r - pos); pos = r; }
  // C-SCAN up
  let cscan = 0; pos = head;
  const upperC = sorted.filter(r => r >= head);
  const lowerC = sorted.filter(r => r < head);
  for (const r of [...upperC, maxTrack, 0, ...lowerC]) { cscan += Math.abs(r - pos); pos = r; }
  return { fcfs, sstf, scan, cscan };
}`,
  },
  {
    id: "os-process-orphan-zombie",
    title: "Orphan and Zombie Process Detection",
    difficulty: "20-impossible",
    category: "Operating Systems",
    description:
      "Given a sequence of events: ['fork', parentPid, childPid], ['exit', pid], ['wait', parentPid] (reaps one zombie child). After all events, return { orphans: pid[], zombies: pid[] } sorted. An orphan's parent exited (re-parented to init/pid 1). A zombie has exited but not been waited on by parent.",
    examples: [
      `processStatus([["fork",1,2],["fork",1,3],["exit",2],["exit",1]]) => { orphans: [3], zombies: [2] }`,
    ],
    constraints: [
      "PID 1 (init) never exits",
      "wait reaps the oldest zombie child",
    ],
    functionName: "processStatus",
    starterCode: `function processStatus(events) {\n  // Detect orphan and zombie processes\n}`,
    testCases: [
      {
        input: [[["fork", 1, 2], ["fork", 1, 3], ["exit", 2], ["exit", 1]]],
        expected: { orphans: [3], zombies: [2] },
        label: "One orphan, one zombie",
      },
      {
        input: [[["fork", 1, 2], ["exit", 2], ["wait", 1]]],
        expected: { orphans: [], zombies: [] },
        label: "Properly waited zombie is cleaned",
      },
      {
        input: [[["fork", 1, 2], ["fork", 2, 3], ["exit", 2]]],
        expected: { orphans: [3], zombies: [2] },
        label: "Child of exited process becomes orphan",
      },
    ],
    solution: `function processStatus(events) {
  const parent = {}; // child -> parent
  const alive = new Set([1]);
  const exited = new Set();
  const children = { 1: [] }; // parent -> [children]
  const zombies = new Set();

  for (const event of events) {
    if (event[0] === "fork") {
      const [, ppid, cpid] = event;
      parent[cpid] = ppid;
      alive.add(cpid);
      if (!children[ppid]) children[ppid] = [];
      children[ppid].push(cpid);
    } else if (event[0] === "exit") {
      const pid = event[1];
      alive.delete(pid);
      exited.add(pid);
      zombies.add(pid);
      // Re-parent children to init (pid 1)
      if (children[pid]) {
        for (const c of children[pid]) {
          parent[c] = 1;
          if (!children[1]) children[1] = [];
          children[1].push(c);
        }
        children[pid] = [];
      }
    } else if (event[0] === "wait") {
      const ppid = event[1];
      // Find oldest zombie child
      const zombieChildren = (children[ppid] || []).filter(c => zombies.has(c));
      if (zombieChildren.length) {
        const reaped = zombieChildren[0];
        zombies.delete(reaped);
        children[ppid] = children[ppid].filter(c => c !== reaped);
      }
    }
  }
  const orphans = [];
  for (const [cpid, ppid] of Object.entries(parent)) {
    const cp = Number(cpid);
    if (cp !== 1 && exited.has(ppid) && alive.has(cp)) orphans.push(cp);
  }
  return {
    orphans: orphans.sort((a, b) => a - b),
    zombies: [...zombies].filter(z => z !== 1).sort((a, b) => a - b)
  };
}`,
  },
  {
    id: "os-aging-priority",
    title: "Priority Scheduling with Aging",
    difficulty: "8-intermediate-high",
    category: "Operating Systems",
    description:
      "Implement priority scheduling with aging to prevent starvation. Every time unit a process waits in the ready queue, its effective priority increases by 1 (priority number decreases by 1, making it higher priority). Given [[pid, arrivalTime, burstTime, basePriority], ...], simulate with preemptive priority and aging. Return execution order (each pid per time unit it runs).",
    examples: [
      'agingPriority([["P1",0,3,5],["P2",0,2,1]]) => ["P2","P2","P1","P1","P1"]',
    ],
    constraints: [
      "Lower priority number = higher priority",
      "Priority cannot go below 0",
    ],
    functionName: "agingPriority",
    starterCode: `function agingPriority(processes) {\n  // Priority scheduling with aging (preemptive)\n}`,
    testCases: [
      {
        input: [[["P1", 0, 3, 5], ["P2", 0, 2, 1]]],
        expected: ["P2", "P2", "P1", "P1", "P1"],
        label: "P2 runs first (higher priority), then P1",
      },
      {
        input: [[["P1", 0, 5, 10], ["P2", 0, 2, 9], ["P3", 0, 1, 8]]],
        expected: ["P3", "P2", "P2", "P1", "P1", "P1", "P1", "P1"],
        label: "Three processes with aging",
      },
    ],
    solution: `function agingPriority(processes) {
  const procs = processes.map(([id, arr, burst, pri]) => ({ id, arr, rem: burst, basePri: pri, effPri: pri, waitTime: 0 }));
  const order = [];
  let time = 0, completed = 0, n = procs.length;
  while (completed < n) {
    const avail = procs.filter(p => p.arr <= time && p.rem > 0);
    if (avail.length === 0) { time = Math.min(...procs.filter(p => p.rem > 0).map(p => p.arr)); continue; }
    // Update effective priorities with aging
    for (const p of avail) {
      p.effPri = Math.max(0, p.basePri - p.waitTime);
    }
    avail.sort((a, b) => a.effPri - b.effPri || a.arr - b.arr || a.id.localeCompare(b.id));
    const pick = avail[0];
    order.push(pick.id);
    pick.rem--;
    pick.waitTime = 0;
    // Age all other waiting processes
    for (const p of avail) { if (p !== pick) p.waitTime++; }
    time++;
    if (pick.rem === 0) completed++;
  }
  return order;
}`,
  },
  {
    id: "os-file-blocks-calculation",
    title: "File Block Calculation",
    difficulty: "16-master",
    category: "Operating Systems",
    description:
      "Given a file size in bytes and a block size in bytes, calculate: (1) number of data blocks needed, (2) number of indirect pointer blocks needed for a Unix-like inode with 12 direct pointers, 1 single indirect, 1 double indirect, 1 triple indirect, and each indirect block can hold (blockSize/4) pointers. Return { dataBlocks, singleIndirect, doubleIndirect, tripleIndirect, totalBlocks }.",
    examples: [
      'fileBlocks(48000, 4096) => { dataBlocks: 12, singleIndirect: 0, doubleIndirect: 0, tripleIndirect: 0, totalBlocks: 12 }',
    ],
    constraints: [
      "blockSize is a power of 2, at least 512",
      "4 bytes per pointer",
    ],
    functionName: "fileBlocks",
    starterCode: `function fileBlocks(fileSize, blockSize) {\n  // Calculate block allocation for inode-based file system\n}`,
    testCases: [
      {
        input: [48000, 4096],
        expected: { dataBlocks: 12, singleIndirect: 0, doubleIndirect: 0, tripleIndirect: 0, totalBlocks: 12 },
        label: "Fits in 12 direct blocks",
      },
      {
        input: [100000, 4096],
        expected: { dataBlocks: 25, singleIndirect: 1, doubleIndirect: 0, tripleIndirect: 0, totalBlocks: 26 },
        label: "Needs single indirect block",
      },
    ],
    solution: `function fileBlocks(fileSize, blockSize) {
  const dataBlocks = Math.ceil(fileSize / blockSize);
  const ptrsPerBlock = Math.floor(blockSize / 4);
  let singleIndirect = 0, doubleIndirect = 0, tripleIndirect = 0;
  let remaining = dataBlocks;
  // Direct: 12 blocks
  remaining -= Math.min(12, remaining);
  if (remaining > 0) {
    // Single indirect
    singleIndirect = 1;
    remaining -= Math.min(ptrsPerBlock, remaining);
  }
  if (remaining > 0) {
    // Double indirect
    doubleIndirect = 1 + Math.ceil(remaining / ptrsPerBlock);
    if (doubleIndirect - 1 > ptrsPerBlock) doubleIndirect = 1 + ptrsPerBlock;
    remaining -= Math.min(ptrsPerBlock * ptrsPerBlock, remaining);
  }
  if (remaining > 0) {
    // Triple indirect
    const dblGroups = Math.ceil(remaining / (ptrsPerBlock * ptrsPerBlock));
    const sglBlocks = Math.ceil(remaining / ptrsPerBlock);
    tripleIndirect = 1 + dblGroups + sglBlocks;
  }
  return { dataBlocks, singleIndirect, doubleIndirect, tripleIndirect, totalBlocks: dataBlocks + singleIndirect + doubleIndirect + tripleIndirect };
}`,
  },
  {
    id: "os-ls-command",
    title: "Implement ls Command",
    difficulty: "19-legendary",
    category: "Operating Systems",
    description:
      "Given a file system object (nested object, null = file) and a current directory path, implement a basic ls command. If given a flag '-a' show hidden files (starting with '.'), otherwise hide them. If given '-R' list recursively. Return array of entry names sorted alphabetically. For recursive, return ['dir/', 'dir/file', ...] with full relative paths.",
    examples: [
      `lsCommand({ home: { ".bashrc": null, docs: { "a.txt": null } } }, "/home", []) => ["docs"]`,
    ],
    constraints: [
      "Flags: '-a' (show hidden), '-R' (recursive)",
      "Path always valid",
    ],
    functionName: "lsCommand",
    starterCode: `function lsCommand(fs, path, flags) {\n  // Implement ls with flags\n}`,
    testCases: [
      {
        input: [{ home: { ".bashrc": null, docs: { "a.txt": null }, "readme.md": null } }, "/home", []],
        expected: ["docs", "readme.md"],
        label: "Basic ls, hide hidden files",
      },
      {
        input: [{ home: { ".bashrc": null, docs: { "a.txt": null }, "readme.md": null } }, "/home", ["-a"]],
        expected: [".bashrc", "docs", "readme.md"],
        label: "ls -a shows hidden files",
      },
      {
        input: [{ home: { docs: { "a.txt": null, "b.txt": null } } }, "/home", ["-R"]],
        expected: ["docs", "docs/a.txt", "docs/b.txt"],
        label: "ls -R recursive listing",
      },
    ],
    solution: `function lsCommand(fs, path, flags) {
  const showHidden = flags.includes("-a");
  const recursive = flags.includes("-R");
  // Navigate to path
  let current = fs;
  if (path !== "/") {
    const parts = path.split("/").filter(Boolean);
    for (const p of parts) current = current[p];
  }
  function list(dir, prefix) {
    const entries = Object.keys(dir).filter(k => showHidden || !k.startsWith(".")).sort();
    const result = [];
    for (const e of entries) {
      const fullPath = prefix ? prefix + "/" + e : e;
      result.push(fullPath);
      if (recursive && dir[e] !== null && typeof dir[e] === "object") {
        result.push(...list(dir[e], fullPath));
      }
    }
    return result;
  }
  return list(current, "");
}`,
  },
  {
    id: "os-interrupt-handler",
    title: "Interrupt Handler Simulation",
    difficulty: "20-impossible",
    category: "Operating Systems",
    description:
      "Simulate an interrupt-driven system. Given a list of interrupts [[time, type, priority], ...] and the current running process, simulate interrupt handling. Higher priority interrupts can preempt lower priority handlers. Return the event log as [[time, event, detail], ...]. Events: 'interrupt' (new interrupt arrives), 'preempt' (current handler preempted), 'resume' (handler resumes), 'complete' (handler finishes). Each handler takes 3 time units.",
    examples: [
      'interruptSim([0,"user",1], [[2,"io",3],[4,"timer",2]]) => [[0,"start","user"],[2,"interrupt","io"],[4,"interrupt","timer"],[5,"complete","io"],[7,"complete","timer"],[7,"resume","user"]]',
    ],
    constraints: [
      "Higher number = higher priority",
      "Each handler takes exactly 3 time units",
    ],
    functionName: "interruptSim",
    starterCode: `function interruptSim(process, interrupts) {\n  // Simulate interrupt handling with priority preemption\n}`,
    testCases: [
      {
        input: [
          [0, "user", 0],
          [[2, "io", 3], [4, "timer", 2]],
        ],
        expected: [
          [0, "start", "user"],
          [2, "interrupt", "io"],
          [4, "preempt", "io"],
          [4, "interrupt", "timer"],
          [7, "complete", "timer"],
          [7, "resume", "io"],
          [8, "complete", "io"],
          [8, "resume", "user"],
        ],
        label: "Nested interrupts with preemption",
      },
      {
        input: [
          [0, "user", 0],
          [[1, "io", 2]],
        ],
        expected: [
          [0, "start", "user"],
          [1, "interrupt", "io"],
          [4, "complete", "io"],
          [4, "resume", "user"],
        ],
        label: "Single interrupt",
      },
    ],
    solution: `function interruptSim(process, interrupts) {
  const log = [];
  const stack = []; // stack of {type, priority, remaining}
  const intQueue = interrupts.map(([t, type, pri]) => ({ time: t, type, pri })).sort((a, b) => a.time - b.time);
  let current = { type: process[1], pri: process[2], remaining: Infinity };
  let time = process[0];
  log.push([time, "start", current.type]);
  let intIdx = 0;

  while (intIdx < intQueue.length) {
    const intr = intQueue[intIdx];
    time = intr.time;
    if (intr.pri > current.pri) {
      if (current.type !== process[1]) log.push([time, "preempt", current.type]);
      stack.push(current);
      current = { type: intr.type, pri: intr.pri, remaining: 3 };
      log.push([time, "interrupt", current.type]);
    } else {
      // Lower priority, handle after current finishes
      intIdx++;
      continue;
    }
    intIdx++;

    // Run current handler
    while (current.remaining > 0) {
      // Check for higher priority interrupts arriving during this handler
      if (intIdx < intQueue.length && intQueue[intIdx].time < time + current.remaining && intQueue[intIdx].pri > current.pri) {
        const next = intQueue[intIdx];
        current.remaining -= (next.time - time);
        time = next.time;
        log.push([time, "preempt", current.type]);
        stack.push(current);
        current = { type: next.type, pri: next.pri, remaining: 3 };
        log.push([time, "interrupt", current.type]);
        intIdx++;
      } else {
        time += current.remaining;
        current.remaining = 0;
        log.push([time, "complete", current.type]);
        if (stack.length) {
          current = stack.pop();
          log.push([time, "resume", current.type]);
        }
      }
    }
  }
  return log;
}`,
  },
  {
    id: "os-pcb-fields",
    title: "Process Control Block Lookup",
    difficulty: "1-beginner",
    category: "Operating Systems",
    description:
      "A Process Control Block (PCB) stores process information. Given an array of PCBs as [{pid, state, priority, pc, registers}, ...] and a query [field, value], return all pids where that field matches the given value. Return sorted pids.",
    examples: [
      'pcbLookup([{pid:1,state:"ready",priority:2,pc:100,registers:[0,0]},{pid:2,state:"running",priority:1,pc:200,registers:[1,2]}], ["state","ready"]) => [1]',
    ],
    constraints: [
      "Fields: state, priority",
      "1 <= PCBs.length <= 20",
    ],
    functionName: "pcbLookup",
    starterCode: `function pcbLookup(pcbs, query) {\n  // Find processes matching the query field/value\n}`,
    testCases: [
      {
        input: [
          [{ pid: 1, state: "ready", priority: 2, pc: 100, registers: [0, 0] }, { pid: 2, state: "running", priority: 1, pc: 200, registers: [1, 2] }, { pid: 3, state: "ready", priority: 3, pc: 50, registers: [0, 0] }],
          ["state", "ready"],
        ],
        expected: [1, 3],
        label: "Find ready processes",
      },
      {
        input: [
          [{ pid: 1, state: "ready", priority: 2, pc: 100, registers: [0] }, { pid: 2, state: "ready", priority: 2, pc: 200, registers: [0] }],
          ["priority", 2],
        ],
        expected: [1, 2],
        label: "Find by priority",
      },
    ],
    solution: `function pcbLookup(pcbs, query) {
  const [field, value] = query;
  return pcbs.filter(p => p[field] === value).map(p => p.pid).sort((a, b) => a - b);
}`,
  },
  {
    id: "os-throughput",
    title: "Calculate Throughput",
    difficulty: "3-basic",
    category: "Operating Systems",
    description:
      "Given a list of process completion times [[pid, completionTime], ...], calculate the throughput (processes completed per unit time) over the entire time span (from time 0 to the latest completion). Return rounded to 2 decimal places.",
    examples: [
      'throughput([["P1",5],["P2",8],["P3",12]]) => 0.25',
    ],
    constraints: [
      "All completion times > 0",
    ],
    functionName: "throughput",
    starterCode: `function throughput(completions) {\n  // Calculate throughput = processes / total time\n}`,
    testCases: [
      {
        input: [[["P1", 5], ["P2", 8], ["P3", 12]]],
        expected: 0.25,
        label: "3 processes in 12 units",
      },
      {
        input: [[["P1", 10]]],
        expected: 0.1,
        label: "Single process",
      },
      {
        input: [[["P1", 2], ["P2", 4], ["P3", 6], ["P4", 8]]],
        expected: 0.5,
        label: "Four processes",
      },
    ],
    solution: `function throughput(completions) {
  const maxTime = Math.max(...completions.map(c => c[1]));
  return Math.round(completions.length / maxTime * 100) / 100;
}`,
  },
  {
    id: "os-sjf-preemptive-metrics",
    title: "SJF Preemptive Metrics",
    difficulty: "4-easy",
    category: "Operating Systems",
    description:
      "Given processes [[pid, arrivalTime, burstTime], ...], compute average waiting and turnaround times under SRTF (preemptive SJF). Return [avgWaiting, avgTurnaround] rounded to 2 decimal places.",
    examples: [
      'srtfMetrics([["P1",0,7],["P2",2,4],["P3",4,1],["P4",5,4]]) => [3, 7]',
    ],
    constraints: [
      "1 <= processes.length <= 10",
    ],
    functionName: "srtfMetrics",
    starterCode: `function srtfMetrics(processes) {\n  // Compute SRTF average waiting and turnaround\n}`,
    testCases: [
      {
        input: [[["P1", 0, 7], ["P2", 2, 4], ["P3", 4, 1], ["P4", 5, 4]]],
        expected: [3, 7],
        label: "Standard SRTF metrics",
      },
      {
        input: [[["P1", 0, 3], ["P2", 1, 1]]],
        expected: [0.5, 2],
        label: "Two processes",
      },
    ],
    solution: `function srtfMetrics(processes) {
  const procs = processes.map(([id, arr, burst]) => ({ id, arr, burst, rem: burst }));
  const n = procs.length;
  let time = 0, completed = 0;
  const completion = {};
  while (completed < n) {
    const avail = procs.filter(p => p.arr <= time && p.rem > 0);
    if (!avail.length) { time = Math.min(...procs.filter(p => p.rem > 0).map(p => p.arr)); continue; }
    avail.sort((a, b) => a.rem - b.rem || a.arr - b.arr);
    avail[0].rem--;
    time++;
    if (avail[0].rem === 0) { completion[avail[0].id] = time; completed++; }
  }
  let tw = 0, tt = 0;
  for (const p of procs) { const turn = completion[p.id] - p.arr; tw += turn - p.burst; tt += turn; }
  return [Math.round(tw / n * 100) / 100, Math.round(tt / n * 100) / 100];
}`,
  },
  {
    id: "os-bounded-buffer-states",
    title: "Bounded Buffer State Trace",
    difficulty: "8-intermediate-high",
    category: "Operating Systems",
    description:
      "Trace the state of a bounded buffer over time. Given buffer capacity and operations ['P' for produce, 'C' for consume], return the buffer count after each operation. If an operation would overflow or underflow, the count stays the same (operation blocked).",
    examples: [
      "bufferTrace(3, ['P','P','P','P','C','C']) => [1,2,3,3,2,1]",
    ],
    constraints: [
      "1 <= capacity <= 100",
    ],
    functionName: "bufferTrace",
    starterCode: `function bufferTrace(capacity, operations) {\n  // Trace buffer fill level\n}`,
    testCases: [
      {
        input: [3, ["P", "P", "P", "P", "C", "C"]],
        expected: [1, 2, 3, 3, 2, 1],
        label: "Overflow blocked",
      },
      {
        input: [2, ["C", "P", "C", "C"]],
        expected: [0, 1, 0, 0],
        label: "Underflow blocked",
      },
      {
        input: [1, ["P", "C", "P", "C"]],
        expected: [1, 0, 1, 0],
        label: "Alternating produce/consume",
      },
    ],
    solution: `function bufferTrace(capacity, operations) {
  let count = 0;
  return operations.map(op => {
    if (op === "P" && count < capacity) count++;
    else if (op === "C" && count > 0) count--;
    return count;
  });
}`,
  },
  {
    id: "os-deadlock-conditions",
    title: "Check Deadlock Conditions",
    difficulty: "9-advanced-low",
    category: "Operating Systems",
    description:
      "Deadlock requires 4 conditions: mutual exclusion, hold and wait, no preemption, circular wait. Given a system state description as { mutualExclusion: boolean, holdAndWait: boolean, noPreemption: boolean, circularWait: boolean }, return true if deadlock is possible (all 4 true) and the list of conditions that are met.",
    examples: [
      'deadlockConditions({ mutualExclusion: true, holdAndWait: true, noPreemption: true, circularWait: true }) => { possible: true, met: ["mutualExclusion", "holdAndWait", "noPreemption", "circularWait"] }',
    ],
    constraints: [
      "All 4 conditions must be true for deadlock",
    ],
    functionName: "deadlockConditions",
    starterCode: `function deadlockConditions(state) {\n  // Check if all 4 deadlock conditions are met\n}`,
    testCases: [
      {
        input: [{ mutualExclusion: true, holdAndWait: true, noPreemption: true, circularWait: true }],
        expected: { possible: true, met: ["mutualExclusion", "holdAndWait", "noPreemption", "circularWait"] },
        label: "All conditions met",
      },
      {
        input: [{ mutualExclusion: true, holdAndWait: false, noPreemption: true, circularWait: true }],
        expected: { possible: false, met: ["mutualExclusion", "noPreemption", "circularWait"] },
        label: "Missing hold and wait",
      },
      {
        input: [{ mutualExclusion: false, holdAndWait: false, noPreemption: false, circularWait: false }],
        expected: { possible: false, met: [] },
        label: "No conditions met",
      },
    ],
    solution: `function deadlockConditions(state) {
  const conditions = ["mutualExclusion", "holdAndWait", "noPreemption", "circularWait"];
  const met = conditions.filter(c => state[c]);
  return { possible: met.length === 4, met };
}`,
  },
  {
    id: "os-next-fit",
    title: "Next Fit Memory Allocation",
    difficulty: "11-advanced-high",
    category: "Operating Systems",
    description:
      "Implement Next Fit allocation. Like First Fit, but start searching from where the last allocation was made instead of the beginning. Given block sizes and process sizes, return assigned block indices (-1 if none fits). Wrap around if needed.",
    examples: [
      "nextFit([100, 500, 200, 300], [120, 200, 180]) => [1, 2, 3]",
    ],
    constraints: [
      "1 <= blocks.length, processes.length <= 20",
    ],
    functionName: "nextFit",
    starterCode: `function nextFit(blocks, processSizes) {\n  // Next Fit: search from last allocation point\n}`,
    testCases: [
      {
        input: [[100, 500, 200, 300], [120, 200, 180]],
        expected: [1, 2, 3],
        label: "Next fit continues from last position",
      },
      {
        input: [[100, 200, 100], [150, 80, 90]],
        expected: [1, 2, 0],
        label: "Wraps around",
      },
      {
        input: [[50], [100]],
        expected: [-1],
        label: "No fit",
      },
    ],
    solution: `function nextFit(blocks, processSizes) {
  const avail = blocks.map((s, i) => ({ size: s, idx: i, used: false }));
  let lastPos = 0;
  return processSizes.map(size => {
    const n = avail.length;
    for (let k = 0; k < n; k++) {
      const i = (lastPos + k) % n;
      if (!avail[i].used && avail[i].size >= size) {
        avail[i].used = true;
        lastPos = (i + 1) % n;
        return avail[i].idx;
      }
    }
    return -1;
  });
}`,
  },
  {
    id: "os-page-table-stats",
    title: "Page Table Statistics",
    difficulty: "14-expert-high",
    category: "Operating Systems",
    description:
      "Given a page reference string, number of frames, and replacement algorithm ('fifo', 'lru', 'optimal'), compute detailed statistics: total faults, fault rate (rounded to 2 decimal places), and the final frame contents (sorted). Return { faults: number, faultRate: number, finalFrames: number[] }.",
    examples: [
      'pageStats([1,2,3,4,1,2], 3, "fifo") => { faults: 6, faultRate: 1, finalFrames: [2,4,1] }',
    ],
    constraints: [
      "1 <= frames <= 10",
    ],
    functionName: "pageStats",
    starterCode: `function pageStats(refString, frames, algorithm) {\n  // Compute page replacement stats\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 1, 2, 3], 3, "fifo"],
        expected: { faults: 3, faultRate: 0.5, finalFrames: [1, 2, 3] },
        label: "FIFO all fit after initial loading",
      },
      {
        input: [[1, 2, 3, 4, 1, 2], 3, "lru"],
        expected: { faults: 6, faultRate: 1, finalFrames: [1, 2, 4] },
        label: "LRU thrashing",
      },
      {
        input: [[1, 2, 3, 1, 2], 3, "optimal"],
        expected: { faults: 3, faultRate: 0.6, finalFrames: [1, 2, 3] },
        label: "Optimal with no replacements needed",
      },
    ],
    solution: `function pageStats(refString, frames, algorithm) {
  let mem = [];
  let faults = 0;
  for (let i = 0; i < refString.length; i++) {
    const page = refString[i];
    const idx = mem.indexOf(page);
    if (idx >= 0) {
      if (algorithm === "lru") { mem.splice(idx, 1); mem.push(page); }
      continue;
    }
    faults++;
    if (mem.length < frames) { mem.push(page); continue; }
    if (algorithm === "fifo") { mem.shift(); mem.push(page); }
    else if (algorithm === "lru") { mem.shift(); mem.push(page); }
    else {
      let farthest = -1, victim = 0;
      for (let m = 0; m < mem.length; m++) {
        const next = refString.indexOf(mem[m], i + 1);
        if (next === -1) { victim = m; break; }
        if (next > farthest) { farthest = next; victim = m; }
      }
      mem[victim] = page;
    }
  }
  return { faults, faultRate: Math.round(faults / refString.length * 100) / 100, finalFrames: [...mem].sort((a, b) => a - b) };
}`,
  },
  {
    id: "os-chmod-parser",
    title: "Parse File Permissions",
    difficulty: "17-master-high",
    category: "Operating Systems",
    description:
      "Given a numeric chmod value (e.g., 755), parse it into a permissions object showing read/write/execute for owner, group, and others. Return { owner: { read: bool, write: bool, execute: bool }, group: {...}, others: {...} }.",
    examples: [
      'parseChmod(755) => { owner: { read: true, write: true, execute: true }, group: { read: true, write: false, execute: true }, others: { read: true, write: false, execute: true } }',
    ],
    constraints: [
      "0 <= chmod <= 777",
      "Each digit is 0-7",
    ],
    functionName: "parseChmod",
    starterCode: `function parseChmod(mode) {\n  // Parse numeric chmod to permission object\n}`,
    testCases: [
      {
        input: [755],
        expected: {
          owner: { read: true, write: true, execute: true },
          group: { read: true, write: false, execute: true },
          others: { read: true, write: false, execute: true },
        },
        label: "chmod 755",
      },
      {
        input: [644],
        expected: {
          owner: { read: true, write: true, execute: false },
          group: { read: true, write: false, execute: false },
          others: { read: true, write: false, execute: false },
        },
        label: "chmod 644",
      },
      {
        input: [0],
        expected: {
          owner: { read: false, write: false, execute: false },
          group: { read: false, write: false, execute: false },
          others: { read: false, write: false, execute: false },
        },
        label: "chmod 000",
      },
    ],
    solution: `function parseChmod(mode) {
  function parse(digit) {
    return { read: !!(digit & 4), write: !!(digit & 2), execute: !!(digit & 1) };
  }
  const o = Math.floor(mode / 100);
  const g = Math.floor((mode % 100) / 10);
  const t = mode % 10;
  return { owner: parse(o), group: parse(g), others: parse(t) };
}`,
  },
];
