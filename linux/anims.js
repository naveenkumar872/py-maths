// Interactive Visualizations for Linux Internals - Explore Tab
// All animation functions for OS concepts

// Global animation state storage
const AnimState = {};
const U1StepControllers = {};

const u1StepStyle = document.createElement('style');
u1StepStyle.textContent = `
  .u1sim-controls,.u1sim-mode-controls{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;margin:12px 0 4px;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--soft)}
  .u1sim-controls button,.u1sim-controls select,.u1sim-mode-controls button{font:inherit}
  .u1sim-controls button,.u1sim-mode-controls button{padding:6px 10px;border:1px solid var(--line);border-radius:6px;background:var(--panel);color:var(--ink);cursor:pointer}
  .u1sim-controls button:hover:not(:disabled),.u1sim-mode-controls button:hover{border-color:var(--acc);background:var(--acc-bg)}
  .u1sim-controls button:disabled{opacity:.5;cursor:not-allowed}
  .u1sim-controls select{padding:5px;border:1px solid var(--line);border-radius:6px;background:var(--panel);color:var(--ink)}
  .u1sim-progress{min-width:76px;text-align:center;font-size:.85em;color:var(--muted)}
  .u1sim-flow{display:flex;align-items:stretch;justify-content:center;gap:8px;flex-wrap:wrap}
  .u1sim-card{flex:1 1 125px;padding:11px;border:2px solid var(--line);border-radius:8px;background:var(--soft);text-align:center;transition:transform .2s,border-color .2s,background .2s}
  .u1sim-card.is-active{transform:translateY(-2px);border-color:var(--acc);background:var(--acc-bg)}
  .u1sim-caption{margin-top:10px;padding:10px 12px;border-left:3px solid var(--acc);border-radius:0 6px 6px 0;background:var(--acc-bg);min-height:22px}
  @media(max-width:600px){.u1sim-controls,.u1sim-mode-controls{gap:5px}.u1sim-controls button,.u1sim-mode-controls button{padding:6px 8px}.u1sim-flow{gap:5px}.u1sim-panels,.u1sim-segpage-stages,.u1sim-model-columns{grid-template-columns:1fr!important}.u1sim-thread-memory{grid-template-columns:repeat(auto-fit,minmax(130px,1fr))!important}}
  @media(prefers-reduced-motion:reduce){.u1sim-card{transition:none}}
`;
document.head.appendChild(u1StepStyle);

function stopU1StepController(containerId) {
  const controller = U1StepControllers[containerId];
  if (controller && controller.timer) clearInterval(controller.timer);
  delete U1StepControllers[containerId];
}

function mountU1StepControls(containerId, steps, render, options) {
  const container = document.getElementById(containerId);
  if (!container) return;
  stopU1StepController(containerId);
  const previousControls = container.querySelector('.u1sim-controls');
  if (previousControls) previousControls.remove();
  const settings = options || {};
  const controller = {
    containerId,
    steps,
    render,
    index: 0,
    delay: 1000,
    timer: null,
    onReset: settings.onReset || null,
    controls: settings.controls || ['play', 'pause', 'previous', 'next', 'reset', 'speed'],
    labels: settings.labels || {}
  };
  U1StepControllers[containerId] = controller;
  const controlHtml = {
    play: `<button type="button" data-u1sim="play">${controller.labels.play || 'Play'}</button>`,
    pause: `<button type="button" data-u1sim="pause">${controller.labels.pause || 'Pause'}</button>`,
    previous: `<button type="button" data-u1sim="previous">${controller.labels.previous || 'Previous Step'}</button>`,
    next: `<button type="button" data-u1sim="next">${controller.labels.next || 'Next Step'}</button>`,
    reset: `<button type="button" data-u1sim="reset">${controller.labels.reset || 'Reset'}</button>`,
    speed: `<label>Speed
      <select data-u1sim="speed" aria-label="Animation speed">
        <option value="1800">0.5×</option>
        <option value="1000" selected>1×</option>
        <option value="500">2×</option>
      </select>
    </label>`
  };
  container.insertAdjacentHTML('beforeend', `
    <div class="u1sim-controls" role="group" aria-label="Simulation controls">
      ${controller.controls.map(control => controlHtml[control]).join('')}
      <span class="u1sim-progress" id="${containerId}_playback" aria-live="polite"></span>
    </div>
  `);
  const controls = container.querySelector('.u1sim-controls');
  const update = index => {
    if (!document.getElementById(containerId)) {
      if (controller.timer) clearInterval(controller.timer);
      controller.timer = null;
      return;
    }
    controller.index = Math.max(0, Math.min(index, controller.steps.length - 1));
    controller.render(controller.index, controller.steps[controller.index]);
    const previous = controls.querySelector('[data-u1sim="previous"]');
    const next = controls.querySelector('[data-u1sim="next"]');
    if (previous) previous.disabled = controller.index === 0;
    if (next) next.disabled = controller.index === controller.steps.length - 1;
    document.getElementById(containerId + '_playback').textContent =
      `Step ${controller.index + 1} / ${controller.steps.length}`;
    if (controller.index === controller.steps.length - 1 && controller.timer) {
      clearInterval(controller.timer);
      controller.timer = null;
    }
  };
  const pause = () => {
    if (controller.timer) clearInterval(controller.timer);
    controller.timer = null;
  };
  const playButton = controls.querySelector('[data-u1sim="play"]');
  if (playButton) playButton.onclick = () => {
    if (controller.timer) return;
    if (controller.index === controller.steps.length - 1) update(0);
    controller.timer = setInterval(() => update(controller.index + 1), controller.delay);
  };
  const pauseButton = controls.querySelector('[data-u1sim="pause"]');
  if (pauseButton) pauseButton.onclick = pause;
  const previousButton = controls.querySelector('[data-u1sim="previous"]');
  if (previousButton) previousButton.onclick = () => update(controller.index - 1);
  const nextButton = controls.querySelector('[data-u1sim="next"]');
  if (nextButton) nextButton.onclick = () => update(controller.index + 1);
  const resetButton = controls.querySelector('[data-u1sim="reset"]');
  if (resetButton) resetButton.onclick = () => {
    pause();
    if (controller.onReset) controller.onReset();
    update(0);
  };
  const speedSelect = controls.querySelector('[data-u1sim="speed"]');
  if (speedSelect) speedSelect.onchange = event => {
    controller.delay = Number(event.target.value);
    if (controller.timer) {
      pause();
      controller.timer = setInterval(() => update(controller.index + 1), controller.delay);
    }
  };
  update(0);
}

function setU1SimulationStep(containerId, index) {
  const controller = U1StepControllers[containerId];
  if (!controller) return false;
  if (controller.timer) clearInterval(controller.timer);
  controller.timer = null;
  const normalizedIndex = Math.max(0, Math.min(index, controller.steps.length - 1));
  controller.render(normalizedIndex, controller.steps[normalizedIndex]);
  controller.index = normalizedIndex;
  const controls = document.getElementById(containerId).querySelector('.u1sim-controls');
  const previous = controls.querySelector('[data-u1sim="previous"]');
  const next = controls.querySelector('[data-u1sim="next"]');
  if (previous) previous.disabled = controller.index === 0;
  if (next) next.disabled = controller.index === controller.steps.length - 1;
  document.getElementById(containerId + '_playback').textContent =
    `Step ${controller.index + 1} / ${controller.steps.length}`;
  if (controller.index === controller.steps.length - 1 && controller.timer) {
    clearInterval(controller.timer);
    controller.timer = null;
  }
  return true;
}

// ===== SECTION 1: Introduction to OS =====

// Topic 1: System Software - System Architecture Layers
const systemLayerMessages = [
  'User clicks on Firefox icon...',
  'Application → Shell: Execute command',
  'Shell → Kernel: fork() system call',
  'Kernel → Hardware: Allocate memory, load program',
  'Hardware → Kernel: Resources allocated',
  'Kernel → Shell: Process created (PID 1234)',
  'Shell → Application: Firefox starts running!'
];
const systemLayerPaths = [[4], [4, 2], [4, 2, 1], [4, 2, 1, 0], [0, 1], [1, 2], [2, 3, 4]];

function initSystemLayers(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  if (AnimState[containerId] && AnimState[containerId].interactionTimer) {
    clearInterval(AnimState[containerId].interactionTimer);
  }
  AnimState[containerId] = { currentLayer: -1, currentStep: -1, interactionTimer: null, speed: 1500 };
  container.innerHTML = `
    <div class="ahead"><span class="atitle">System Architecture Layers</span></div>
    <div style="text-align:center;padding:20px">
      <div id="${containerId}_layers" style="display:inline-block"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Click "Show interaction" to see how layers communicate.</div>
    <div class="row" style="margin-top:10px;justify-content:center">
      <button type="button" id="${containerId}_play">Play</button>
      <button type="button" id="${containerId}_pause">Pause</button>
      <button type="button" id="${containerId}_next">Next Step</button>
      <label for="${containerId}_speed">Speed</label>
      <select id="${containerId}_speed" aria-label="Animation speed">
        <option value="2400">0.5×</option>
        <option value="1500" selected>1×</option>
        <option value="750">2×</option>
      </select>
    </div>
  `;
  
  const layersDiv = document.getElementById(containerId + '_layers');
  const layers = [
    { name: 'Hardware', desc: 'CPU, RAM, Disk, I/O Devices', color: '#e6e3dc' },
    { name: 'Kernel', desc: 'Process, Memory, File, Device Managers', color: '#e7f4f1' },
    { name: 'Shell', desc: 'bash, zsh, sh (Command Interpreter)', color: '#fdf3e1' },
    { name: 'Utilities', desc: 'ls, ps, top, grep, awk', color: '#efecf9' },
    { name: 'Applications', desc: 'Firefox, VSCode, User Programs', color: '#e8f5ec' }
  ];
  
  layersDiv.innerHTML = layers.map((layer, i) => `
    <div data-layer-index="${i}" style="border:2px solid #1d2430;padding:12px 16px;margin:4px 0;background:${layer.color};border-radius:6px;min-width:min(300px,80vw);transition:outline .2s,transform .2s">
      <b style="font-size:1.1em">${layer.name}</b><br>
      <span style="font-size:0.85em;color:var(--muted)">${layer.desc}</span>
    </div>
  `).reverse().join('');
  document.getElementById(containerId + '_play').onclick = () => animateLayerInteraction(containerId);
  document.getElementById(containerId + '_pause').onclick = () => pauseLayerInteraction(containerId);
  document.getElementById(containerId + '_next').onclick = () => nextLayerInteractionStep(containerId);
  document.getElementById(containerId + '_speed').onchange = event => setLayerInteractionSpeed(containerId, +event.target.value);
}

function animateLayerInteraction(containerId) {
  const state = AnimState[containerId];
  if (!state || !document.getElementById(containerId + '_cap')) return;
  if (state.currentStep >= systemLayerMessages.length - 1) state.currentStep = -1;
  if (state.interactionTimer) return;
  nextLayerInteractionStep(containerId);
  if (state.currentStep < systemLayerMessages.length - 1) {
    state.interactionTimer = setInterval(() => nextLayerInteractionStep(containerId), state.speed);
  }
}

function pauseLayerInteraction(containerId) {
  const state = AnimState[containerId];
  if (!state || !state.interactionTimer) return;
  clearInterval(state.interactionTimer);
  state.interactionTimer = null;
}

function nextLayerInteractionStep(containerId) {
  const state = AnimState[containerId];
  const cap = document.getElementById(containerId + '_cap');
  if (!state || !cap) return;
  state.currentStep++;
  if (state.currentStep >= systemLayerMessages.length) {
    state.currentStep = systemLayerMessages.length - 1;
    if (state.interactionTimer) clearInterval(state.interactionTimer);
    state.interactionTimer = null;
    cap.textContent = 'Complete! All layers worked together to launch the application.';
  } else if (state.currentStep === systemLayerMessages.length - 1) {
    cap.textContent = `Step ${state.currentStep + 1}: ${systemLayerMessages[state.currentStep]} Complete! All layers worked together to launch the application.`;
    if (state.interactionTimer) clearInterval(state.interactionTimer);
    state.interactionTimer = null;
  } else {
    cap.textContent = `Step ${state.currentStep + 1}: ${systemLayerMessages[state.currentStep]}`;
  }
  const activeLayers = systemLayerPaths[state.currentStep] || [];
  document.querySelectorAll(`#${containerId}_layers [data-layer-index]`).forEach(layer => {
    const active = activeLayers.includes(+layer.dataset.layerIndex);
    layer.style.outline = active ? '3px solid var(--acc)' : '';
    layer.style.transform = active ? 'scale(1.02)' : '';
  });
}

function setLayerInteractionSpeed(containerId, speed) {
  const state = AnimState[containerId];
  if (!state) return;
  state.speed = speed;
  if (state.interactionTimer) {
    clearInterval(state.interactionTimer);
    state.interactionTimer = setInterval(() => nextLayerInteractionStep(containerId), state.speed);
  }
}

function resetSystemLayers(containerId) {
  initSystemLayers(containerId);
}

// Topic 2: OS Functions
function initOSFunctions(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">OS Functions in Action</span></div>
    <div style="padding:12px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div>
          <div class="lab">Processes</div>
          <div id="${containerId}_processes" style="min-height:80px;border:1px solid var(--line);border-radius:6px;padding:8px"></div>
        </div>
        <div>
          <div class="lab">Memory</div>
          <div id="${containerId}_memory" style="min-height:80px;border:1px solid var(--line);border-radius:6px;padding:8px"></div>
        </div>
      </div>
      <div style="margin-top:12px">
        <div class="lab">File Operations</div>
        <div id="${containerId}_files" style="min-height:60px;border:1px solid var(--line);border-radius:6px;padding:8px"></div>
      </div>
    </div>
    <div class="acap" id="${containerId}_cap">Click the buttons to trigger different OS operations.</div>
  `;
  
  AnimState[containerId] = { processes: [], memory: 0, files: [] };
}

function createDemoProcess(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const pid = 1000 + state.processes.length;
  state.processes.push({ pid, name: `Process ${state.processes.length + 1}` });
  
  const processDiv = document.getElementById(containerId + '_processes');
  processDiv.innerHTML = state.processes.map(p => `<div style="padding:4px;margin:2px 0;background:var(--acc-bg);border-radius:4px;font-size:0.9em">PID ${p.pid}: ${p.name}</div>`).join('');
  
  document.getElementById(containerId + '_cap').textContent = `Created ${state.processes[state.processes.length - 1].name} (PID ${pid})`;
}

function allocateDemoMemory(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  state.memory += 256;
  const memDiv = document.getElementById(containerId + '_memory');
  memDiv.innerHTML = `<div style="text-align:center;padding:20px"><b style="font-size:1.5em">${state.memory} MB</b><br><span style="font-size:0.85em;color:var(--muted)">Allocated</span></div>`;
  
  document.getElementById(containerId + '_cap').textContent = `Allocated 256 MB of memory. Total: ${state.memory} MB`;
}

function demoFileOperation(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const files = ['document.txt', 'image.png', 'data.csv', 'config.json', 'script.sh'];
  const file = files[state.files.length % files.length];
  state.files.push(file);
  
  const fileDiv = document.getElementById(containerId + '_files');
  fileDiv.innerHTML = state.files.map(f => `<span style="padding:4px 8px;margin:4px;background:var(--hl-bg);border-radius:4px;display:inline-block;font-size:0.85em">${f}</span>`).join('');
  
  document.getElementById(containerId + '_cap').textContent = `Opened file: ${file}`;
}

function resetOSFunctions(containerId) {
  initOSFunctions(containerId);
}

// Topic 3: OS Evolution
function initEvolutionTimeline(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = { currentEra: 0 };
  const eras = [
    { year: '1950s', name: 'Batch Systems', desc: 'Sequential job execution, no user interaction' },
    { year: '1960s', name: 'Multiprogramming', desc: 'Multiple programs in memory, CPU switching' },
    { year: '1970s', name: 'Time-sharing (UNIX)', desc: 'Multiple users, interactive terminals' },
    { year: '1980-90s', name: 'Personal Computing', desc: 'Windows, macOS, GUI-based systems' },
    { year: '1991', name: 'Linux Born', desc: 'Open-source Unix-like OS by Linus Torvalds' },
    { year: '2000s+', name: 'Mobile & Cloud', desc: 'Android, iOS, distributed cloud systems' }
  ];
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Operating System Evolution</span></div>
    <div style="padding:20px;text-align:center">
      <div id="${containerId}_era" style="display:inline-block;min-width:400px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Use Next/Previous to navigate through OS history.</div>
  `;
  
  AnimState[containerId].eras = eras;
  showEra(containerId, 0);
}

function showEra(containerId, index) {
  const state = AnimState[containerId];
  if (!state || !state.eras) return;
  
  const era = state.eras[index];
  state.currentEra = index;
  
  const eraDiv = document.getElementById(containerId + '_era');
  eraDiv.innerHTML = `
    <div style="border:3px solid var(--acc);padding:20px;border-radius:10px;background:var(--acc-bg)">
      <div style="font-size:0.9em;color:var(--acc);font-weight:600">${era.year}</div>
      <div style="font-size:1.5em;font-weight:600;margin:8px 0">${era.name}</div>
      <div style="color:var(--muted)">${era.desc}</div>
    </div>
  `;
  
  document.getElementById(containerId + '_cap').textContent = `Era ${index + 1} of ${state.eras.length}`;
}

function nextEra(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  showEra(containerId, (state.currentEra + 1) % state.eras.length);
}

function prevEra(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  showEra(containerId, (state.currentEra - 1 + state.eras.length) % state.eras.length);
}

function showAllEras(containerId) {
  const state = AnimState[containerId];
  if (!state || !state.eras) return;
  
  const eraDiv = document.getElementById(containerId + '_era');
  eraDiv.innerHTML = state.eras.map((era, i) => `
    <div style="border:1px solid var(--line);padding:12px;margin:8px 0;border-radius:6px;text-align:left">
      <b>${era.year}</b> - ${era.name}: <span style="color:var(--muted)">${era.desc}</span>
    </div>
  `).join('');
  
  document.getElementById(containerId + '_cap').textContent = 'Complete timeline showing all eras';
}

// Topic 4: OS Components
function initComponentInteraction(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Component Interaction</span></div>
    <div style="padding:20px">
      <div id="${containerId}_flow" style="min-height:200px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Select a command to see component interaction.</div>
  `;
}

function simulateLS(containerId) {
  const flowDiv = document.getElementById(containerId + '_flow');
  flowDiv.innerHTML = `
    <div style="font-family:var(--mono);font-size:0.9em">
      <div style="padding:8px;margin:4px 0;background:var(--soft);border-left:3px solid var(--acc)">1. User types: <code>ls -la /home</code></div>
      <div style="padding:8px;margin:4px 0;background:var(--acc-bg);border-left:3px solid var(--acc)">2. <b>Shell (bash)</b> parses the command</div>
      <div style="padding:8px;margin:4px 0;background:var(--hl-bg);border-left:3px solid var(--hl)">3. Shell calls <b>Kernel</b>: open("/home"), readdir()</div>
      <div style="padding:8px;margin:4px 0;background:var(--adv-bg);border-left:3px solid var(--adv)">4. <b>Kernel VFS</b> → ext4 file system driver</div>
      <div style="padding:8px;margin:4px 0;background:var(--soft);border-left:3px solid var(--muted)">5. <b>Disk Driver</b> reads directory entries from disk</div>
      <div style="padding:8px;margin:4px 0;background:var(--ok-bg);border-left:3px solid var(--ok)">6. Data returned: file list displayed to user</div>
    </div>
  `;
  document.getElementById(containerId + '_cap').textContent = 'ls command flow: Shell → Kernel → File System → Disk';
}

function simulatePS(containerId) {
  const flowDiv = document.getElementById(containerId + '_flow');
  flowDiv.innerHTML = `
    <div style="font-family:var(--mono);font-size:0.9em">
      <div style="padding:8px;margin:4px 0;background:var(--soft);border-left:3px solid var(--acc)">1. User types: <code>ps aux</code></div>
      <div style="padding:8px;margin:4px 0;background:var(--acc-bg);border-left:3px solid var(--acc)">2. <b>Shell (bash)</b> executes ps utility</div>
      <div style="padding:8px;margin:4px 0;background:var(--hl-bg);border-left:3px solid var(--hl)">3. ps reads <b>Kernel</b>: /proc filesystem</div>
      <div style="padding:8px;margin:4px 0;background:var(--adv-bg);border-left:3px solid var(--adv)">4. <b>Kernel Process Manager</b> provides PCB info</div>
      <div style="padding:8px;margin:4px 0;background:var(--ok-bg);border-left:3px solid var(--ok)">5. Process list displayed with PID, CPU%, MEM%</div>
    </div>
  `;
  document.getElementById(containerId + '_cap').textContent = 'ps command flow: Utility → Kernel /proc → Process Table';
}

function resetComponents(containerId) {
  initComponentInteraction(containerId);
}

// Topic 5: Interrupts
function initInterruptSim(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Interrupt Handling Simulation</span></div>
    <div style="padding:20px">
      <div style="text-align:center;margin-bottom:12px">
        <div id="${containerId}_status" style="padding:12px;background:var(--acc-bg);border-radius:6px;font-weight:600">CPU Status: Running Process A</div>
      </div>
      <div id="${containerId}_steps" style="min-height:150px;font-size:0.9em"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Trigger an interrupt to see the handling process.</div>
  `;
  
  AnimState[containerId] = { interrupted: false };
}

function triggerKeyboardInt(containerId) {
  const statusDiv = document.getElementById(containerId + '_status');
  const stepsDiv = document.getElementById(containerId + '_steps');
  
  statusDiv.innerHTML = 'CPU Status: <span style="color:var(--hl)">Handling Keyboard Interrupt</span>';
  
  let step = 0;
  const steps = [
    '⌨️  Keyboard interrupt signal (IRQ 1) received',
    '💾 CPU saves current process context (registers, PC)',
    '🔍 CPU reads interrupt vector table → ISR address',
    '⚙️  Execute Interrupt Service Routine (keyboard_handler)',
    '📝 Read keystroke from keyboard buffer',
    '✅ ISR completes, restore process context',
    '▶️  Resume Process A execution'
  ];
  
  stepsDiv.innerHTML = '';
  const interval = setInterval(() => {
    if (step >= steps.length) {
      clearInterval(interval);
      statusDiv.innerHTML = 'CPU Status: <span style="color:var(--ok)">Running Process A (Resumed)</span>';
      return;
    }
    stepsDiv.innerHTML += `<div style="padding:6px;margin:4px 0;background:var(--soft);border-radius:4px">${steps[step]}</div>`;
    step++;
  }, 800);
  
  document.getElementById(containerId + '_cap').textContent = 'Keyboard interrupt handling in progress...';
}

function triggerTimerInt(containerId) {
  const statusDiv = document.getElementById(containerId + '_status');
  const stepsDiv = document.getElementById(containerId + '_steps');
  
  statusDiv.innerHTML = 'CPU Status: <span style="color:var(--hl)">Handling Timer Interrupt</span>';
  
  stepsDiv.innerHTML = `
    <div style="padding:6px;margin:4px 0;background:var(--soft);border-radius:4px">⏰ Timer interrupt (IRQ 0) - time slice expired</div>
    <div style="padding:6px;margin:4px 0;background:var(--soft);border-radius:4px">💾 Save Process A context</div>
    <div style="padding:6px;margin:4px 0;background:var(--hl-bg);border-radius:4px">🔄 Context switch: Process A → Ready Queue</div>
    <div style="padding:6px;margin:4px 0;background:var(--acc-bg);border-radius:4px">📋 Scheduler selects Process B from Ready Queue</div>
    <div style="padding:6px;margin:4px 0;background:var(--ok-bg);border-radius:4px">▶️  Load Process B context and start execution</div>
  `;
  
  statusDiv.innerHTML = 'CPU Status: <span style="color:var(--ok)">Running Process B (After Context Switch)</span>';
  document.getElementById(containerId + '_cap').textContent = 'Timer interrupt caused process context switch';
}

function resetInterruptSim(containerId) {
  initInterruptSim(containerId);
}

// Topic 6: System Calls
function initSyscallFlow(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">System Call Execution Flow</span></div>
    <div style="padding:20px">
      <div id="${containerId}_flow" style="min-height:200px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Execute a system call to see mode switching.</div>
  `;
}

function executeFork(containerId) {
  const flowDiv = document.getElementById(containerId + '_flow');
  flowDiv.innerHTML = `
    <div style="font-size:0.9em">
      <div style="padding:10px;margin:6px 0;background:var(--soft);border:2px solid var(--line);border-radius:6px">
        <b style="color:var(--acc)">USER MODE</b><br>
        <code>pid_t child_pid = fork();</code>
      </div>
      <div style="text-align:center;padding:8px">↓ Trap (Software Interrupt)</div>
      <div style="padding:10px;margin:6px 0;background:var(--hl-bg);border:2px solid var(--hl);border-radius:6px">
        <b style="color:var(--hl)">KERNEL MODE</b><br>
        1. Duplicate parent PCB<br>
        2. Allocate new PID (e.g., 5678)<br>
        3. Copy memory pages (COW)<br>
        4. Create child process<br>
        Return: child PID to parent, 0 to child
      </div>
      <div style="text-align:center;padding:8px">↑ Return to User Mode</div>
      <div style="padding:10px;margin:6px 0;background:var(--ok-bg);border:2px solid var(--ok);border-radius:6px">
        <b style="color:var(--ok)">USER MODE</b><br>
        Parent receives: 5678<br>
        Child receives: 0
      </div>
    </div>
  `;
  document.getElementById(containerId + '_cap').textContent = 'fork() system call created a new process (PID 5678)';
}

function executeRead(containerId) {
  const flowDiv = document.getElementById(containerId + '_flow');
  flowDiv.innerHTML = `
    <div style="font-size:0.9em">
      <div style="padding:10px;margin:6px 0;background:var(--soft);border:2px solid var(--line);border-radius:6px">
        <b style="color:var(--acc)">USER MODE</b><br>
        <code>int bytes = read(fd, buffer, 1024);</code>
      </div>
      <div style="text-align:center;padding:8px">↓ System Call Trap</div>
      <div style="padding:10px;margin:6px 0;background:var(--hl-bg);border:2px solid var(--hl);border-radius:6px">
        <b style="color:var(--hl)">KERNEL MODE</b><br>
        1. Validate file descriptor<br>
        2. Check permissions<br>
        3. Invoke file system driver<br>
        4. Read data from disk<br>
        5. Copy data to user buffer<br>
        Return: bytes read
      </div>
      <div style="text-align:center;padding:8px">↑ Return to User Mode</div>
      <div style="padding:10px;margin:6px 0;background:var(--ok-bg);border:2px solid var(--ok);border-radius:6px">
        <b style="color:var(--ok)">USER MODE</b><br>
        bytes = 1024 (success)
      </div>
    </div>
  `;
  document.getElementById(containerId + '_cap').textContent = 'read() system call read 1024 bytes from file';
}

function resetSyscall(containerId) {
  initSyscallFlow(containerId);
}

// ===== SECTION 2: Process Management =====

// Topic 7: Process States
function initProcessStates(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = { currentState: 'New', pathIndex: 0 };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Process State Transitions</span></div>
    <div style="padding:16px">
      <div id="${containerId}_diagram" class="u1sim-flow"></div>
      <div id="${containerId}_transition" class="u1sim-caption" aria-live="polite"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Click transition buttons to move the process through different states.</div>
  `;
  
  const steps = [
    { state: 'New', message: 'A new process is being created; the OS is preparing its process control block.' },
    { state: 'Ready', message: 'The process is admitted to memory and waits in the ready queue.' },
    { state: 'Running', message: 'The scheduler dispatches the ready process to the CPU.' },
    { state: 'Waiting', message: 'The running process requests I/O and waits for the event to complete.' },
    { state: 'Ready', message: 'I/O completes; the process returns to the ready queue.' },
    { state: 'Running', message: 'The scheduler selects the process again and restores its CPU context.' },
    { state: 'Terminated', message: 'The process finishes; the OS releases its resources.' }
  ];
  AnimState[containerId].steps = steps;
  renderProcessStateStep(containerId, 0);
}

function renderProcessStateStep(containerId, index) {
  const state = AnimState[containerId];
  if (!state || !state.steps) return;
  state.pathIndex = Math.max(0, Math.min(index, state.steps.length - 1));
  state.currentState = state.steps[state.pathIndex].state;
  drawStateDiagram(containerId);
  const explanation = document.getElementById(containerId + '_transition');
  const cap = document.getElementById(containerId + '_cap');
  if (explanation) explanation.textContent = state.steps[state.pathIndex].message;
  if (cap) cap.textContent = state.steps[state.pathIndex].message;
}

function drawStateDiagram(containerId) {
  const state = AnimState[containerId];
  const diagram = document.getElementById(containerId + '_diagram');
  if (!state || !diagram) return;
  
  const states = ['New', 'Ready', 'Running', 'Waiting', 'Terminated'];
  const current = state.currentState;
  
  diagram.innerHTML = states.map((name, index) => `
    ${index ? '<span aria-hidden="true" style="align-self:center;color:var(--muted)">→</span>' : ''}
    <div class="u1sim-card${name === current ? ' is-active' : ''}" aria-current="${name === current ? 'step' : 'false'}">
      <b>${name}</b>
      <div style="margin-top:7px;font-size:.82em;color:var(--muted)">${name === current ? '● Process here' : '○'}</div>
    </div>
  `).join('');
}

function transitionNewReady(containerId) {
  renderProcessStateStep(containerId, 1);
}

function transitionReadyRunning(containerId) {
  renderProcessStateStep(containerId, 2);
}

function transitionRunningWaiting(containerId) {
  renderProcessStateStep(containerId, 3);
}

function transitionWaitingReady(containerId) {
  renderProcessStateStep(containerId, 4);
}

function transitionRunningTerminated(containerId) {
  renderProcessStateStep(containerId, 6);
}

function resetProcessStates(containerId) {
  renderProcessStateStep(containerId, 0);
}

// Topic 8: fork() Demo
function initForkDemo(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">fork() Process Creation</span></div>
    <div style="padding:20px">
      <div id="${containerId}_procs" style="min-height:150px"></div>
      <button type="button" id="${containerId}_wait" style="margin-top:8px">Child exits · parent wait()</button>
    </div>
    <div class="acap" id="${containerId}_cap">Click "Execute fork()" to see process duplication.</div>
  `;
  
  const steps = [
    { title: 'Parent before fork()', detail: 'One process runs the original program.' },
    { title: 'fork() returns twice', detail: 'The parent receives child PID 5678; the child receives 0. Both continue after fork().' },
    { title: 'Child calls exec()', detail: 'The child keeps its PID but replaces its code, data, and stack with the new program image.' },
    { title: 'Child exits; parent waits', detail: 'The child terminates and the parent collects its exit status with wait().' }
  ];
  AnimState[containerId] = { forked: false, execed: false, stage: 0, steps };
  document.getElementById(containerId + '_wait').onclick = () => finishForkDemo(containerId);
  renderForkStep(containerId, 0, steps[0]);
}

function renderForkStep(containerId, index, step) {
  const procsDiv = document.getElementById(containerId + '_procs');
  const cap = document.getElementById(containerId + '_cap');
  if (!procsDiv || !cap) return;
  const processCard = (title, body, color) => `
    <div class="u1sim-card${index >= 1 ? ' is-active' : ''}" style="text-align:left;background:${color}">
      <b>${title}</b><div style="margin-top:8px;font: .84em/1.6 var(--mono)">
        ${body}
      </div>
    </div>`;
  const parent = processCard('Parent Process (PID 1234)', `Code: ${index >= 2 ? 'main() continues' : 'main() { ... }'}<br>Data: x=10, y=20<br>${index === 1 ? 'fork() returns: 5678' : index === 3 ? 'wait() collects child status' : 'Original program continues'}`, 'var(--acc-bg)');
  if (index === 0) {
    procsDiv.innerHTML = `<div class="u1sim-flow">${parent}</div>`;
  } else if (index === 3) {
    procsDiv.innerHTML = `<div class="u1sim-flow">${parent}${processCard('Child (PID 5678) · Terminated', 'Exit status collected by parent; child resources can be released.', 'var(--soft)')}</div>`;
  } else {
    const childBody = index === 1
      ? 'Code: main() { ... } (copy-on-write)<br>Data: x=10, y=20<br>fork() returns: 0'
      : 'Code: new_program() { ... }<br>Data: fresh program data<br>exec() replaces the process image';
    procsDiv.innerHTML = `<div class="u1sim-flow">${parent}${processCard('Child Process (PID 5678)', childBody, index === 1 ? 'var(--hl-bg)' : 'var(--adv-bg)')}</div>`;
  }
  cap.textContent = `Step ${index + 1}: ${step.detail}`;
}

function demonstrateFork(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  state.forked = true;
  state.stage = 1;
  renderForkStep(containerId, state.stage, state.steps[state.stage]);
}

function demonstrateExec(containerId) {
  const state = AnimState[containerId];
  if (!state.forked) {
    document.getElementById(containerId + '_cap').textContent = 'Execute fork() first!';
    return;
  }
  state.execed = true;
  state.stage = 2;
  renderForkStep(containerId, state.stage, state.steps[state.stage]);
}

function finishForkDemo(containerId) {
  const state = AnimState[containerId];
  if (!state || !state.execed) {
    const cap = document.getElementById(containerId + '_cap');
    if (cap) cap.textContent = 'Create the child with fork(), then replace its program with exec() before the parent waits.';
    return;
  }
  state.stage = 3;
  renderForkStep(containerId, state.stage, state.steps[state.stage]);
}

function resetForkDemo(containerId) {
  initForkDemo(containerId);
}

// Topic 9: CPU Scheduling
function initSchedulingDemo(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  stopU1StepController(containerId);
  
  AnimState[containerId] = {
    processes: [
      { name: 'P1', arrival: 0, burst: 10, color: '#e8f5ec' },
      { name: 'P2', arrival: 0, burst: 5, color: '#e7f4f1' },
      { name: 'P3', arrival: 0, burst: 8, color: '#fdf3e1' }
    ],
    quantum: 4
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">CPU Scheduling Algorithms Comparison</span></div>
    <div style="padding:12px">
      <div class="lab">Process Set</div>
      <table class="t" style="margin-bottom:12px">
        <tr><th>Process</th><th>Arrival Time</th><th>Burst Time</th></tr>
        <tr><td>P1</td><td>0</td><td>10 ms</td></tr>
        <tr><td>P2</td><td>0</td><td>5 ms</td></tr>
        <tr><td>P3</td><td>0</td><td>8 ms</td></tr>
      </table>
      <div id="${containerId}_queue" class="u1sim-caption">Ready queue: P1 → P2 → P3</div>
      <div id="${containerId}_timeline" style="min-height:120px;margin:12px 0"></div>
      <div id="${containerId}_metrics" style="margin-top:12px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Select an algorithm to see execution timeline and metrics.</div>
  `;
}

function runScheduling(containerId, algorithm) {
  const state = AnimState[containerId];
  if (!state) return;
  const bursts = { P1: 10, P2: 5, P3: 8 };
  const colors = { P1: '#e8f5ec', P2: '#e7f4f1', P3: '#fdf3e1' };
  const names = algorithm === 'FCFS' ? ['P1', 'P2', 'P3'] : algorithm === 'SJF' ? ['P2', 'P3', 'P1'] : [];
  const slices = [];
  let time = 0;
  if (algorithm === 'RR') {
    const remaining = { ...bursts };
    const queue = ['P1', 'P2', 'P3'];
    while (queue.length) {
      const process = queue.shift();
      const duration = Math.min(4, remaining[process]);
      slices.push({ process, start: time, end: time + duration });
      time += duration;
      remaining[process] -= duration;
      if (remaining[process] > 0) queue.push(process);
      slices[slices.length - 1].queue = queue.slice();
    }
  } else {
    names.forEach((process, index) => {
      const start = time;
      time += bursts[process];
      slices.push({
        process,
        start,
        end: time,
        queue: names.slice(index + 1)
      });
    });
  }
  const metricsByAlgorithm = {
    FCFS: `<table class="t"><tr><th>Process</th><th>Waiting Time</th><th>Turnaround Time</th></tr><tr><td>P1</td><td>0 ms</td><td>10 ms</td></tr><tr><td>P2</td><td>10 ms</td><td>15 ms</td></tr><tr><td>P3</td><td>15 ms</td><td>23 ms</td></tr><tr><td><b>Average</b></td><td><b>8.33 ms</b></td><td><b>16 ms</b></td></tr></table>`,
    SJF: `<table class="t"><tr><th>Process</th><th>Waiting Time</th><th>Turnaround Time</th></tr><tr><td>P2</td><td>0 ms</td><td>5 ms</td></tr><tr><td>P3</td><td>5 ms</td><td>13 ms</td></tr><tr><td>P1</td><td>13 ms</td><td>23 ms</td></tr><tr><td><b>Average</b></td><td><b>6 ms</b></td><td><b>13.67 ms</b></td></tr></table>`,
    RR: `<table class="t"><tr><th>Process</th><th>Waiting Time</th><th>Turnaround Time</th></tr><tr><td>P1</td><td>13 ms</td><td>23 ms</td></tr><tr><td>P2</td><td>12 ms</td><td>17 ms</td></tr><tr><td>P3</td><td>13 ms</td><td>21 ms</td></tr><tr><td><b>Average</b></td><td><b>12.67 ms</b></td><td><b>20.33 ms</b></td></tr></table>`
  };
  const explanations = {
    FCFS: 'FCFS runs jobs in arrival order; a long first job can make short jobs wait (convoy effect).',
    SJF: 'SJF selects the shortest available burst first; this set minimizes average waiting time.',
    RR: 'Round Robin gives each ready process up to 4 ms, then places unfinished work at the queue tail.'
  };
  document.getElementById(containerId + '_timeline').innerHTML = `<div class="lab">${algorithm === 'RR' ? 'Round Robin (quantum = 4 ms)' : algorithm === 'SJF' ? 'Shortest Job First' : 'First Come First Served'}</div><div id="${containerId}_gantt" style="display:flex;min-height:40px;border:1px solid var(--line);border-radius:6px;overflow:hidden"></div><div id="${containerId}_times" style="display:flex;font-size:.75em;color:var(--muted);margin-top:3px"></div>`;
  document.getElementById(containerId + '_metrics').innerHTML = metricsByAlgorithm[algorithm];
  const steps = [{ process: null, start: 0, end: 0, queue: ['P1', 'P2', 'P3'], detail: 'The scheduler inspects the ready queue before dispatching a process.' }]
    .concat(slices.map(slice => ({
      ...slice,
      detail: `${slice.process} runs from ${slice.start} to ${slice.end} ms${slice.queue.length ? `; ready queue: ${slice.queue.join(', ')}` : '; ready queue is empty'}.`
    })));
  mountU1StepControls(containerId, steps, (index, step) => {
    const completed = slices.slice(0, index);
    const gantt = document.getElementById(containerId + '_gantt');
    gantt.innerHTML = completed.map((slice, sliceIndex) => `
      <div style="flex:${slice.end - slice.start};display:flex;align-items:center;justify-content:center;min-width:24px;padding:7px 2px;background:${colors[slice.process]};border-right:1px solid var(--line);${sliceIndex === index - 1 ? 'outline:3px solid var(--acc);outline-offset:-3px' : ''}" title="${slice.process}: ${slice.start}-${slice.end} ms">${slice.process}</div>
    `).join('');
    document.getElementById(containerId + '_times').innerHTML = completed.map((slice, sliceIndex) => `<span style="flex:${slice.end - slice.start}">${sliceIndex === 0 ? slice.start : ''} ─ ${slice.end}</span>`).join('');
    document.getElementById(containerId + '_queue').innerHTML = `<b>Ready queue:</b> ${step.queue.length ? step.queue.join(' → ') : 'empty'}${step.process ? ` &nbsp; <b>CPU:</b> ${step.process} (${step.start}–${step.end} ms)` : ''}`;
    document.getElementById(containerId + '_cap').textContent = `${step.detail} ${index === slices.length ? explanations[algorithm] : ''}`;
  }, {
    controls: ['play', 'pause', 'previous', 'next', 'speed'],
    labels: { play: 'Animate Schedule', previous: 'Previous Slice', next: 'Next Slice' }
  });
}

function runFCFS(containerId) {
  runScheduling(containerId, 'FCFS');
}

function runSJF(containerId) {
  runScheduling(containerId, 'SJF');
}

function runRR(containerId) {
  runScheduling(containerId, 'RR');
}

function resetScheduling(containerId) {
  initSchedulingDemo(containerId);
}

// Topic 10: Threads
function initThreadMemory(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = { threadCount: 1, memoryFocus: 'all', executionStep: 0, activeThread: 0, sharedCounter: 0 };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Thread Memory Sharing</span></div>
    <div style="padding:20px">
      <div id="${containerId}_memory" class="u1sim-thread-memory" style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px"></div>
      <div id="${containerId}_execution" class="u1sim-caption" aria-live="polite"></div>
      <button type="button" id="${containerId}_schedule" style="margin-top:10px">Schedule next thread</button>
    </div>
    <div class="acap" id="${containerId}_cap">Threads share code, data, and heap but have separate stacks.</div>
  `;
  
  renderThreadMemory(containerId);
  document.getElementById(containerId + '_schedule').onclick = () => scheduleNextThread(containerId);
  renderThreadExecution(containerId);
}

function scheduleNextThread(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  state.executionStep++;
  state.activeThread = ((state.executionStep - 1) % state.threadCount) + 1;
  state.sharedCounter++;
  renderThreadMemory(containerId);
  renderThreadExecution(containerId);
}

function renderThreadExecution(containerId) {
  const state = AnimState[containerId];
  const execution = document.getElementById(containerId + '_execution');
  const cap = document.getElementById(containerId + '_cap');
  if (!state || !execution || !cap) return;
  const message = state.executionStep
    ? `The scheduler runs Thread ${state.activeThread}; it increments data shared by the process.`
    : 'A process owns shared code, data, and heap; each thread has private execution state. Select the scheduler to run a thread.';
  execution.innerHTML = `${state.activeThread ? `<b>CPU running Thread ${state.activeThread}</b> · ` : ''}Shared counter: <b>${state.sharedCounter}</b> · ${message}`;
  cap.textContent = message;
}

function createThread(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  if (state.threadCount >= 4) {
    document.getElementById(containerId + '_cap').textContent = 'Maximum 4 threads for visualization';
    return;
  }
  
  state.threadCount++;
  renderThreadMemory(containerId);
  document.getElementById(containerId + '_cap').textContent = `Thread ${state.threadCount} created - has own stack, shares code/data/heap`;
}

function showThreadMemory(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  state.memoryFocus = state.memoryFocus === 'all' ? 'shared' : state.memoryFocus === 'shared' ? 'private' : 'all';
  renderThreadMemory(containerId);
  const message = state.memoryFocus === 'shared'
    ? 'Shared view: all threads use the same code, data, and heap.'
    : state.memoryFocus === 'private'
      ? 'Private view: each thread has its own stack for local variables and return addresses.'
      : 'Overview: code, data, and heap are shared; each thread has a separate stack.';
  document.getElementById(containerId + '_cap').textContent = message;
}

function renderThreadMemory(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const memDiv = document.getElementById(containerId + '_memory');
  if (!memDiv) return;
  const sharedOpacity = state.memoryFocus === 'private' ? '0.45' : '1';
  const sharedBorder = state.memoryFocus === 'shared' ? '3px solid var(--acc)' : '2px solid var(--ok)';
  const stackOpacity = state.memoryFocus === 'shared' ? '0.45' : '1';
  const stackBorder = state.memoryFocus === 'private' ? '3px solid var(--acc)' : '2px solid var(--acc)';
  
  // Shared sections
  const sharedHtml = `
    <div style="border:${sharedBorder};opacity:${sharedOpacity};padding:12px;border-radius:6px;background:var(--ok-bg);grid-column:1/-1">
      <b>Code Segment (Shared)</b><br>
      <span style="font-size:0.85em;color:var(--muted)">main(), functions, program instructions</span>
    </div>
    <div style="border:${sharedBorder};opacity:${sharedOpacity};padding:12px;border-radius:6px;background:var(--ok-bg);grid-column:1/-1">
      <b>Data Segment (Shared)</b><br>
      <span style="font-size:0.85em;color:var(--muted)">Global variables, static data</span>
    </div>
    <div style="border:${sharedBorder};opacity:${sharedOpacity};padding:12px;border-radius:6px;background:var(--ok-bg);grid-column:1/-1">
      <b>Heap (Shared)</b><br>
      <span style="font-size:0.85em;color:var(--muted)">Dynamically allocated memory (malloc)</span>
    </div>
  `;
  
  // Separate stacks
  const stacksHtml = Array.from({length: state.threadCount}, (_, i) => `
    <div class="u1sim-card${state.activeThread === i + 1 ? ' is-active' : ''}" style="border:${state.activeThread === i + 1 ? '3px solid var(--adv)' : stackBorder};opacity:${stackOpacity};padding:12px;border-radius:6px;background:var(--acc-bg)">
      <b>Thread ${i + 1} Stack</b><br>
      <span style="font-size:0.85em;color:var(--muted)">Local vars, return addr</span>
    </div>
  `).join('');
  
  memDiv.innerHTML = sharedHtml + stacksHtml;
}

function resetThreadMemory(containerId) {
  initThreadMemory(containerId);
}

// Topic 11: Multithreading Models
function initThreadModels(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Multithreading Models</span></div>
    <div style="padding:20px">
      <div id="${containerId}_model" style="min-height:200px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Select a threading model to see user-to-kernel thread mapping.</div>
  `;
  
  AnimState[containerId] = { model: 'manytoone' };
  showManyToOne(containerId);
}

function renderThreadModel(containerId, model, stepIndex) {
  const modelDiv = document.getElementById(containerId + '_model');
  const definitions = {
    manytoone: {
      title: 'Many-to-One Model',
      pairs: [[1, 1], [2, 1], [3, 1], [4, 1]],
      kernelCount: 1,
      detail: 'All user threads share one kernel thread: low overhead, but one blocking call can block the process and it cannot run threads in parallel.'
    },
    onetoone: {
      title: 'One-to-One Model',
      pairs: [[1, 1], [2, 2], [3, 3]],
      kernelCount: 3,
      detail: 'Each user thread has a kernel thread, allowing parallelism and independent blocking at the cost of more kernel resources. Linux uses this model.'
    },
    manytomany: {
      title: 'Many-to-Many Model',
      pairs: [[1, 1], [2, 2], [3, 3], [4, 1], [5, 2]],
      kernelCount: 3,
      detail: 'The runtime multiplexes more user threads onto a smaller or equal number of kernel threads, combining flexibility with parallel execution.'
    }
  };
  const definition = definitions[model];
  if (!modelDiv || !definition) return;
  AnimState[containerId].model = model;
  modelDiv.innerHTML = `
    <div class="lab">${definition.title}: user-to-kernel mappings</div>
    <div class="u1sim-model-columns" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div><b style="color:var(--acc)">User threads</b>${Array.from(new Set(definition.pairs.map(pair => pair[0]))).map(thread => `<div class="u1sim-card${definition.pairs.findIndex(pair => pair[0] === thread) <= stepIndex ? ' is-active' : ''}" style="margin-top:6px">U-Thread ${thread}</div>`).join('')}</div>
      <div><b style="color:var(--hl)">Kernel threads</b>${Array.from({ length: definition.kernelCount }, (_, index) => `<div class="u1sim-card${definition.pairs.some((pair, pairIndex) => pair[1] === index + 1 && pairIndex <= stepIndex) ? ' is-active' : ''}" style="margin-top:6px">K-Thread ${index + 1}</div>`).join('')}</div>
    </div>
    <div style="margin-top:10px"><b>Mapping sequence</b>${definition.pairs.map((pair, index) => `<div class="u1sim-card${index === stepIndex ? ' is-active' : ''}" style="margin-top:5px;padding:7px">U-Thread ${pair[0]} → K-Thread ${pair[1]}</div>`).join('')}</div>
    <div class="u1sim-caption">${definition.detail}</div>
  `;
  document.getElementById(containerId + '_cap').textContent =
    `Mapping ${Math.min(stepIndex + 1, definition.pairs.length)} of ${definition.pairs.length}: U-Thread ${definition.pairs[Math.min(stepIndex, definition.pairs.length - 1)][0]} maps to K-Thread ${definition.pairs[Math.min(stepIndex, definition.pairs.length - 1)][1]}.`;
}

function selectThreadModel(containerId, model) {
  const definitions = {
    manytoone: [[1, 1], [2, 1], [3, 1], [4, 1]],
    onetoone: [[1, 1], [2, 2], [3, 3]],
    manytomany: [[1, 1], [2, 2], [3, 3], [4, 1], [5, 2]]
  };
  const pairs = definitions[model];
  if (!pairs) return;
  mountU1StepControls(containerId, pairs, index => renderThreadModel(containerId, model, index), {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Mapping', next: 'Next Mapping' }
  });
}

function showManyToOne(containerId) {
  selectThreadModel(containerId, 'manytoone');
}

function showOneToOne(containerId) {
  selectThreadModel(containerId, 'onetoone');
}

function showManyToMany(containerId) {
  selectThreadModel(containerId, 'manytomany');
}

// Topic 12: Threading Issues
function initSignalDemo(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Threading Issues: Race Conditions, Fork, Signals</span></div>
    <div style="padding:20px">
      <div class="u1sim-mode-controls" role="group" aria-label="Threading issue scenario">
        <button type="button" data-issue="fork">fork() semantics</button>
        <button type="button" data-issue="race">Race condition</button>
        <button type="button" data-issue="mutex">With mutex</button>
        <button type="button" data-issue="cancel">Cancellation</button>
      </div>
      <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:12px 0">
        ${[1,2,3].map(i => `<div id="${containerId}_thread${i}" class="u1sim-card"><b>Thread ${i}</b><div style="font-size:.82em;color:var(--muted)">waiting</div></div>`).join('')}
      </div>
      <div id="${containerId}_signal" style="min-height:100px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Send signals to see which threads receive them.</div>
  `;
  AnimState[containerId] = { issueMode: 'fork', signal: 'SIGTERM', sharedCounter: 0 };
  container.querySelectorAll('[data-issue]').forEach(button => {
    button.onclick = () => selectThreadIssueMode(containerId, button.dataset.issue);
  });
  selectThreadIssueMode(containerId, 'fork');
}

function selectThreadIssueMode(containerId, mode, signal) {
  const state = AnimState[containerId];
  if (!state) return;
  state.issueMode = mode;
  if (signal) state.signal = signal;
  const definitions = {
    fork: [
      { title: 'Three threads in parent', text: 'All three threads are active before fork().' },
      { thread: 2, title: 'Thread 2 calls fork()', text: 'In the child process, only the calling thread (Thread 2) is replicated.' },
      { thread: 2, title: 'Child continues safely', text: 'Other parent threads do not exist in the child; inherited locks may need care before exec().' }
    ],
    race: [
      { thread: 0, text: 'Shared counter starts at 0. Two threads will increment it without a lock.' },
      { thread: 1, text: 'Thread 1 reads counter = 0 into a register.' },
      { thread: 2, text: 'Before Thread 1 writes, Thread 2 also reads counter = 0.' },
      { thread: 1, text: 'Thread 1 writes 1.' },
      { thread: 2, text: 'Thread 2 writes its stale result, 1. One increment is lost (expected 2).' }
    ],
    mutex: [
      { thread: 0, text: 'Shared counter starts at 0. A mutex protects the read-modify-write operation.' },
      { thread: 1, text: 'Thread 1 acquires the mutex; Thread 2 must wait.' },
      { thread: 1, text: 'Thread 1 increments the shared counter to 1, then releases the mutex.' },
      { thread: 2, text: 'Thread 2 acquires the mutex after Thread 1 releases it.' },
      { thread: 2, text: 'Thread 2 increments the value to 2. Both updates are preserved.' }
    ],
    signals: [
      { thread: 0, text: `${state.signal} is raised for the process; the OS selects an eligible thread for a process-directed signal.` },
      { thread: 2, text: `${state.signal} is delivered to one eligible thread, not broadcast to every thread.` },
      { thread: 2, text: state.signal === 'SIGTERM' ? 'The default disposition terminates the whole process, including its threads.' : 'The chosen thread runs its handler; a thread-directed signal targets its specified thread.' }
    ],
    cancel: [
      { thread: 0, text: 'Thread 2 is performing work while cancellation is requested.' },
      { thread: 2, text: 'Cancellation is pending; deferred cancellation waits for a cancellation point.' },
      { thread: 2, text: 'At a cancellation point, Thread 2 can run cleanup handlers and release resources.' },
      { thread: 0, text: 'Thread 2 exits cleanly; other threads continue.' }
    ]
  };
  const steps = definitions[mode];
  if (!steps) return;
  mountU1StepControls(containerId, steps, (index, step) => {
    renderThreadIssueStep(containerId, mode, signal || state.signal, index, step);
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Event', next: 'Next Event' }
  });
}

function renderThreadIssueStep(containerId, mode, signal, index, step) {
  const signalDiv = document.getElementById(containerId + '_signal');
  if (!signalDiv) return;
  const threadId = step.thread || 0;
  [1, 2, 3].forEach(thread => {
    const card = document.getElementById(`${containerId}_thread${thread}`);
    const isActive = threadId === thread;
    card.classList.toggle('is-active', isActive);
    card.innerHTML = `<b>Thread ${thread}</b><div style="font-size:.82em;color:var(--muted)">${isActive ? 'running this step' : mode === 'fork' && index === 2 ? 'parent only' : 'waiting'}</div>`;
  });
  const counter = mode === 'race' ? (index >= 3 ? 1 : 0) : mode === 'mutex' ? (index >= 4 ? 2 : index >= 2 ? 1 : 0) : null;
  if (counter !== null) AnimState[containerId].sharedCounter = counter;
  signalDiv.innerHTML = `
    <div class="u1sim-card is-active" style="text-align:left">
      <b>${mode === 'signals' ? signal : step.title || (mode === 'race' || mode === 'mutex' ? `Shared counter: ${counter}` : mode === 'cancel' ? 'Deferred cancellation' : 'fork() semantics')}</b>
      <div style="margin-top:8px">${step.text}</div>
      ${counter !== null ? `<div style="margin-top:8px"><b>Shared counter = ${counter}</b></div>` : ''}
    </div>
  `;
  document.getElementById(containerId + '_cap').textContent = step.text;
}

function sendSIGTERM(containerId) {
  selectThreadIssueMode(containerId, 'signals', 'SIGTERM');
}

function sendSIGUSR1(containerId) {
  selectThreadIssueMode(containerId, 'signals', 'SIGUSR1');
}

function resetSignalDemo(containerId) {
  initSignalDemo(containerId);
}

// ===== SECTION 3: Memory Management =====

// Topic 13: Paging
function initPagingDemo(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = {
    pageSize: 4096, // 4KB
    frames: [null, null, null, null, null, null, null, null], // 8 frames
    pageTable: {}, // page -> frame mapping
    translation: null
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Paging Visualization</span></div>
    <div style="padding:12px">
      <div class="u1sim-panels" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div>
          <div class="lab">Logical Memory (Pages)</div>
          <div id="${containerId}_pages" style="min-height:100px"></div>
        </div>
        <div>
          <div class="lab">Physical Memory (Frames)</div>
          <div id="${containerId}_frames" style="min-height:100px"></div>
        </div>
      </div>
      <div style="margin-top:12px">
        <div class="lab">Page Table</div>
        <div id="${containerId}_table" style="min-height:60px;padding:8px;border:1px solid var(--line);border-radius:4px"></div>
      </div>
      <div style="display:flex;align-items:end;gap:8px;flex-wrap:wrap;margin-top:12px">
        <label>Logical address
          <input id="${containerId}_address" type="number" min="0" max="32767" value="8196" style="max-width:150px;padding:7px">
        </label>
      </div>
      <div id="${containerId}_translation" class="u1sim-caption"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Page size: 4KB. Click "Allocate Page" to map a page to a frame.</div>
  `;
  
  updatePagingDisplay(containerId);
  buildPagingTranslation(containerId, 8196);
}

function allocatePage(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  // Find next unallocated page
  const pageNum = Object.keys(state.pageTable).length;
  if (pageNum >= 8) {
    document.getElementById(containerId + '_cap').textContent = 'All pages allocated!';
    return;
  }
  
  // Find free frame
  const freeFrame = state.frames.findIndex(f => f === null);
  if (freeFrame === -1) {
    document.getElementById(containerId + '_cap').textContent = 'No free frames!';
    return;
  }
  
  // Allocate
  state.frames[freeFrame] = pageNum;
  state.pageTable[pageNum] = freeFrame;
  
  updatePagingDisplay(containerId);
  document.getElementById(containerId + '_cap').textContent = `Page ${pageNum} → Frame ${freeFrame} (Page Table entry created)`;
}

function translateAddress(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const logicalAddr = Number(document.getElementById(containerId + '_address').value);
  if (!Number.isInteger(logicalAddr) || logicalAddr < 0 || logicalAddr >= state.pageSize * 8) {
    document.getElementById(containerId + '_cap').textContent = 'Enter a whole logical address from 0 to 32767.';
    return;
  }
  buildPagingTranslation(containerId, logicalAddr);
}

function buildPagingTranslation(containerId, logicalAddr) {
  const state = AnimState[containerId];
  if (!state) return;
  const pageNum = Math.floor(logicalAddr / state.pageSize);
  const offset = logicalAddr % state.pageSize;
  const frameNum = state.pageTable[pageNum];
  const steps = frameNum === undefined
    ? [
      { message: `Split ${logicalAddr} by page size ${state.pageSize}: page ${pageNum}, offset ${offset}.` },
      { message: `Page table lookup for page ${pageNum}: no valid frame mapping exists.` },
      { message: `This address causes a page fault. Allocate page ${pageNum} to a frame, then access it again.` }
    ]
    : [
      { message: `Split ${logicalAddr} by page size ${state.pageSize}: page ${pageNum}, offset ${offset}.` },
      { message: `Page table lookup: page ${pageNum} maps to frame ${frameNum}.` },
      { message: `The offset ${offset} is preserved inside the selected frame.` },
      { message: `Physical address = ${frameNum} × ${state.pageSize} + ${offset} = ${frameNum * state.pageSize + offset}.` }
    ];
  state.translation = { logicalAddr, pageNum, offset, frameNum };
  mountU1StepControls(containerId, steps, (index, step) => {
    state.translation.step = index;
    updatePagingDisplay(containerId);
    document.getElementById(containerId + '_translation').textContent = step.message;
    document.getElementById(containerId + '_cap').textContent = step.message;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Translation Stage', next: 'Next Translation Stage' }
  });
}

function updatePagingDisplay(containerId) {
  const state = AnimState[containerId];
  
  // Show pages
  const pagesDiv = document.getElementById(containerId + '_pages');
  pagesDiv.innerHTML = Array.from({length: 8}, (_, i) => `
    <div style="padding:6px;margin:2px 0;background:${state.translation && state.translation.pageNum === i ? 'var(--hl-bg)' : i in state.pageTable ? 'var(--ok-bg)' : 'var(--soft)'};border:${state.translation && state.translation.pageNum === i ? '2px solid var(--hl)' : '1px solid var(--line)'};border-radius:4px;font-size:0.9em">
      Page ${i} ${i in state.pageTable ? `→ Frame ${state.pageTable[i]}` : '(not allocated)'}
    </div>
  `).join('');
  
  // Show frames
  const framesDiv = document.getElementById(containerId + '_frames');
  framesDiv.innerHTML = state.frames.map((page, i) => `
    <div style="padding:6px;margin:2px 0;background:${state.translation && state.translation.frameNum === i ? 'var(--hl-bg)' : page !== null ? 'var(--acc-bg)' : 'var(--soft)'};border:${state.translation && state.translation.frameNum === i ? '2px solid var(--hl)' : '1px solid var(--line)'};border-radius:4px;font-size:0.9em">
      Frame ${i} ${page !== null ? `(Page ${page})` : '(free)'}
    </div>
  `).join('');
  
  // Show page table
  const tableDiv = document.getElementById(containerId + '_table');
  if (Object.keys(state.pageTable).length === 0) {
    tableDiv.innerHTML = '<span style="color:var(--muted)">No mappings yet</span>';
  } else {
    tableDiv.innerHTML = Object.entries(state.pageTable).map(([page, frame]) => 
      `<span style="display:inline-block;margin:4px;padding:4px 8px;background:${state.translation && state.translation.pageNum === Number(page) ? 'var(--hl-bg)' : 'var(--soft)'};border:1px solid var(--line);border-radius:4px;font-size:0.85em">P${page}→F${frame}</span>`
    ).join('');
  }
}

function resetPaging(containerId) {
  initPagingDemo(containerId);
}

// Topic 14: Segmentation
function initSegmentation(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = {
    segments: [
      { name: 'Code', base: 1000, limit: 2000, color: '#e8f5ec' },
      { name: 'Data', base: 4300, limit: 1000, color: '#e7f4f1' },
      { name: 'Stack', base: 7000, limit: 1500, color: '#fdf3e1' },
      { name: 'Heap', base: 9500, limit: 3000, color: '#efecf9' }
    ],
    tableVisible: false,
    translation: null
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Segmentation</span></div>
    <div style="padding:20px">
      <div id="${containerId}_segments"></div>
      <div style="margin-top:16px">
        <div class="lab">Segment Table</div>
        <div id="${containerId}_table"></div>
      </div>
      <div style="display:flex;align-items:end;gap:8px;flex-wrap:wrap;margin-top:12px">
        <label>Segment
          <select id="${containerId}_segment">${['Code', 'Data', 'Stack', 'Heap'].map((name, index) => `<option value="${index}"${index === 1 ? ' selected' : ''}>${index}: ${name}</option>`).join('')}</select>
        </label>
        <label>Offset (bytes)
          <input id="${containerId}_offset" type="number" min="0" value="950" style="max-width:140px;padding:7px">
        </label>
      </div>
      <div id="${containerId}_translation" class="u1sim-caption"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Process divided into logical segments with variable sizes.</div>
  `;
  
  showSegments(containerId, { hideTable: true });
  segmentTranslate(containerId);
}

function showSegments(containerId, options) {
  const state = AnimState[containerId];
  if (!state) return;
  if (options && Object.prototype.hasOwnProperty.call(options, 'hideTable')) state.tableVisible = !options.hideTable;
  else state.tableVisible = true;
  
  const segDiv = document.getElementById(containerId + '_segments');
  segDiv.innerHTML = state.segments.map((seg, index) => `
    <div style="padding:12px;margin:8px 0;background:${state.translation && state.translation.segment === index ? 'var(--hl-bg)' : seg.color};border:${state.translation && state.translation.segment === index ? '3px solid var(--hl)' : '2px solid var(--line)'};border-radius:6px">
      <b>${seg.name} Segment</b><br>
      <span style="font-size:0.9em">Base: ${seg.base}, Limit: ${seg.limit} bytes</span>
    </div>
  `).join('');
  
  const tableDiv = document.getElementById(containerId + '_table');
  tableDiv.hidden = !state.tableVisible;
  tableDiv.innerHTML = `
    <table class="t">
      <tr><th>Segment</th><th>Base</th><th>Limit</th></tr>
      ${state.segments.map((seg, i) => `<tr><td>${i}: ${seg.name}</td><td>${seg.base}</td><td>${seg.limit}</td></tr>`).join('')}
    </table>
  `;
  
  document.getElementById(containerId + '_cap').textContent = tableDiv.hidden
    ? 'Segments have independent base addresses and limits; select Show Segment Table to inspect the mappings.'
    : 'Segment table stores the base address and limit for each segment.';
}

function segmentTranslate(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const segNum = Number(document.getElementById(containerId + '_segment').value);
  const offset = Number(document.getElementById(containerId + '_offset').value);
  if (!Number.isInteger(segNum) || !Number.isInteger(offset) || offset < 0 || !state.segments[segNum]) {
    document.getElementById(containerId + '_cap').textContent = 'Choose a segment and enter a non-negative whole-number offset.';
    return;
  }
  const seg = state.segments[segNum];
  const valid = offset < seg.limit;
  const steps = [
    { message: `Logical address is the pair (segment ${segNum}, offset ${offset}).` },
    { message: `Segment table entry ${segNum} (${seg.name}): base ${seg.base}, limit ${seg.limit} bytes.` },
    { message: valid ? `Bounds check passes: ${offset} < ${seg.limit}.` : `Bounds check fails: ${offset} is not less than limit ${seg.limit}; this is a segmentation fault.` },
    { message: valid ? `Physical address = base ${seg.base} + offset ${offset} = ${seg.base + offset}.` : 'No physical address is generated for an invalid segment offset.' }
  ];
  state.translation = { segment: segNum, offset };
  mountU1StepControls(containerId, steps, (index, step) => {
    state.translation.step = index;
    showSegments(containerId, { hideTable: !state.tableVisible });
    document.getElementById(containerId + '_translation').textContent = step.message;
    document.getElementById(containerId + '_cap').textContent = step.message;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Translation Stage', next: 'Next Translation Stage' }
  });
}

function resetSegmentation(containerId) {
  initSegmentation(containerId);
}

// Topic 15: Segmentation with Paging
function initSegPageDemo(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  AnimState[containerId] = {
    pageSize: 4096,
    segments: [
      { name: 'Code', table: 'A', limit: 8192, pages: [2, 5] },
      { name: 'Data', table: 'B', limit: 12288, pages: [1, 4, 7] },
      { name: 'Stack', table: 'C', limit: 8192, pages: [3, 6] }
    ],
    translation: null,
    showTables: true
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Segmentation with Paging</span></div>
    <div style="padding:20px">
      <div class="u1sim-segpage-stages" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;text-align:center">
        <div>
          <div class="lab">1. Segment Table</div>
          <div id="${containerId}_segtable" style="padding:12px;border:1px solid var(--line);border-radius:6px;min-height:80px"></div>
        </div>
        <div>
          <div class="lab">2. Page Tables</div>
          <div id="${containerId}_pagetables" style="padding:12px;border:1px solid var(--line);border-radius:6px;min-height:80px"></div>
        </div>
        <div>
          <div class="lab">3. Physical Frames</div>
          <div id="${containerId}_frames" style="padding:12px;border:1px solid var(--line);border-radius:6px;min-height:80px"></div>
        </div>
      </div>
      <div style="display:flex;align-items:end;gap:8px;flex-wrap:wrap;margin-top:12px">
        <label>Segment
          <select id="${containerId}_segment">${['Code', 'Data', 'Stack'].map((name, index) => `<option value="${index}"${index === 1 ? ' selected' : ''}>${index}: ${name}</option>`).join('')}</select>
        </label>
        <label>Offset (bytes)
          <input id="${containerId}_offset" type="number" min="0" value="8200" style="max-width:140px;padding:7px">
        </label>
      </div>
      <div id="${containerId}_flow" style="margin-top:16px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Combined scheme: segments are paged for best of both worlds.</div>
  `;
  
  showBothTables(containerId);
  translateSegPage(containerId);
}

function translateSegPage(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const segNum = Number(document.getElementById(containerId + '_segment').value);
  const offset = Number(document.getElementById(containerId + '_offset').value);
  const segment = state.segments[segNum];
  if (!segment || !Number.isInteger(offset) || offset < 0) {
    document.getElementById(containerId + '_cap').textContent = 'Choose a segment and enter a non-negative whole-number offset.';
    return;
  }
  const valid = offset < segment.limit;
  const page = Math.floor(offset / state.pageSize);
  const pageOffset = offset % state.pageSize;
  const frame = segment.pages[page];
  const steps = [
    { message: `Logical address: segment ${segNum} (${segment.name}), offset ${offset}.` },
    { message: valid ? `Segment table entry ${segNum} selects page table ${segment.table}; limit ${segment.limit} bytes passes.` : `Segment ${segNum} has limit ${segment.limit}; offset ${offset} is out of bounds.` },
    { message: valid ? `Divide offset by ${state.pageSize}: page ${page}, page offset ${pageOffset}.` : 'Translation stops at the segment bounds check.' },
    { message: valid ? `Page table ${segment.table}[${page}] maps to physical frame ${frame}.` : 'No page-table lookup is performed for an invalid segment offset.' },
    { message: valid ? `Physical address = ${frame} × ${state.pageSize} + ${pageOffset} = ${frame * state.pageSize + pageOffset}.` : 'No physical address is generated.' }
  ];
  state.translation = { segment: segNum, offset, page, pageOffset, frame };
  mountU1StepControls(containerId, steps, (index, step) => {
    state.translation.step = index;
    showBothTables(containerId);
    document.getElementById(containerId + '_flow').innerHTML = `
      <div class="u1sim-caption"><b>Two-stage translation</b><div style="margin-top:6px">${step.message}</div></div>
    `;
    document.getElementById(containerId + '_cap').textContent = step.message;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Translation Stage', next: 'Next Translation Stage' }
  });
}

function showBothTables(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const translation = state.translation;
  const segDiv = document.getElementById(containerId + '_segtable');
  segDiv.innerHTML = state.segments.map((segment, index) => `
    <div style="font-size:.85em;text-align:left;padding:4px;border-radius:4px;background:${translation && translation.segment === index ? 'var(--hl-bg)' : ''}">
      Seg ${index} → Page Table ${segment.table} (${segment.limit} bytes)
    </div>
  `).join('');
  
  const pageDiv = document.getElementById(containerId + '_pagetables');
  pageDiv.innerHTML = state.segments.map((segment, index) => `
    <div style="font-size:.85em;text-align:left;padding:4px;margin:3px 0;border-radius:4px;background:${translation && translation.segment === index ? 'var(--hl-bg)' : ''}">
      PT-${segment.table}: ${segment.pages.map((frame, page) => `P${page}→F${frame}`).join(', ')}
    </div>
  `).join('');
  
  const frameDiv = document.getElementById(containerId + '_frames');
  frameDiv.innerHTML = Array.from({ length: 8 }, (_, frame) => {
    const mapped = state.segments.some(segment => segment.pages.includes(frame));
    const active = translation && translation.frame === frame;
    return `<div style="font-size:.82em;text-align:left;padding:3px 5px;background:${active ? 'var(--hl-bg)' : ''}">F${frame}: ${mapped ? 'Allocated' : 'Free'}${active ? ' ← translated page' : ''}</div>`;
  }).join('');
  document.getElementById(containerId + '_cap').textContent = translation
    ? 'Each segment has its own page table; the page table maps pages to physical frames.'
    : 'Each segment has its own page table, pages map to physical frames';
}

function resetSegPage(containerId) {
  initSegPageDemo(containerId);
}

// Topic 16: Virtual Memory
function initVirtualMemory(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = {
    virtualPages: 16, // Process has 16 pages (64KB with 4KB pages)
    physicalFrames: 8, // Only 8 frames available (32KB RAM)
    resident: [0, 2, 5, 7, 10], // Pages currently in RAM
    access: null
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Virtual Memory</span></div>
    <div style="padding:12px">
      <div class="u1sim-panels" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div>
          <div class="lab">Virtual Address Space (64KB)</div>
          <div id="${containerId}_virtual" style="min-height:150px"></div>
        </div>
        <div>
          <div class="lab">Physical RAM (32KB)</div>
          <div id="${containerId}_physical" style="min-height:150px"></div>
        </div>
      </div>
      <div style="margin-top:12px;padding:12px;background:var(--soft);border-radius:6px;font-size:0.9em">
        <b>Key Concept:</b> Process can have 64KB virtual space but only 32KB physical RAM. Unused pages stay on disk.
      </div>
      <div style="display:flex;align-items:end;gap:8px;flex-wrap:wrap;margin-top:12px">
        <label>Virtual page to access
          <input id="${containerId}_page" type="number" min="0" max="15" value="12" style="max-width:130px;padding:7px">
        </label>
      </div>
      <div id="${containerId}_flow" class="u1sim-caption"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Virtual memory allows logical address space to exceed physical memory.</div>
  `;
  
  updateVirtualDisplay(containerId);
  accessVirtual(containerId);
}

function accessVirtual(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const pageNum = Number(document.getElementById(containerId + '_page').value);
  if (!Number.isInteger(pageNum) || pageNum < 0 || pageNum >= state.virtualPages) {
    document.getElementById(containerId + '_cap').textContent = 'Enter a virtual page from 0 to 15.';
    return;
  }
  const original = state.resident.slice();
  const isResident = state.resident.includes(pageNum);
  const projected = original.slice();
  const evicted = !isResident && projected.length >= state.physicalFrames ? projected.shift() : null;
  if (!isResident) projected.push(pageNum);
  const steps = isResident ? [
    { message: `Virtual page ${pageNum} has a valid mapping; the access is already resident in RAM.` },
    { message: `Its frame is ${original.indexOf(pageNum)}. The MMU can translate the address without disk I/O.` }
  ] : [
    { message: `The page table marks virtual page ${pageNum} not present in RAM.` },
    { message: `A page fault occurs. The OS locates virtual page ${pageNum} on backing storage.` },
    { message: evicted === null ? `The OS selects a free frame for page ${pageNum}.` : `RAM is full; the demonstration evicts page ${evicted} to make room.` },
    { message: `Page ${pageNum} is loaded, its valid mapping is updated, and the instruction can retry.` }
  ];
  state.access = { pageNum, original, projected, evicted };
  mountU1StepControls(containerId, steps, (index, step) => {
    state.resident = index === steps.length - 1 ? projected.slice() : original.slice();
    updateVirtualDisplay(containerId);
    document.getElementById(containerId + '_flow').textContent = step.message;
    document.getElementById(containerId + '_cap').textContent = step.message;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Memory Stage', next: 'Next Memory Stage' }
  });
}

function showPageTable(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const virtDiv = document.getElementById(containerId + '_virtual');
  virtDiv.innerHTML = `
    <table class="t" style="font-size:0.85em">
      <tr><th>Page</th><th>Valid</th><th>Frame</th></tr>
      ${Array.from({length: 8}, (_, i) => {
        const isResident = state.resident.includes(i);
        return `<tr><td>P${i}</td><td>${isResident ? '1' : '0'}</td><td>${isResident ? state.resident.indexOf(i) : 'disk'}</td></tr>`;
      }).join('')}
      <tr><td colspan="3" style="text-align:center">... (16 pages total)</td></tr>
    </table>
  `;
  
  document.getElementById(containerId + '_cap').textContent = 'Valid bit: 1 = in RAM, 0 = on disk';
}

function updateVirtualDisplay(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const activePage = state.access && state.access.pageNum;
  
  const virtDiv = document.getElementById(containerId + '_virtual');
  virtDiv.innerHTML = Array.from({length: state.virtualPages}, (_, i) => `
    <span style="display:inline-block;padding:4px 8px;margin:2px;background:${activePage === i ? 'var(--hl-bg)' : state.resident.includes(i) ? 'var(--ok-bg)' : 'var(--soft)'};border:${activePage === i ? '2px solid var(--hl)' : '1px solid var(--line)'};border-radius:4px;font-size:0.8em">
      P${i}
    </span>
  `).join('');
  
  const physDiv = document.getElementById(containerId + '_physical');
  physDiv.innerHTML = Array.from({length: state.physicalFrames}, (_, i) => {
    const page = state.resident[i];
    return `
      <div style="padding:8px;margin:2px 0;background:${page === activePage ? 'var(--hl-bg)' : page !== undefined ? 'var(--acc-bg)' : 'var(--soft)'};border:${page === activePage ? '2px solid var(--hl)' : '1px solid var(--line)'};border-radius:4px;font-size:0.9em">
        Frame ${i} ${page !== undefined ? `← Page ${page}` : '(free)'}
      </div>
    `;
  }).join('');
}

function resetVirtualMem(containerId) {
  initVirtualMemory(containerId);
}

// Topic 17: Demand Paging
function initPageFault(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = {
    resident: [0, 1, 2],
    frames: [0, 1, 2, null],
    targetPage: 4,
    loadedPage: null,
    valid: false
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Page Fault Handling</span></div>
    <div style="padding:20px">
      <div class="u1sim-panels" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div><div class="lab">Page table (valid bit)</div><div id="${containerId}_table"></div></div>
        <div><div class="lab">Physical frames</div><div id="${containerId}_frames"></div></div>
      </div>
      <div style="margin-top:12px"><label>Page to access
        <input id="${containerId}_page" type="number" min="0" max="7" value="2" style="max-width:110px;padding:7px">
      </label></div>
      <div id="${containerId}_steps" style="min-height:80px;margin-top:12px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Click "Trigger Fault" to see the page fault handling process.</div>
  `;
  renderPageFaultMemory(containerId, 0);
  accessPage(containerId);
}

function accessPage(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  const page = Number(document.getElementById(containerId + '_page').value);
  if (!Number.isInteger(page) || page < 0 || page > 7) {
    document.getElementById(containerId + '_cap').textContent = 'Enter a page number from 0 to 7.';
    return;
  }
  if (!state.resident.includes(page)) {
    triggerFault(containerId, page);
    return;
  }
  state.targetPage = page;
  const steps = [
    { message: `The process references page ${page}.` },
    { message: `Its valid bit is 1 and it is already in frame ${state.frames.indexOf(page)}; no page fault occurs.` }
  ];
  mountU1StepControls(containerId, steps, (index, step) => {
    renderPageFaultMemory(containerId, index);
    document.getElementById(containerId + '_steps').innerHTML = `<div class="u1sim-card${index === steps.length - 1 ? ' is-active' : ''}">${step.message}</div>`;
    document.getElementById(containerId + '_cap').textContent = step.message;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Access Stage', next: 'Next Access Stage' }
  });
}

function triggerFault(containerId, requestedPage) {
  const state = AnimState[containerId];
  if (!state) return;
  let page = Number.isInteger(requestedPage) ? requestedPage : Number(document.getElementById(containerId + '_page').value);
  if (!Number.isInteger(page) || page < 0 || page > 7) {
    document.getElementById(containerId + '_cap').textContent = 'Enter a page number from 0 to 7.';
    return;
  }
  if (state.resident.includes(page)) page = Array.from({ length: 8 }, (_, index) => index).find(index => !state.resident.includes(index));
  if (page === undefined) {
    document.getElementById(containerId + '_cap').textContent = 'Every page in this demonstration is already resident.';
    return;
  }
  const originalFrames = state.frames.slice();
  const freeFrame = originalFrames.findIndex(frame => frame === null);
  const frame = freeFrame === -1 ? 0 : freeFrame;
  const projectedFrames = originalFrames.slice();
  const evicted = projectedFrames[frame];
  projectedFrames[frame] = page;
  const steps = [
    { message: `The process references page ${page}; its valid bit is 0.` },
    { message: 'The MMU raises a page-fault trap so the operating system can handle the missing page.' },
    { message: `The OS locates page ${page} in backing storage (swap or the mapped file).` },
    { message: evicted === null ? `The OS selects free frame ${frame}.` : `No frame is free; the OS selects frame ${frame} and evicts page ${evicted}.` },
    { message: `The OS loads page ${page} from storage into frame ${frame}.` },
    { message: `The page table is updated: page ${page} now has a valid mapping to frame ${frame}.` },
    { message: 'The faulting instruction restarts and the memory access succeeds.' }
  ];
  state.targetPage = page;
  state.loadedPage = null;
  state.valid = false;
  document.getElementById(containerId + '_page').value = page;
  mountU1StepControls(containerId, steps, (index, step) => {
    state.frames = index >= 4 ? projectedFrames.slice() : originalFrames.slice();
    state.resident = state.frames.filter(value => value !== null);
    state.loadedPage = index >= 4 ? page : null;
    state.valid = index >= 5;
    renderPageFaultMemory(containerId, index);
    document.getElementById(containerId + '_steps').innerHTML = `<div class="u1sim-card is-active"><b>Step ${index + 1} of ${steps.length}</b><div style="margin-top:6px">${step.message}</div></div>`;
    document.getElementById(containerId + '_cap').textContent = step.message;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Fault Stage', next: 'Next Fault Stage' }
  });
}

function renderPageFaultMemory(containerId, stepIndex) {
  const state = AnimState[containerId];
  if (!state) return;
  const table = document.getElementById(containerId + '_table');
  const frames = document.getElementById(containerId + '_frames');
  if (!table || !frames) return;
  table.innerHTML = Array.from({ length: 8 }, (_, page) => {
    const frame = state.frames.indexOf(page);
    const active = page === state.targetPage;
    const valid = frame >= 0 && (page !== state.loadedPage || state.valid);
    return `<div style="padding:5px;margin:3px;background:${active ? 'var(--hl-bg)' : 'var(--soft)'};border:${active ? '2px solid var(--hl)' : '1px solid var(--line)'};border-radius:4px">Page ${page}: valid ${valid ? 1 : 0}${valid ? ` · frame ${frame}` : ''}</div>`;
  }).join('');
  frames.innerHTML = state.frames.map((page, frame) => `
    <div style="padding:8px;margin:3px;background:${page === state.targetPage && stepIndex >= 4 ? 'var(--ok-bg)' : 'var(--soft)'};border:1px solid var(--line);border-radius:4px">Frame ${frame}: ${page === null ? 'free' : `Page ${page}`}</div>
  `).join('');
}

function resetPageFault(containerId) {
  initPageFault(containerId);
}

// Topic 18: Page Replacement
function initPageReplacement(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  stopU1StepController(containerId);
  
  AnimState[containerId] = {
    refString: [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2],
    frames: 3
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Page Replacement Algorithms</span></div>
    <div style="padding:12px">
      <div style="padding:8px;background:var(--soft);border-radius:4px;margin-bottom:12px">
        <b>Reference String:</b> 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2<br>
        <b>Number of Frames:</b> 3
      </div>
      <div id="${containerId}_result" style="min-height:200px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Select an algorithm to see page replacement sequence and fault count.</div>
  `;
}

function runFIFO(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const frames = [];
  let faults = 0;
  const timeline = [];
  
  state.refString.forEach(page => {
    const idx = frames.indexOf(page);
    if (idx === -1) {
      faults++;
      let victim = null;
      if (frames.length < state.frames) {
        frames.push(page);
      } else {
        victim = frames.shift();
        frames.push(page);
      }
      timeline.push({ page, frames: [...frames], fault: true, victim });
    } else {
      timeline.push({ page, frames: [...frames], fault: false, victim: null });
    }
  });
  
  displayReplacementResult(containerId, 'FIFO (First In First Out)', timeline, faults, `FIFO evicts the page that has been in memory longest. Final faults: ${faults}; FIFO can show Belady's anomaly.`);
}

function runLRU(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const frames = [];
  const lastUsed = new Map();
  let faults = 0;
  const timeline = [];
  let time = 0;
  
  state.refString.forEach(page => {
    time++;
    const idx = frames.indexOf(page);
    if (idx === -1) {
      faults++;
      let victim = null;
      if (frames.length < state.frames) {
        frames.push(page);
      } else {
        let lruPage = frames[0];
        let lruTime = lastUsed.get(frames[0]) || 0;
        frames.forEach(f => {
          const t = lastUsed.get(f) || 0;
          if (t < lruTime) {
            lruTime = t;
            lruPage = f;
          }
        });
        victim = lruPage;
        const lruIdx = frames.indexOf(lruPage);
        frames[lruIdx] = page;
      }
      timeline.push({ page, frames: [...frames], fault: true, victim });
    } else {
      timeline.push({ page, frames: [...frames], fault: false, victim: null });
    }
    lastUsed.set(page, time);
  });
  
  displayReplacementResult(containerId, 'LRU (Least Recently Used)', timeline, faults, `LRU evicts the page that has not been used for the longest time. Final faults: ${faults}; it uses past access history.`);
}

function runOptimal(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const frames = [];
  let faults = 0;
  const timeline = [];
  
  state.refString.forEach((page, currentIdx) => {
    const idx = frames.indexOf(page);
    if (idx === -1) {
      faults++;
      let victim = null;
      if (frames.length < state.frames) {
        frames.push(page);
      } else {
        let victimIdx = 0;
        let farthest = -1;
        frames.forEach((f, i) => {
          const nextUse = state.refString.slice(currentIdx + 1).indexOf(f);
          if (nextUse === -1) {
            // Never used again
            victimIdx = i;
            farthest = Infinity;
          } else if (farthest < Infinity && nextUse > farthest) {
            farthest = nextUse;
            victimIdx = i;
          }
        });
        victim = frames[victimIdx];
        frames[victimIdx] = page;
      }
      timeline.push({ page, frames: [...frames], fault: true, victim });
    } else {
      timeline.push({ page, frames: [...frames], fault: false, victim: null });
    }
  });
  
  displayReplacementResult(containerId, 'Optimal (Belady\'s Algorithm)', timeline, faults, `Optimal evicts the page whose next use is farthest in the future. Final faults: ${faults}; it is a benchmark because future references are unknown in practice.`);
}

function displayReplacementResult(containerId, title, timeline, faults, explanation) {
  const resultDiv = document.getElementById(containerId + '_result');
  if (!resultDiv) return;
  const steps = [{ initial: true, frames: [], fault: false, page: null }].concat(timeline);
  mountU1StepControls(containerId, steps, (index, step) => {
    const processed = timeline.slice(0, Math.max(0, index));
    const faultsSoFar = processed.filter(item => item.fault).length;
    resultDiv.innerHTML = `
      <div class="lab">${title}</div>
      <div style="overflow-x:auto;margin:8px 0">
        <div style="display:grid;grid-template-columns:repeat(${timeline.length},minmax(34px,1fr));gap:3px;min-width:450px;font: .82em var(--mono)">
          ${timeline.map((item, itemIndex) => `<div style="text-align:center;padding:5px 2px;border-radius:4px;background:${itemIndex === index - 1 ? 'var(--hl-bg)' : itemIndex < index - 1 ? item.fault ? 'var(--bad-bg)' : 'var(--ok-bg)' : 'var(--soft)'};border:${itemIndex === index - 1 ? '2px solid var(--hl)' : '1px solid var(--line)'}">${item.page}</div>`).join('')}
        </div>
      </div>
      <div class="u1sim-flow">
        ${Array.from({ length: AnimState[containerId].frames }, (_, frame) => `<div class="u1sim-card${step.frames[frame] !== undefined ? ' is-active' : ''}"><b>Frame ${frame}</b><div style="margin-top:5px">${step.frames[frame] === undefined ? 'empty' : `Page ${step.frames[frame]}`}</div></div>`).join('')}
      </div>
      <div class="u1sim-caption">
        ${step.initial ? 'Ready to begin: all frames are empty.' : `Reference page ${step.page}: ${step.fault ? `FAULT${step.victim === null ? '' : ` · replaced page ${step.victim}`}` : 'HIT'}.`}
        <br>Faults so far: <b>${faultsSoFar}</b> / ${faults}
      </div>
    `;
    document.getElementById(containerId + '_cap').textContent = step.initial
      ? 'Step through the reference string; red entries are faults and green entries are hits.'
      : `${step.fault ? 'Page fault' : 'Page hit'} for page ${step.page}. ${explanation}`;
  }, {
    controls: ['previous', 'next'],
    labels: { previous: 'Previous Reference', next: 'Next Reference' }
  });
}

function resetReplacement(containerId) {
  initPageReplacement(containerId);
}

// Topic 19: Thrashing
function initThrashing(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  AnimState[containerId] = {
    processes: 4,
    totalFrames: 100,
    workingSetSize: 12
  };
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">Thrashing Demonstration</span></div>
    <div style="padding:20px">
      <div id="${containerId}_metrics" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:16px"></div>
      <div id="${containerId}_status" style="padding:16px;border-radius:8px;text-align:center"></div>
      <div id="${containerId}_performance" style="margin-top:12px"></div>
      <div id="${containerId}_workload" class="u1sim-caption" style="margin-top:12px"></div>
    </div>
    <div class="acap" id="${containerId}_cap">Add processes to see thrashing effect when memory is insufficient.</div>
  `;
  
  updateThrashingDisplay(containerId);
  document.getElementById(containerId + '_workload').textContent =
    'Adjust the process count to see how each process competes for the fixed pool of physical frames.';
}

function addProcess(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  if (state.processes >= 20) {
    document.getElementById(containerId + '_cap').textContent = 'The simulation is capped at 20 processes.';
    return;
  }
  state.processes++;
  updateThrashingDisplay(containerId);
  
  const framesPerProc = Math.floor(state.totalFrames / state.processes);
  if (framesPerProc < state.workingSetSize) {
    document.getElementById(containerId + '_cap').textContent = `Process added! Each gets ${framesPerProc} frames < working set ${state.workingSetSize} → THRASHING!`;
  } else {
    document.getElementById(containerId + '_cap').textContent = `Process added. Each gets ${framesPerProc} frames ≥ working set ${state.workingSetSize} → OK`;
  }
}

function removeProcess(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  if (state.processes <= 1) {
    document.getElementById(containerId + '_cap').textContent = 'At least one process must remain in the system.';
    return;
  }
  
  state.processes--;
  updateThrashingDisplay(containerId);
  
  const framesPerProc = Math.floor(state.totalFrames / state.processes);
  document.getElementById(containerId + '_cap').textContent = `Process removed. Each gets ${framesPerProc} frames now.`;
}

function showMetrics(containerId) {
  const state = AnimState[containerId];
  if (!state) return;
  
  const framesPerProc = Math.floor(state.totalFrames / state.processes);
  const thrashing = framesPerProc < state.workingSetSize;
  
  renderThrashingPerformance(containerId, thrashing);
  document.getElementById(containerId + '_cap').textContent = thrashing ? 
    'System is thrashing! High page faults, low CPU usage.' :
    'System healthy. CPU productive, low paging activity.';
}

function renderThrashingPerformance(containerId, thrashing) {
  const panel = document.getElementById(containerId + '_performance');
  if (!panel) return;
  const metrics = [
    { label: 'CPU utilization', value: thrashing ? 15 : 85, color: 'var(--acc)' },
    { label: 'Page-fault rate', value: thrashing ? 95 : 8, color: thrashing ? 'var(--bad)' : 'var(--ok)' },
    { label: 'Disk I/O activity', value: thrashing ? 90 : 15, color: 'var(--hl)' }
  ];
  panel.innerHTML = `<div class="lab">System performance (illustrative)</div>${metrics.map(metric => `
    <div style="display:grid;grid-template-columns:minmax(115px,1fr) 3fr auto;gap:8px;align-items:center;margin:7px 0">
      <span>${metric.label}</span>
      <div style="height:12px;background:var(--soft);border-radius:8px;overflow:hidden"><div style="height:100%;width:${metric.value}%;background:${metric.color};transition:width .35s"></div></div>
      <b>${metric.value}%</b>
    </div>
  `).join('')}`;
}

function updateThrashingDisplay(containerId) {
  const state = AnimState[containerId];
  
  const framesPerProc = Math.floor(state.totalFrames / state.processes);
  const thrashing = framesPerProc < state.workingSetSize;
  
  const metricsDiv = document.getElementById(containerId + '_metrics');
  metricsDiv.innerHTML = `
    <div style="padding:12px;background:var(--soft);border-radius:6px">
      <div style="font-size:0.85em;color:var(--muted)">Processes</div>
      <div style="font-size:1.3em;font-weight:600">${state.processes}</div>
    </div>
    <div style="padding:12px;background:var(--soft);border-radius:6px">
      <div style="font-size:0.85em;color:var(--muted)">Frames per Process</div>
      <div style="font-size:1.3em;font-weight:600">${framesPerProc}</div>
    </div>
    <div style="padding:12px;background:var(--soft);border-radius:6px">
      <div style="font-size:0.85em;color:var(--muted)">Working Set Size</div>
      <div style="font-size:1.3em;font-weight:600">${state.workingSetSize}</div>
    </div>
  `;
  
  const statusDiv = document.getElementById(containerId + '_status');
  renderThrashingPerformance(containerId, thrashing);
  if (thrashing) {
    statusDiv.style.background = 'var(--bad-bg)';
    statusDiv.style.border = '3px solid var(--bad)';
    statusDiv.innerHTML = `
      <div style="font-size:1.5em;font-weight:600;color:var(--bad)">⚠️ THRASHING</div>
      <div style="margin-top:8px">Each process needs ${state.workingSetSize} frames but only gets ${framesPerProc} frames.<br>
      System spends most time paging instead of executing!</div>
    `;
  } else {
    statusDiv.style.background = 'var(--ok-bg)';
    statusDiv.style.border = '3px solid var(--ok)';
    statusDiv.innerHTML = `
      <div style="font-size:1.5em;font-weight:600;color:var(--ok)">✓ HEALTHY</div>
      <div style="margin-top:8px">Each process has sufficient frames (${framesPerProc} ≥ ${state.workingSetSize}).<br>
      System running efficiently!</div>
    `;
  }
}

function resetThrashing(containerId) {
  initThrashing(containerId);
}

// Helper functions
function createPlaceholderAnim(containerId, title) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <div class="ahead"><span class="atitle">${title}</span></div>
    <div style="padding:40px;text-align:center">
      <div id="${containerId}_content" style="font-size:1.1em;color:var(--muted)">
        Interactive visualization ready. Use the control buttons to explore.
      </div>
    </div>
  `;
}

function updatePlaceholder(containerId, message) {
  const content = document.getElementById(containerId + '_content');
  if (content) {
    content.innerHTML = `<div style="padding:20px;background:var(--acc-bg);border-radius:8px;border:2px solid var(--acc)">${message}</div>`;
  }
}

const LinuxExploreState = {};

const linuxExploreStyle = document.createElement('style');
linuxExploreStyle.textContent = `
  .lx-demo{color:var(--ink,#1d2430);font:inherit}
  .lx-scene{border:1px solid var(--line,#d9dee7);border-radius:10px;background:var(--panel,#fff);padding:16px;min-height:130px}
  .lx-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}
  .lx-card,.lx-node,.lx-row{border:1px solid var(--line,#d9dee7);border-radius:8px;padding:12px;background:var(--soft,#f7f8fa);transition:background .2s,border-color .2s,transform .2s}
  .lx-card strong,.lx-node strong{display:block;margin-bottom:5px}
  .lx-active{border-color:var(--acc,#b45309)!important;background:var(--acc-bg,#fff7ed)!important;transform:translateY(-2px)}
  .lx-timeline{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;align-items:stretch}
  .lx-year{color:var(--acc,#b45309);font-weight:700;font-size:.9em}
  .lx-layers{display:grid;gap:7px;max-width:560px;margin:0 auto}
  .lx-layer{text-align:center;border:1px solid var(--line,#d9dee7);border-radius:7px;padding:10px;background:var(--soft,#f7f8fa)}
  .lx-flow{display:flex;align-items:stretch;justify-content:center;gap:7px;flex-wrap:wrap}
  .lx-flow-arrow{align-self:center;color:var(--muted,#667085);font-weight:700}
  .lx-node{flex:1 1 105px;text-align:center;min-width:100px}
  .lx-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .lx-compare h4{margin:0 0 8px}
  .lx-tree{font-family:ui-monospace,Consolas,monospace;line-height:1.9;white-space:pre-wrap}
  .lx-terminal{border-radius:8px;background:#17212b;color:#e5edf5;padding:14px;overflow:auto;font: .9em/1.6 ui-monospace,Consolas,monospace;white-space:pre-wrap}
  .lx-concurrent{display:grid;grid-template-columns:minmax(0,1fr) minmax(135px,.7fr);gap:12px;align-items:center}
  .lx-client-row{display:flex;align-items:center;gap:8px;margin:6px 0}
  .lx-client-row .lx-node{flex:1}
  .lx-caption{margin-top:12px;padding:11px 13px;border-left:3px solid var(--acc,#b45309);background:var(--acc-bg,#fff7ed);border-radius:0 7px 7px 0;min-height:24px}
  .lx-scene button.lx-node{font:inherit;color:inherit;text-align:center;cursor:pointer}
  .lx-shell-input{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .lx-shell-input input{flex:1 1 180px;min-width:0;padding:8px;border:1px solid var(--line,#d9dee7);border-radius:6px;background:var(--panel,#fff);color:var(--ink,#222)}
  .lx-table{width:100%;border-collapse:collapse}
  .lx-table th,.lx-table td{padding:9px;border-bottom:1px solid var(--line,#d9dee7);text-align:left;vertical-align:top}
  @media(max-width:560px){.lx-scene{padding:10px}.lx-compare,.lx-concurrent{grid-template-columns:1fr}.lx-flow-arrow{display:none}}
  @media(prefers-reduced-motion:reduce){.lx-card,.lx-node,.lx-row{transition:none}}
`;
document.head.appendChild(linuxExploreStyle);

function renderLinuxExplore(containerId) {
  const state = LinuxExploreState[containerId];
  if (!state) return;
  const scene = document.getElementById(containerId + '_scene');
  const caption = document.getElementById(containerId + '_caption');
  if (!scene || !caption) return;
  const definition = state.definition;
  const action = state.active ? definition.actions[state.active] : null;
  const active = action && action.selected;
  const itemClass = key => (active === key || (action && action.selectedItems && action.selectedItems.indexOf(key) !== -1)) ? ' lx-active' : '';
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  if (definition.kind === 'cards') {
    scene.innerHTML = `<div class="lx-cards">${definition.items.map(item => `
      <div class="lx-card${itemClass(item.id)}"><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></div>
    `).join('')}</div>`;
  } else if (definition.kind === 'timeline') {
    scene.innerHTML = `<div class="lx-timeline">${definition.items.map(item => `
      <div class="lx-card${itemClass(item.id)}"><div class="lx-year">${esc(item.year)}</div><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></div>
    `).join('')}</div>`;
  } else if (definition.kind === 'layers') {
    const path = action && action.path ? action.path : [];
    scene.innerHTML = `<div class="lx-layers">${definition.items.map((item, index) => `
      <div class="lx-layer${path.indexOf(index) !== -1 ? ' lx-active' : ''}"><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></div>
    `).join('')}</div>`;
  } else if (definition.kind === 'flow') {
    const path = definition.clickable && state.selectedLayer !== undefined
      ? [state.selectedLayer]
      : action && action.path ? action.path : [];
    scene.innerHTML = `<div class="lx-flow">${definition.items.map((item, index) => `
      ${index ? '<span class="lx-flow-arrow" aria-hidden="true">→</span>' : ''}
      ${definition.clickable ? `<button type="button" class="lx-node${path.indexOf(index) !== -1 ? ' lx-active' : ''}" data-lx-layer="${index}"><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></button>` : `<div class="lx-node${path.indexOf(index) !== -1 ? ' lx-active' : ''}"><strong>${esc(item.title)}</strong><span>${esc(item.detail)}</span></div>`}
    `).join('')}</div>`;
  } else if (definition.kind === 'compare') {
    const category = active;
    const side = action && action.side;
    scene.innerHTML = `<table class="lx-table"><thead><tr><th>${esc(definition.left)}</th><th>${esc(definition.right)}</th></tr></thead><tbody>${definition.rows.map(row => `
      <tr class="lx-row${row.id === category && !side ? ' lx-active' : ''}"><td class="${row.id === category && side === 'left' ? 'lx-active' : ''}"><strong>${esc(row.left)}</strong><br>${esc(row.leftDetail)}</td><td class="${row.id === category && side === 'right' ? 'lx-active' : ''}"><strong>${esc(row.right)}</strong><br>${esc(row.rightDetail)}</td></tr>
    `).join('')}</tbody></table>`;
  } else if (definition.kind === 'tree') {
    const selected = action && action.path ? action.path : definition.root;
    scene.innerHTML = `<div class="lx-tree">${definition.nodes.map(node => `
      <div class="${node.path === selected ? 'lx-active' : ''}" style="padding-left:${node.depth * 18}px">${node.path === selected ? '▸ ' : '  '}${esc(node.path)}${node.description ? ` — ${esc(node.description)}` : ''}</div>
    `).join('')}</div>`;
  } else if (definition.kind === 'terminal') {
    scene.innerHTML = `<div class="lx-terminal">${esc(action && action.command ? action.command : definition.prompt)}${action && action.output ? `\n${esc(action.output)}` : ''}</div>`;
  } else if (definition.kind === 'shelllab') {
    const command = action && action.command ? action.command : state.shellCommand || '';
    const output = action && action.output ? action.output : state.shellOutput || 'Use a variable assignment, then echo its value.';
    const variables = Object.keys(state.shellVariables || {}).map(name => `${name}=${state.shellVariables[name]}`).join(' · ') || 'No variables assigned';
    scene.innerHTML = `<div class="lx-terminal">$ ${esc(command)}\n${esc(output)}</div>
      <div class="lx-shell-input"><label for="${containerId}_shell-command">Try a simulated command</label>
        <input id="${containerId}_shell-command" type="text" value="${esc(state.shellCommand || 'course=Linux')}" autocomplete="off">
        <button type="button" data-lx-shell-run>Run safely</button>
      </div>
      <div class="lx-caption"><strong>Shell variables:</strong> ${esc(variables)}</div>`;
  } else if (definition.kind === 'network') {
    const stage = action && action.stage ? action.stage : 0;
    scene.innerHTML = `<div class="lx-flow">
      <div class="lx-node${stage >= 1 ? ' lx-active' : ''}"><strong>${esc(definition.client)}</strong><span>${esc(action && action.clientState || (stage >= 1 ? definition.clientState || 'Ready' : 'Waiting'))}</span></div>
      <span class="lx-flow-arrow" aria-hidden="true">${stage >= 2 ? '⇄' : '···'}</span>
      <div class="lx-node${stage >= 2 ? ' lx-active' : ''}"><strong>${esc(definition.server)}</strong><span>${esc(action && action.serverState || (stage >= 2 ? definition.serverState || 'Ready' : 'Waiting'))}</span></div>
    </div>${action && action.packet ? `<div class="lx-card" style="margin-top:10px;text-align:center">${esc(action.packet)}</div>` : ''}`;
  } else if (definition.kind === 'buffer') {
    const values = state.values || (action && action.values) || definition.initial;
    const capacity = definition.capacity;
    scene.innerHTML = `<div class="lx-cards">${Array.from({ length: capacity }, (_, index) => `
      <div class="lx-card${index < values.length ? ' lx-active' : ''}"><strong>Slot ${index + 1}</strong><span>${esc(values[index] == null ? 'empty' : values[index])}</span></div>
    `).join('')}</div><div class="lx-caption">Buffer occupancy: ${values.length} / ${capacity}</div>`;
  } else if (definition.kind === 'scope') {
    const parent = action && action.parent ? action.parent : definition.parent;
    const child = action && action.child ? action.child : definition.child;
    scene.innerHTML = `<div class="lx-compare">
      <div class="lx-card${action && action.selected === 'parent' ? ' lx-active' : ''}"><strong>Parent shell</strong><span>${esc(parent)}</span></div>
      <div class="lx-card${action && action.selected === 'child' ? ' lx-active' : ''}"><strong>Subshell</strong><span>${esc(child)}</span></div>
    </div><div class="lx-card" style="margin-top:10px"><strong>Environment boundary</strong><span>${esc(action && action.boundary || definition.boundary)}</span></div>`;
  } else if (definition.kind === 'sync') {
    const sync = state.syncView || {};
    scene.innerHTML = `<div class="lx-compare">
      <div class="lx-card${(sync.owner || action && action.owner) === 'P1' ? ' lx-active' : ''}"><strong>Process P1</strong><span>${esc(sync.p1 || action && action.p1 || definition.p1)}</span></div>
      <div class="lx-card${(sync.owner || action && action.owner) === 'P2' ? ' lx-active' : ''}"><strong>Process P2</strong><span>${esc(sync.p2 || action && action.p2 || definition.p2)}</span></div>
    </div><div class="lx-card" style="margin-top:10px"><strong>${esc(definition.resourceTitle || 'Shared resource')}</strong><span>${esc(sync.resource || action && action.resource || definition.resource)}</span></div>`;
  } else if (definition.kind === 'concurrent') {
    const clients = action && action.clients ? action.clients : [];
    scene.innerHTML = `<div class="lx-concurrent"><div>${definition.clients.map(client => `
      <div class="lx-client-row"><div class="lx-node${clients.indexOf(client.id) !== -1 ? ' lx-active' : ''}"><strong>${esc(client.title)}</strong><span>${esc(clients.indexOf(client.id) !== -1 ? client.connected : client.waiting)}</span></div><span class="lx-flow-arrow" aria-hidden="true">→</span></div>
    `).join('')}</div><div class="lx-node${action && action.worker ? ' lx-active' : ''}"><strong>${esc(definition.server)}</strong><span>${esc(action && action.worker ? action.worker : 'accepting connections')}</span></div></div>
    ${action && action.packet ? `<div class="lx-card" style="margin-top:10px;text-align:center">${esc(action.packet)}</div>` : ''}`;
  } else if (definition.kind === 'byteorder') {
    const bytes = action && action.bytes ? action.bytes : definition.initialBytes;
    scene.innerHTML = `<div class="lx-cards">${bytes.map((byte, index) => `
      <div class="lx-card${action ? ' lx-active' : ''}"><strong>Address +${index}</strong><span>${esc(byte)}</span></div>
    `).join('')}</div><div class="lx-card" style="margin-top:10px"><strong>32-bit value: ${esc(definition.value)}</strong><span>${esc(action && action.result || 'Select a byte order to view memory layout.')}</span></div>`;
  } else {
    scene.textContent = definition.initialText || '';
  }
  scene.querySelectorAll('[data-lx-layer]').forEach(button => {
    button.onclick = () => {
      const index = Number(button.dataset.lxLayer);
      state.selectedLayer = index;
      state.active = null;
      state.message = definition.items[index].detail;
      renderLinuxExplore(containerId);
    };
  });
  const shellRun = scene.querySelector('[data-lx-shell-run]');
  if (shellRun) shellRun.onclick = () => runShellExperiment(containerId);
  const shellInput = scene.querySelector('#' + containerId + '_shell-command');
  if (shellInput) shellInput.onkeydown = event => {
    if (event.key === 'Enter') runShellExperiment(containerId);
  };
  caption.textContent = state.message || (action ? action.message : definition.initialMessage);
}

function runShellExperiment(containerId) {
  const state = LinuxExploreState[containerId];
  const input = document.getElementById(containerId + '_shell-command');
  if (!state || !input) return;
  const command = input.value.trim();
  state.shellCommand = command;
  state.active = null;
  const assignment = command.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
  if (assignment) {
    let value = assignment[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    state.shellVariables[assignment[1]] = value;
    state.shellOutput = `${assignment[1]} assigned (no output)`;
    state.message = `The shell stores ${assignment[1]} in the current environment. Try echo $${assignment[1]} to expand it.`;
  } else {
    const echo = command.match(/^echo\s+(.+)$/);
    if (!echo) {
      state.shellOutput = 'This teaching simulator accepts simple NAME=value assignments and echo only; it does not execute system commands.';
      state.message = 'Unsupported command: use a variable assignment or echo to experiment safely.';
    } else {
      let value = echo[1].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      value = value.replace(/\$\{([A-Za-z_][A-Za-z0-9_]*)\}|\$([A-Za-z_][A-Za-z0-9_]*)/g, (match, braced, plain) =>
        state.shellVariables[braced || plain] || '');
      state.shellOutput = value;
      state.message = 'echo writes the expanded text to standard output; an unset variable expands to an empty string.';
    }
  }
  renderLinuxExplore(containerId);
}

function initLinuxExplore(containerId, definition) {
  const container = document.getElementById(containerId);
  if (!container) return;
  LinuxExploreState[containerId] = {
    definition,
    active: null,
    values: Array.isArray(definition.initial) ? definition.initial.slice() : null,
    nextItem: 1,
    shellCommand: 'course=Linux',
    shellOutput: '',
    shellVariables: {},
    selectedLayer: undefined,
    semaphoreCount: definition.title === 'Counting Semaphore' ? 1 : undefined,
    mutexOwner: definition.title === 'Mutex Lock Demonstration' ? null : undefined,
    tcpConnected: false,
    message: ''
  };
  container.innerHTML = `
    <div class="lx-demo">
      <div class="ahead"><span class="atitle">${definition.title}</span></div>
      <div class="lx-scene" id="${containerId}_scene" aria-live="polite"></div>
      <div class="lx-caption" id="${containerId}_caption" aria-live="polite"></div>
    </div>`;
  renderLinuxExplore(containerId);
}

function runLinuxExploreAction(containerId, actionName) {
  const state = LinuxExploreState[containerId];
  if (!state || !state.definition.actions[actionName]) return;
  const action = state.definition.actions[actionName];
  if (action.reset) {
    state.active = null;
    state.values = Array.isArray(state.definition.initial) ? state.definition.initial.slice() : null;
    state.nextItem = 1;
    state.shellCommand = 'course=Linux';
    state.shellOutput = '';
    state.shellVariables = {};
    state.selectedLayer = undefined;
    state.syncView = null;
    state.tcpConnected = false;
    if (state.definition.title === 'Counting Semaphore') state.semaphoreCount = 1;
    if (state.definition.title === 'Mutex Lock Demonstration') state.mutexOwner = null;
    state.message = state.definition.initialMessage;
  } else if (state.definition.title === 'Counting Semaphore') {
    if (actionName === 'semaphoreWait') {
      if (state.semaphoreCount > 0) {
        state.semaphoreCount--;
        state.syncView = { owner: 'P1', p1: 'Acquired permit; in protected region', p2: 'Waiting for a permit', resource: `wait(S): S = ${state.semaphoreCount}` };
        state.message = 'wait(S) atomically takes one available permit. Another process blocks while S is zero.';
      } else {
        state.syncView = { p1: 'Waiting for a permit', p2: 'Blocked in wait(S)', resource: 'S = 0 (no permit available)' };
        state.message = 'No permit is available, so this wait operation blocks; it does not decrement S below zero.';
      }
      state.active = actionName;
    } else if (actionName === 'semaphoreSignal') {
      state.semaphoreCount++;
      state.syncView = { p1: 'Released permit; leaves protected region', p2: 'A waiting process may now proceed', resource: `signal(S): S = ${state.semaphoreCount}` };
      state.message = 'signal(S) returns a permit and may wake a process blocked in wait(S).';
      state.active = actionName;
    }
  } else if (state.definition.title === 'Mutex Lock Demonstration') {
    if (actionName === 'mutexAcquire') {
      if (state.mutexOwner) {
        state.syncView = { owner: state.mutexOwner, p1: state.mutexOwner === 'P1' ? 'Owns lock; in critical section' : 'Waiting outside', p2: state.mutexOwner === 'P2' ? 'Owns lock; in critical section' : 'Blocked until release()', resource: `Locked by ${state.mutexOwner}` };
        state.message = `${state.mutexOwner} already owns the mutex; a second acquire cannot enter the critical section.`;
      } else {
        state.mutexOwner = 'P1';
        state.syncView = { owner: 'P1', p1: 'Owns lock; in critical section', p2: 'Blocked until release()', resource: 'Locked by P1' };
        state.message = 'P1 acquires the unlocked mutex. A competing process waits instead of entering the critical section.';
      }
      state.active = actionName;
    } else if (actionName === 'mutexRelease') {
      if (state.mutexOwner === 'P1') {
        state.mutexOwner = null;
        state.syncView = { p1: 'Leaves critical section', p2: 'Can acquire the released lock', resource: 'Unlocked' };
        state.message = 'P1 releases its lock; the mutex becomes available to a waiting process.';
      } else {
        state.syncView = { p1: 'Does not own the mutex', p2: 'Waiting outside', resource: 'Unlocked' };
        state.message = 'A process must own the mutex before releasing it; the unlocked state remains unchanged.';
      }
      state.active = actionName;
    }
  } else if (state.definition.title === 'TCP Connection Lifecycle') {
    if (actionName === 'tcpSend' && !state.tcpConnected) {
      state.active = null;
      state.message = 'Establish the TCP connection with the three-way handshake before sending application data.';
    } else if (actionName === 'tcpClose' && !state.tcpConnected) {
      state.active = null;
      state.message = 'There is no established connection to close; perform the TCP handshake first.';
    } else {
      state.active = actionName;
      state.message = action.message;
      if (actionName === 'tcpHandshake') state.tcpConnected = true;
      if (actionName === 'tcpClose') state.tcpConnected = false;
    }
  } else {
    state.active = actionName;
    state.message = action.message;
    if (action.enqueue || action.dequeue || action.values) {
      state.values = (state.values || state.definition.initial || []).slice();
      if (action.enqueue) {
        if (state.values.length >= state.definition.capacity) {
          state.message = 'The buffer is full. The producer must wait until a consumer frees a slot.';
        } else {
          const value = action.enqueue === true ? `item ${state.nextItem++}` : action.enqueue;
          state.values.push(value);
          state.message = action.message.replace('{item}', value);
        }
      } else if (action.dequeue) {
        const index = action.dequeueType
          ? state.values.findIndex(value => String(value).indexOf(action.dequeueType) === 0)
          : 0;
        if (index < 0 || !state.values.length) {
          state.message = action.emptyMessage || 'The buffer is empty; the consumer must wait for an item.';
        } else {
          const [value] = state.values.splice(index, 1);
          state.message = action.message.replace('{item}', value);
        }
      } else if (action.values) {
        state.values = action.values.slice();
      }
    }
  }
  renderLinuxExplore(containerId);
}

const linuxExploreScenarios = {
  initLinuxFeatures: {
    title: 'Linux Features Explorer', kind: 'cards',
    initialMessage: 'Select a feature to see how Linux supports several users and tasks at once.',
    items: [
      { id: 'multiuser', title: 'Multi-user', detail: 'Separate accounts and permissions let users share one system safely.' },
      { id: 'multitask', title: 'Multitasking', detail: 'The scheduler shares CPU time among runnable processes.' },
      { id: 'portable', title: 'Portable', detail: 'Linux runs across servers, desktops, and embedded hardware.' }
    ],
    actions: {
      showMultiUser: { selected: 'multiuser', message: 'Multiple logged-in users can run processes concurrently while permissions isolate their files.' },
      showMultitask: { selected: 'multitask', message: 'The scheduler rapidly switches the CPU among processes, so several programs make progress.' },
      resetLinuxFeatures: { reset: true }
    }
  },
  initLinuxTimeline: {
    title: 'Linux Timeline', kind: 'timeline',
    initialMessage: 'Choose a milestone to trace how Linux grew from UNIX ideas into a broad ecosystem.',
    items: [
      { id: 'unix', year: '1969–1983', title: 'UNIX era', detail: 'UNIX began at Bell Labs and influenced later operating systems.' },
      { id: 'birth', year: '1991', title: 'Linux kernel', detail: 'Linus Torvalds announced a free Unix-like kernel project.' },
      { id: 'modern', year: 'Today', title: 'Modern Linux', detail: 'Distributions power servers, cloud platforms, desktops, and devices.' }
    ],
    actions: {
      showUnixEra: { selected: 'unix', message: 'UNIX introduced influential process, file, and command-line concepts that shaped Linux.' },
      showLinuxBirth: { selected: 'birth', message: 'The 1991 Linux kernel supplied the kernel component; GNU tools helped make complete systems.' },
      showModernEra: { selected: 'modern', message: 'Linux now appears in many distributions and environments, from cloud servers to embedded systems.' },
      resetTimeline: { reset: true }
    }
  },
  initGNUComponents: {
    title: 'GNU and Linux Components', kind: 'layers',
    initialMessage: 'Select a component to see how GNU tools and the Linux kernel form a usable system.',
    items: [
      { title: 'GNU tools and libraries', detail: 'Shell, compiler, utilities, and libraries' },
      { title: 'Linux kernel', detail: 'Processes, memory, devices, and filesystems' },
      { title: 'GNU/Linux system', detail: 'A complete environment for users and applications' }
    ],
    actions: {
      showGNUTools: { path: [0], message: 'GNU supplies user-space tools such as bash, GCC, and core utilities.' },
      showKernel: { path: [1], message: 'The Linux kernel manages hardware and provides system services to user-space software.' },
      showComplete: { path: [0, 1, 2], message: 'A complete GNU/Linux system combines user-space tools and libraries with the Linux kernel.' },
      resetGNU: { reset: true }
    }
  },
  initLinuxSystemLayers: {
    title: 'Linux System Organization', kind: 'layers',
    initialMessage: 'Follow a command from a user application through the shell and kernel to hardware.',
    items: [
      { title: 'Applications', detail: 'User programs that rely on system services' },
      { title: 'Utilities', detail: 'Programs such as ls, ps, and grep' },
      { title: 'Shell', detail: 'Interprets commands and requests kernel services' },
      { title: 'Kernel', detail: 'Drivers and process, memory, and file management' },
      { title: 'Hardware', detail: 'CPU, RAM, storage, and devices' }
    ],
    actions: {
      showCommandFlow: { path: [0, 1, 2, 3], message: 'A user application or utility requests a service through the shell and system-call interface; the kernel then coordinates hardware.' },
      showSystemCall: { path: [2, 3, 4], message: 'The shell requests a kernel service; the kernel accesses hardware and returns a result through the system-call boundary.' },
      resetLinuxSystemLayers: { reset: true }
    }
  },
  initKernelShell: {
    title: 'Kernel–Shell Command Flow', kind: 'flow',
    initialMessage: 'Choose an action to trace how a shell command reaches the kernel.',
    items: [
      { title: 'User', detail: 'Types ls /home' },
      { title: 'Shell', detail: 'Parses command and arguments' },
      { title: 'System call', detail: 'Requests process or file service' },
      { title: 'Kernel', detail: 'Performs the protected operation' },
      { title: 'Output', detail: 'Shell displays the result' }
    ],
    actions: {
      executeCommand: { path: [0, 1, 2, 3, 4], message: 'The shell interprets the command, starts the utility, and the kernel services its filesystem requests before output is shown.' },
      showSystemCall: { path: [1, 2, 3], message: 'System calls form the controlled interface between user-space programs and kernel services; the shell does not directly manipulate hardware.' },
      resetKernelShell: { reset: true }
    }
  },
  initCLIvsGUI: {
    title: 'CLI and GUI Task Comparison', kind: 'compare', left: 'CLI', right: 'GUI',
    initialMessage: 'Select a comparison to see two ways of performing the same desktop task.',
    rows: [
      { id: 'task', left: 'List files', leftDetail: 'Run ls -la in a terminal.', right: 'Open a folder', rightDetail: 'Use a file manager and select the folder.' },
      { id: 'automation', left: 'Repeatable', leftDetail: 'Commands can be saved in scripts and piped.', right: 'Manual', rightDetail: 'Usually requires repeated pointing and clicking.' },
      { id: 'resources', left: 'Low overhead', leftDetail: 'Text interaction needs few graphical resources.', right: 'Visual interaction', rightDetail: 'Windows, icons, and rendering use additional resources.' }
    ],
    actions: {
      showCLITask: { selected: 'task', side: 'left', message: 'CLI example: ls -la /home/student lists names, permissions, owners, and sizes in one command.' },
      showGUITask: { selected: 'task', side: 'right', message: 'GUI example: open the file manager, navigate to /home/student, and inspect the folder visually.' },
      compareSpeed: { selected: 'automation', message: 'For a repeated task, a CLI command or script can be rerun consistently; a GUI can be easier to discover for one-off tasks.' },
      resetCLIGUI: { reset: true }
    }
  },
  initWinLinux: {
    title: 'Windows and Linux Comparison', kind: 'compare', left: 'Windows', right: 'Linux',
    initialMessage: 'Select a category to compare the existing examples side by side.',
    rows: [
      { id: 'filesystem', left: 'Drive-based paths', leftDetail: 'Example: C:\\Users\\student', right: 'One root tree', rightDetail: 'Example: /home/student; directories branch from /.' },
      { id: 'commands', left: 'dir, copy, del', leftDetail: 'Common Command Prompt examples.', right: 'ls, cp, rm', rightDetail: 'Common shell utility examples.' },
      { id: 'security', left: 'Accounts and permissions', leftDetail: 'Access is controlled by users, groups, and policy.', right: 'Users, groups, and mode bits', rightDetail: 'Ownership and permissions are visible with tools such as ls -l.' }
    ],
    actions: {
      compareFS: { selected: 'filesystem', message: 'Windows commonly exposes drive letters; Linux presents mounted filesystems within a single directory tree.' },
      compareCommands: { selected: 'commands', message: 'The commands differ by environment: for example, dir and ls list directory contents.' },
      compareSecurity: { selected: 'security', message: 'Both systems enforce access controls; their tools and permission models are presented differently.' },
      resetWinLinux: { reset: true }
    }
  },
  initLinuxApps: {
    title: 'Where Linux Is Used', kind: 'cards',
    initialMessage: 'Choose a domain to see an example Linux role.',
    items: [
      { id: 'servers', title: 'Servers', detail: 'Web services, databases, and mail systems' },
      { id: 'cloud', title: 'Cloud', detail: 'Virtual machines, containers, and orchestration' },
      { id: 'security', title: 'Security', detail: 'System hardening, monitoring, and forensics' },
      { id: 'embedded', title: 'Embedded', detail: 'Routers, IoT devices, and single-board computers' }
    ],
    actions: {
      showServers: { selected: 'servers', message: 'A Linux server can host services such as Nginx, Apache, or a database process.' },
      showCloud: { selected: 'cloud', message: 'Linux images are widely used for cloud virtual machines and as the host for many containers.' },
      showSecurity: { selected: 'security', message: 'Linux security work includes permissions, firewall configuration, logging, and system hardening.' },
      showEmbedded: { selected: 'embedded', message: 'A small Linux system can run on devices such as routers and development boards.' },
      resetLinuxApps: { reset: true }
    }
  },
  initKernelArch: {
    title: 'Linux Kernel Architecture', kind: 'cards',
    initialMessage: 'Select a kernel component or trace a system call to see where each responsibility fits.',
    items: [
      { id: 'syscall', title: 'System-call interface', detail: 'Entry point for requested kernel services' },
      { id: 'scheduler', title: 'Process scheduler', detail: 'Chooses which runnable process uses the CPU' },
      { id: 'memory', title: 'Memory manager', detail: 'Maps and protects process memory' },
      { id: 'filesystem', title: 'Filesystem layer', detail: 'Resolves files and manages storage access' },
      { id: 'drivers', title: 'Device drivers', detail: 'Coordinate access to hardware devices' },
      { id: 'network', title: 'Network stack', detail: 'Implements networking protocols and sockets' }
    ],
    actions: {
      showComponents: { selectedItems: ['scheduler', 'memory', 'filesystem', 'drivers', 'network'], message: 'The Linux kernel is modular: core subsystems manage processes, memory, files, devices, and networking.' },
      showSyscall: { selectedItems: ['syscall', 'filesystem'], message: 'A user program enters through the system-call interface; the kernel dispatches the request to the relevant subsystem.' },
      resetKernelArch: { reset: true }
    }
  },
  initPathNav: {
    title: 'Linux Path Navigator', kind: 'tree', root: '/',
    initialMessage: 'Choose an absolute path, a path relative to the current directory, or move to the parent directory.',
    nodes: [
      { path: '/', depth: 0, description: 'filesystem root' },
      { path: '/home', depth: 1, description: 'user home directories' },
      { path: '/home/student', depth: 2, description: 'current working directory' },
      { path: '/home/student/projects', depth: 3, description: 'project folder' },
      { path: '/etc', depth: 1, description: 'system configuration' },
      { path: '/var', depth: 1, description: 'changing application data and logs' }
    ],
    actions: {
      useAbsolute: { path: '/etc', message: 'Absolute path: /etc is resolved from the root directory, regardless of the current working directory.' },
      useRelative: { path: '/home/student/projects', message: 'Relative path: from /home/student, the name projects resolves to /home/student/projects.' },
      useParent: { path: '/home', message: 'Parent navigation: from /home/student, .. resolves to /home.' },
      resetPathNav: { reset: true }
    }
  },
  initOSS: {
    title: 'Open-Source Contribution Flow', kind: 'flow',
    initialMessage: 'Follow how a contribution can become part of a shared open-source project.',
    items: [
      { title: 'Contributor', detail: 'Find an issue or propose a change' },
      { title: 'Source change', detail: 'Create a patch or branch' },
      { title: 'Review and tests', detail: 'Discuss, inspect, and validate' },
      { title: 'Maintainer', detail: 'Accept, revise, or decline' },
      { title: 'Release', detail: 'Publish an approved version' }
    ],
    actions: {
      showContribution: { path: [0, 1, 2, 3, 4], message: 'Open collaboration uses proposed changes, peer review, testing, and maintainers before changes reach a release.' },
      showExamples: { path: [1, 2, 4], message: 'Linux distributions combine many open-source projects; contributors can improve code, tests, translations, or documentation.' },
      resetOSS: { reset: true }
    }
  },
  initLayerComm: {
    title: 'Linux Layer Communication', kind: 'flow', clickable: true,
    initialMessage: 'Choose a command or data-flow view to trace requests across Linux layers.',
    items: [
      { title: 'Application', detail: 'Requests a service' },
      { title: 'Utility / shell', detail: 'Interprets and starts a command' },
      { title: 'System-call interface', detail: 'Carries a protected request' },
      { title: 'Kernel subsystem', detail: 'Performs the requested operation' },
      { title: 'Device / filesystem', detail: 'Supplies data or performs I/O' }
    ],
    actions: {
      executeCmd: { path: [0, 1, 2, 3, 4], message: 'Example: ls calls filesystem-related services through the kernel; results return to the utility for display.' },
      showDataFlow: { path: [4, 3, 2, 1, 0], message: 'Data flows back from the device or filesystem through kernel services to the utility and then the application or user.' },
      resetLayerComm: { reset: true }
    }
  },
  initFSHierarchy: {
    title: 'Linux Filesystem Hierarchy', kind: 'tree', root: '/',
    initialMessage: 'Select a directory to inspect its conventional role in the Linux filesystem.',
    nodes: [
      { path: '/', depth: 0, description: 'top of the single directory tree' },
      { path: '/etc', depth: 1, description: 'system-wide configuration' },
      { path: '/home', depth: 1, description: 'users’ personal files' },
      { path: '/var', depth: 1, description: 'variable data, including many logs' },
      { path: '/tmp', depth: 1, description: 'temporary files' },
      { path: '/usr', depth: 1, description: 'many user-space programs and data' }
    ],
    actions: {
      showEtc: { path: '/etc', message: '/etc contains system-wide configuration files, such as service and application settings.' },
      showHome: { path: '/home', message: '/home commonly contains the personal directories of regular users.' },
      showVar: { path: '/var', message: '/var stores data that changes during operation, such as logs, caches, and queues.' },
      showTmp: { path: '/tmp', message: '/tmp is intended for temporary files; retention policies vary by system.' },
      resetFSHierarchy: { reset: true }
    }
  },
  initScriptFlow: {
    title: 'Shell Script Execution Flow', kind: 'flow',
    initialMessage: 'Advance through the steps needed to create and run a shell script.',
    items: [
      { title: 'Write', detail: 'Save commands in a .sh file' },
      { title: 'Permission', detail: 'Grant execute permission when needed' },
      { title: 'Interpreter', detail: 'The shell reads and interprets commands' },
      { title: 'Result', detail: 'Commands produce output or changes' }
    ],
    actions: {
      createScript: { path: [0], message: 'A script is a text file containing shell commands; creating it does not yet execute those commands.' },
      makeExec: { path: [0, 1], message: 'The execute bit can be added with chmod +x. Alternatively, a script can be passed explicitly to a shell.' },
      execScript: { path: [0, 1, 2, 3], message: 'When launched, the interpreter processes the script commands in order and reports their results.' },
      resetScriptFlow: { reset: true }
    }
  },
  initShellWorkflow: {
    title: 'Shell Command Workflow', kind: 'flow',
    initialMessage: 'Select each stage to see how a typed command becomes visible output.',
    items: [
      { title: 'Input', detail: 'User enters a command line' },
      { title: 'Parse', detail: 'Shell recognizes words and operators' },
      { title: 'Expand', detail: 'Variables, patterns, and redirections are handled' },
      { title: 'Execute', detail: 'Shell starts a builtin or program' },
      { title: 'Output', detail: 'Standard output and errors are displayed or redirected' }
    ],
    actions: {
      enterCommand: { path: [0], message: 'Example input: echo \"$HOME\". The shell reads the complete command line first.' },
      parseCommand: { path: [0, 1, 2], message: 'The shell parses words and operators, then performs expansions such as $HOME before execution.' },
      executeProgram: { path: [0, 1, 2, 3], message: 'The shell invokes the command: echo is commonly a shell builtin, while other commands may run as separate programs.' },
      showOutput: { path: [0, 1, 2, 3, 4], message: 'The command writes output to a stream; the shell displays it unless redirection sends it elsewhere.' },
      resetShellWorkflow: { reset: true }
    }
  },
  initRedirectionDemo: {
    title: 'Shell Redirection Sandbox', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Choose a redirection operator to inspect its data flow.',
    actions: {
      showOverwrite: { command: "$ printf 'new\\n' > output.txt", output: 'stdout → output.txt\nThe file is created or its previous contents are replaced.', message: '> redirects standard output and truncates an existing regular file before writing.' },
      showAppend: { command: "$ printf 'more\\n' >> output.txt", output: 'stdout → end of output.txt\nExisting lines remain; new output is appended.', message: '>> redirects standard output in append mode, preserving the file’s existing contents.' },
      showInput: { command: '$ sort < names.txt', output: 'stdin ← names.txt\nThe command reads the file as standard input.', message: '< connects a file to a command’s standard input; it does not send command output into that file.' },
      showPipe: { command: "$ printf 'pear\\napple\\n' | sort", output: 'apple\npear', message: 'A pipe connects the left command’s standard output to the right command’s standard input.' },
      resetRedirection: { reset: true }
    }
  },
  initHereDoc: {
    title: 'Here-Document Playground', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Compare a normal here-document, variable expansion, and a quoted delimiter.',
    actions: {
      createWithHereDoc: { command: '$ cat > note.txt <<EOF\nHello from the shell\nEOF', output: 'note.txt:\nHello from the shell', message: 'The shell passes the lines up to the delimiter to the command as standard input.' },
      hereDocVariables: { command: '$ name=Sam; cat <<EOF\nHello, $name\nEOF', output: 'Hello, Sam', message: 'With an unquoted delimiter, the shell expands variables and other supported substitutions in the body.' },
      hereDocLiteral: { command: "$ cat <<'EOF'\nHello, $USER\nEOF", output: 'Hello, $USER', message: 'Quoting the delimiter suppresses parameter and command expansion in the here-document body.' },
      resetHereDoc: { reset: true }
    }
  },
  initScriptExecution: {
    title: 'Executable Script Builder', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Build a small script and observe how its interpreter line and permissions affect launching.',
    actions: {
      createScriptFile: { command: '$ touch greet.sh', output: 'greet.sh exists (empty file)', message: 'Creating a file alone does not make it an executable script.' },
      addShebang: { command: '$ printf \'#!/bin/sh\\necho "Hello"\\n\' > greet.sh', output: '#!/bin/sh\necho "Hello"', message: 'The shebang identifies an interpreter for direct execution; the path must be valid on the system.' },
      makeExecutable: { command: '$ chmod +x greet.sh', output: '-rwxr-xr-x greet.sh', message: 'chmod +x grants execute permission, subject to the filesystem and security policy.' },
      runScript: { command: '$ ./greet.sh', output: 'Hello', message: 'The kernel uses the shebang interpreter to run the executable script, which prints Hello.' },
      resetScriptExec: { reset: true }
    }
  },
  initShellProgramming: {
    title: 'Shell Programming Examples', kind: 'shelllab', prompt: '$ ',
    initialMessage: 'Try a simple variable assignment such as course=Linux, then display it with echo $course. This simulator never runs system commands.',
    actions: {
      showVariables: { command: '$ course=Linux; echo "$course"', output: 'Linux', message: 'Shell variables are assigned without spaces around =; quote expansions to preserve spaces and avoid unwanted splitting.' },
      showConditional: { command: '$ if [ -d /home ]; then echo "directory exists"; fi', output: 'directory exists', message: 'The test checks whether /home is a directory; the then branch runs only when the condition succeeds.' },
      showForLoop: { command: '$ for item in one two three; do echo "$item"; done', output: 'one\ntwo\nthree', message: 'A for loop takes each word in its list and runs the body once with that value.' },
      showWhileLoop: { command: '$ n=1; while [ "$n" -le 3 ]; do echo "$n"; n=$((n+1)); done', output: '1\n2\n3', message: 'A while loop repeats while its test succeeds; updating n ensures the condition eventually becomes false.' },
      resetShellProg: { reset: true }
    }
  },
  initMetachar: {
    title: 'Shell Metacharacter Explorer', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Select a metacharacter and inspect how the shell interprets it.',
    actions: {
      showAsterisk: { command: '$ printf "%s\\n" *.sh', output: 'build.sh\nhello.sh\nbackup.sh', message: '* is a pathname pattern matching zero or more characters within one path component; matching names are passed to the command.' },
      showQuestion: { command: '$ printf "%s\\n" file?.txt', output: 'file1.txt\nfileA.txt', message: '? in a pathname pattern matches exactly one character in that position.' },
      showBrackets: { command: '$ printf "%s\\n" report[12].txt', output: 'report1.txt\nreport2.txt', message: '[12] matches one character from the bracket expression, here either 1 or 2.' },
      showBackground: { command: '$ sleep 5 &', output: 'The shell prompt returns while the job continues in the background.', message: '& starts the preceding command asynchronously as a background job in the current shell.' },
      resetMetachar: { reset: true }
    }
  },
  initGlobbing: {
    title: 'Filename Expansion Workbench', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Choose a pattern to compare it with a small illustrative directory listing.',
    actions: {
      expandAsterisk: { command: '$ printf "%s\\n" *.log', output: 'app.log\nsystem.log\nworker.log', message: '* expands to zero or more characters; the shell expands the pattern before launching most commands.' },
      expandQuestion: { command: '$ printf "%s\\n" part?.txt', output: 'part1.txt\npartA.txt', message: '? matches one character, so part10.txt would not match this pattern.' },
      expandBrackets: { command: '$ printf "%s\\n" chapter[1-3].md', output: 'chapter1.md\nchapter2.md\nchapter3.md', message: '[1-3] matches one character in the range from 1 through 3.' },
      expandBraces: { command: '$ printf "%s\\n" {draft,final}.txt', output: 'draft.txt\nfinal.txt', message: 'Brace expansion generates each comma-separated alternative before pathname matching; it is not the same as a wildcard.' },
      resetGlobbing: { reset: true }
    }
  },
  initVarScope: {
    title: 'Shell Variable Scope', kind: 'scope',
    initialMessage: 'Compare a shell-local variable, an exported variable, and a change made in a subshell.',
    parent: 'No demo variables set',
    child: 'No child process started',
    boundary: 'Only exported variables are inherited in a child process.',
    actions: {
      createLocal: { selected: 'parent', parent: 'project=Linux (shell-local)', child: 'project is not in the child environment', boundary: 'An unexported shell variable is available to shell code but is not inherited as an environment variable.' },
      exportVar: { selected: 'child', parent: 'export project=Linux', child: 'project=Linux (inherited)', boundary: 'export places the variable in the environment passed to child processes.' },
      testSubshell: { selected: 'child', parent: 'count=2 (unchanged)', child: 'count=9 (subshell copy)', boundary: 'A subshell inherits the environment, but its later variable assignments do not change the parent shell.' },
      resetVarScope: { reset: true }
    }
  },
  initCmdSub: {
    title: 'Command Substitution Lab', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Run a substitution example to see command output become part of another command.',
    actions: {
      showDollarParen: { command: '$ value=$(printf linux); echo "$value"', output: 'linux', message: '$(command) runs the command and substitutes its standard output; it is the modern, nestable form.' },
      showBackticks: { command: '$ value=`printf linux`; echo "$value"', output: 'linux', message: 'Backticks provide older command-substitution syntax, but are harder to nest and quote than $(...).' },
      showNested: { command: '$ echo "Nested: $(printf $(printf linux))"', output: 'Nested: linux', message: 'Nested $() substitutions remain readable: the inner command runs first, then its output becomes an argument to the outer command.' },
      resetCmdSub: { reset: true }
    }
  },
  initCmdSyntax: {
    title: 'Command-Line Syntax Builder', kind: 'terminal', prompt: '$ ',
    initialMessage: 'Inspect the command, options, and arguments as separate parts of a shell command line.',
    actions: {
      showOptions: { command: '$ ls -l', output: '-rw-r--r-- 1 student student 120 notes.txt', message: 'The command is ls and -l is an option that requests the long listing format.' },
      showArguments: { command: '$ cat notes.txt', output: 'Meeting notes', message: 'The command is cat and notes.txt is its argument, identifying the file to read.' },
      combineOptions: { command: '$ grep -in "error" app.log', output: '12:ERROR connection timed out', message: 'Here grep is the command, -i and -n are options, and the pattern and filename are arguments.' },
      resetCmdSyntax: { reset: true }
    }
  },
  initIPCFlow: {
    title: 'Shared Memory and Message Passing', kind: 'compare', left: 'Shared Memory', right: 'Message Passing',
    initialMessage: 'Choose an IPC method to compare how data moves between two processes.',
    rows: [
      { id: 'data', left: 'Common region', leftDetail: 'Both processes map a shared memory area and read or write it directly.', right: 'Kernel-mediated messages', rightDetail: 'Processes send and receive discrete messages through a communication endpoint.' },
      { id: 'sync', left: 'Explicit coordination', leftDetail: 'Processes need synchronization to avoid conflicting access.', right: 'Send/receive coordination', rightDetail: 'The communication operations provide the exchange boundary.' },
      { id: 'use', left: 'Large local transfers', leftDetail: 'Useful when processes exchange substantial data on one system.', right: 'Structured exchanges', rightDetail: 'Useful for discrete messages and separated components.' }
    ],
    actions: {
      showSharedMemory: { selected: 'data', side: 'left', message: 'Both processes map the same region; after setup, data can be accessed without copying each item through the kernel.' },
      showMessagePassing: { selected: 'data', side: 'right', message: 'Process A sends a message through a kernel-managed endpoint; Process B receives it as a separate communication operation.' },
      resetIPCFlow: { reset: true }
    }
  },
  initRaceCondition: {
    title: 'Shared Counter Race Condition', kind: 'sync',
    initialMessage: 'Run the same two increments with and without synchronization.',
    p1: 'Ready to increment counter',
    p2: 'Ready to increment counter',
    resourceTitle: 'Shared counter',
    resource: 'Initial value: 0',
    actions: {
      runWithoutSync: { owner: 'P1', p1: 'Read 0; compute 1; write 1', p2: 'Read 0; compute 1; write 1', resource: 'Final value: 1 (one update was lost)', message: 'Both processes read 0 before either write completes. Their writes overwrite one another, so two increments produce only 1.' },
      runWithLock: { owner: 'P2', p1: 'Lock → increment 0 to 1 → unlock', p2: 'Waits, then increments 1 to 2', resource: 'Final value: 2 (both updates preserved)', message: 'The mutex makes the read-modify-write sequence exclusive; the second process sees the first process’s update.' },
      resetRaceCondition: { reset: true }
    }
  },
  initCriticalSection: {
    title: 'Critical Section and Mutual Exclusion', kind: 'sync',
    initialMessage: 'Compare unsynchronized entry with a mutex-protected critical section.',
    p1: 'Outside critical section',
    p2: 'Outside critical section',
    resourceTitle: 'Critical section',
    resource: 'Shared file is available',
    actions: {
      showNoSync: { owner: 'P1', p1: 'Inside: writing shared file', p2: 'Inside: also writing shared file', resource: 'Violation: both processes entered together', message: 'Without an entry protocol, both processes can modify the shared resource concurrently, violating mutual exclusion.' },
      showWithMutex: { owner: 'P1', p1: 'Inside: owns mutex', p2: 'Waiting outside', resource: 'Only P1 may update the shared file', message: 'The mutex grants one process entry at a time; the other waits until the lock is released.' },
      resetCriticalSection: { reset: true }
    }
  },
  initPeterson: {
    title: 'Peterson’s Two-Process Solution', kind: 'sync',
    initialMessage: 'Request entry for either process, then release the critical section.',
    p1: 'flag[0] = false',
    p2: 'flag[1] = false',
    resourceTitle: 'Peterson shared state',
    resource: 'turn = 0; no process is inside',
    actions: {
      p0Request: { owner: 'P1', p1: 'flag[0] = true; enters CS', p2: 'May wait if it also requests entry', resource: 'turn = 1; P0 has exclusive access', message: 'P0 raises its flag and gives P1 priority. If P1 also wants entry, the turn variable decides who waits.' },
      p1Request: { owner: 'P1', p1: 'Inside CS until it exits', p2: 'flag[1] = true; waits while P0 owns turn', resource: 'Both want entry; mutual exclusion is maintained', message: 'When P1 requests entry while P0 is inside, the shared flags and turn condition make P1 wait.' },
      exitCS: { p1: 'flag[0] = false; outside', p2: 'flag[1] = false; outside', resource: 'Critical section is free', message: 'On exit, a process lowers its flag so the other process can proceed.' },
      resetPeterson: { reset: true }
    }
  },
  initSemaphore: {
    title: 'Counting Semaphore', kind: 'sync',
    initialMessage: 'Use wait to acquire the available permit and signal to release it.',
    p1: 'Ready to call wait(S)',
    p2: 'Waiting for a permit',
    resourceTitle: 'Semaphore S',
    resource: 'S = 1 (one permit available)',
    actions: {
      semaphoreWait: { owner: 'P1', p1: 'Acquired permit; in protected region', p2: 'Blocks if it calls wait while S = 0', resource: 'wait(S): S = 0', message: 'wait(S) atomically takes a permit. With S at zero, another waiting process cannot acquire one.' },
      semaphoreSignal: { p1: 'Released permit; leaves protected region', p2: 'A waiting process may now proceed', resource: 'signal(S): S = 1', message: 'signal(S) returns a permit and can wake a process waiting in wait(S).' },
      resetSemaphore: { reset: true }
    }
  },
  initMutex: {
    title: 'Mutex Lock Demonstration', kind: 'sync',
    initialMessage: 'Acquire the mutex to enter, then release it for another process.',
    p1: 'Ready to acquire()',
    p2: 'Waiting outside',
    resourceTitle: 'Mutex',
    resource: 'Unlocked',
    actions: {
      mutexAcquire: { owner: 'P1', p1: 'Owns lock; in critical section', p2: 'Blocked until release()', resource: 'Locked by P1', message: 'acquire() gives the lock to one process. A competing process must wait rather than enter the protected section.' },
      mutexRelease: { p1: 'Leaves critical section', p2: 'Can acquire the released lock', resource: 'Unlocked', message: 'release() makes the lock available; a waiting process may then acquire it.' },
      resetMutex: { reset: true }
    }
  },
  initMonitor: {
    title: 'Monitor Producer–Consumer Buffer', kind: 'buffer', capacity: 3, initial: [],
    initialMessage: 'Use the monitor’s producer and consumer operations to change the bounded buffer.',
    actions: {
      producerInsert: { enqueue: true, message: 'Producer inserts {item}; the monitor protects the buffer and signals that an item is available.' },
      consumerRemove: { dequeue: true, message: 'Consumer removes {item}; the monitor protects the buffer and frees a slot.' },
      resetMonitor: { reset: true }
    }
  },
  initDeadlock: {
    title: 'Resource-Allocation Deadlock', kind: 'sync',
    initialMessage: 'Create a circular wait, then inspect the cycle that prevents progress.',
    p1: 'P1 is waiting',
    p2: 'P2 is waiting',
    resourceTitle: 'Resources R1 and R2',
    resource: 'Both resources are available',
    actions: {
      createDeadlock: { owner: 'P1', p1: 'Holds R1; waits for R2', p2: 'Holds R2; waits for R1', resource: 'R1 → P1 → R2 → P2 → R1', message: 'Each process holds one resource and waits for the other. The circular wait means neither can proceed.' },
      detectDeadlock: { owner: 'P1', p1: 'Blocked on R2', p2: 'Blocked on R1', resource: 'Cycle detected: P1 → R2 → P2 → R1 → P1', message: 'A cycle in the resource-allocation graph exposes the deadlock; detection identifies it but recovery requires a separate policy.' },
      resetDeadlock: { reset: true }
    }
  },
  initPipe: {
    title: 'Parent–Child Pipe Communication', kind: 'flow',
    initialMessage: 'Write bytes to a pipe, then read the stream at the other end.',
    items: [
      { title: 'Parent process', detail: 'Writes a byte stream' },
      { title: 'Pipe buffer', detail: 'Queues bytes in order' },
      { title: 'Child process', detail: 'Reads from the other end' }
    ],
    actions: {
      parentWrite: { path: [0, 1], message: 'The parent writes “hello” to the pipe’s write end; the bytes enter the kernel-managed pipe buffer.' },
      childRead: { path: [0, 1, 2], message: 'The child reads the queued bytes from the read end. A pipe is a byte stream, so applications define any message boundaries.' },
      resetPipe: { reset: true }
    }
  },
  initSharedMemory: {
    title: 'Shared Memory Exchange', kind: 'sync',
    initialMessage: 'Write a value into a shared mapping, then let the second process read it.',
    p1: 'Mapped shared region; no value written',
    p2: 'Mapped shared region; waiting to read',
    resourceTitle: 'Shared memory region',
    resource: 'message = empty',
    actions: {
      p1Write: { owner: 'P1', p1: 'Writes message = "hello"', p2: 'Can access the same mapped region', resource: 'message = "hello"', message: 'P1 writes into the shared mapping; P2 can observe the same bytes without a separate message copy.' },
      p2Read: { owner: 'P2', p1: 'Write completed', p2: 'Reads message = "hello"', resource: 'Both map the same region', message: 'P2 reads the value from the shared region. Real programs still need synchronization around concurrent updates.' },
      showRace: { owner: 'P2', p1: 'Writes a new value', p2: 'Reads while the value is changing', resource: 'Unsynchronized access may observe inconsistent state', message: 'Shared memory is fast, but simultaneous reads and writes can race; use a mutex, semaphore, or another protocol.' },
      resetSharedMemory: { reset: true }
    }
  },
  initMessageQueue: {
    title: 'Typed Message Queue', kind: 'buffer', capacity: 4, initial: [],
    initialMessage: 'Send typed messages, then receive one selected type from the queue.',
    actions: {
      sendType1: { enqueue: 'Type 1: job A', message: 'Sender enqueues {item}; the message retains its type.' },
      sendType2: { enqueue: 'Type 2: report B', message: 'Sender enqueues {item}; receivers can distinguish it from other message types.' },
      receiveSpecific: { dequeue: true, dequeueType: 'Type 1:', emptyMessage: 'No Type 1 message is queued; other message types remain available.', message: 'Receiver selects and removes {item}; messages of other types remain queued.' },
      resetMessageQueue: { reset: true }
    }
  },
  initProducerConsumer: {
    title: 'Bounded Producer–Consumer Buffer', kind: 'buffer', capacity: 3, initial: [],
    initialMessage: 'Produce items into the bounded buffer and consume them in FIFO order.',
    actions: {
      produce: { enqueue: true, message: 'Producer adds {item} to the next free slot.' },
      consume: { dequeue: true, message: 'Consumer removes {item} from the oldest occupied slot.' },
      autoRun: { values: ['item 2', 'item 3'], message: 'Sample run: the producer created three items and the consumer removed the first; two remain buffered.' },
      resetProducerConsumer: { reset: true }
    }
  },
  initSocket: {
    title: 'Socket Communication Setup', kind: 'network', client: 'Client process', server: 'Server socket',
    initialMessage: 'Create a socket endpoint, connect it to a server, and send application data.',
    actions: {
      createSocket: { stage: 1, clientState: 'Socket descriptor created', message: 'socket() creates a communication endpoint and returns a descriptor; no connection has been established yet.' },
      connectSocket: { stage: 2, clientState: 'Connected', serverState: 'Accepts connection', packet: 'connection established', message: 'connect() requests a connection to the server address; a connection-oriented server accepts it.' },
      sendData: { stage: 2, clientState: 'Sends request bytes', serverState: 'Receives request bytes', packet: 'Request: GET /status', message: 'After connection setup, send/write transfers bytes; the peer reads them from its socket.' },
      resetSocket: { reset: true }
    }
  },
  initSocketCalls: {
    title: 'Socket System-Call Sequence', kind: 'flow',
    initialMessage: 'Follow the server setup and client connection calls in order.',
    items: [
      { title: 'socket()', detail: 'Create endpoint and descriptor' },
      { title: 'bind()', detail: 'Attach local address and port' },
      { title: 'listen()', detail: 'Mark stream socket passive' },
      { title: 'connect()', detail: 'Client requests a connection' },
      { title: 'accept()', detail: 'Server obtains connected socket' },
      { title: 'read / write', detail: 'Exchange application bytes' }
    ],
    actions: {
      serverSocket: { path: [0], message: 'The server calls socket() to create an endpoint and receive a file descriptor.' },
      serverBind: { path: [0, 1], message: 'bind() associates the server socket with a local IP address and port.' },
      serverListen: { path: [0, 1, 2], message: 'listen() marks a connection-oriented socket as passive so connection requests can be queued.' },
      clientConnect: { path: [0, 1, 2, 3], message: 'The client calls connect() with the server address; the connection protocol establishes a session.' },
      serverAccept: { path: [0, 1, 2, 3, 4, 5], message: 'accept() returns a new connected socket for communication; the listening socket remains available for more clients.' },
      resetSocketCalls: { reset: true }
    }
  },
  initClientServer: {
    title: 'Client–Server Request and Response', kind: 'network', client: 'Client', server: 'Server',
    initialMessage: 'Set up the service, connect the client, then exchange a request and response.',
    actions: {
      serverSetup: { stage: 2, clientState: 'Waiting to connect', serverState: 'Bound and listening', packet: 'server is ready', message: 'A server creates a socket, binds an address, and listens before clients can connect.' },
      clientConnect: { stage: 2, clientState: 'Connected', serverState: 'Connection accepted', packet: 'connection established', message: 'The client connects to the server address; the server accepts the connection and obtains a connected socket.' },
      requestResponse: { stage: 2, clientState: 'Receives response', serverState: 'Processes request and replies', packet: 'request → response', message: 'The client sends a request; the server handles it and sends a response over the established connection.' },
      resetClientServer: { reset: true }
    }
  },
  initTCP: {
    title: 'TCP Connection Lifecycle', kind: 'network', client: 'TCP client', server: 'TCP server',
    initialMessage: 'Explore connection establishment, reliable byte transfer, and orderly close.',
    actions: {
      tcpHandshake: { stage: 2, clientState: 'Established', serverState: 'Established', packet: 'SYN →  |  SYN-ACK ←  |  ACK →', message: 'TCP establishes a connection with a three-way handshake before application data is exchanged.' },
      tcpSend: { stage: 2, clientState: 'Sequence-numbered bytes', serverState: 'Acknowledges received bytes', packet: 'data →  ACK ←', message: 'TCP provides an ordered byte stream and retransmits lost data; it does not preserve application message boundaries.' },
      tcpClose: { stage: 2, clientState: 'Close requested', serverState: 'Acknowledges and closes', packet: 'FIN →  |  ACK ←', message: 'TCP peers close their directions with FIN and acknowledgements; full teardown involves both sides.' },
      resetTCP: { reset: true }
    }
  },
  initUDP: {
    title: 'UDP Datagram Delivery', kind: 'network', client: 'UDP sender', server: 'UDP receiver',
    initialMessage: 'Send an individual datagram and compare delivery with a simulated loss.',
    actions: {
      udpSend: { stage: 2, clientState: 'Sends one datagram', serverState: 'Receives one datagram', packet: 'datagram: sensor=21', message: 'UDP sends a datagram without establishing a connection; delivery, ordering, and retransmission are not guaranteed by UDP.' },
      udpLoss: { stage: 1, clientState: 'Datagram sent', serverState: 'No datagram received', packet: 'datagram lost in transit', message: 'UDP has no built-in retransmission or delivery acknowledgement; an application that needs reliability must add it.' },
      resetUDP: { reset: true }
    }
  },
  initConcurrent: {
    title: 'Concurrent Server Sessions', kind: 'concurrent', server: 'Concurrent server',
    initialMessage: 'Connect clients independently and compare how a server can service multiple sessions.',
    clients: [
      { id: 'c1', title: 'Client 1', waiting: 'Not connected', connected: 'Session 1 active' },
      { id: 'c2', title: 'Client 2', waiting: 'Not connected', connected: 'Session 2 active' }
    ],
    actions: {
      client1Connect: { clients: ['c1'], worker: 'Worker handles session 1', message: 'The listening socket accepts Client 1; a concurrent design assigns its connected socket to a worker or event loop.' },
      client2Connect: { clients: ['c2'], worker: 'Worker handles session 2', message: 'Client 2 can be accepted while Client 1 is active; a server must manage each connected socket independently.' },
      bothSend: { clients: ['c1', 'c2'], worker: 'Two sessions progress independently', packet: 'Client 1 request  ⇄  Client 2 request', message: 'Concurrent handling lets both sessions make progress without confusing their separate socket streams.' },
      resetConcurrent: { reset: true }
    }
  },
  initByteOrder: {
    title: 'Host and Network Byte Order', kind: 'byteorder', value: '0x12345678',
    initialBytes: ['—', '—', '—', '—'],
    initialMessage: 'Select a byte order to see how one 32-bit value is laid out in memory.',
    actions: {
      showLittleEndian: { bytes: ['0x78', '0x56', '0x34', '0x12'], result: 'Least-significant byte at the lowest address.', message: 'A little-endian host stores the least-significant byte first; the displayed value is still 0x12345678.' },
      showBigEndian: { bytes: ['0x12', '0x34', '0x56', '0x78'], result: 'Most-significant byte at the lowest address.', message: 'A big-endian host stores the most-significant byte first.' },
      convertToNetwork: { bytes: ['0x12', '0x34', '0x56', '0x78'], result: 'Network byte order is big-endian.', message: 'htons()/htonl() convert host values to network byte order; ntohs()/ntohl() convert them back.' },
      resetByteOrder: { reset: true }
    }
  }
};

Object.keys(linuxExploreScenarios).forEach(initName => {
  const definition = linuxExploreScenarios[initName];
  window[initName] = containerId => initLinuxExplore(containerId, definition);
  Object.keys(definition.actions).forEach(actionName => {
    if (typeof window[actionName] !== 'function') {
      window[actionName] = containerId => runLinuxExploreAction(containerId, actionName);
    }
  });
});
