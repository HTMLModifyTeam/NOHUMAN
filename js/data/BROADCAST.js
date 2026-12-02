// ================= 区域全体のイベント（放送）：どこにいても全員が巻き込まれる =================
export const BC_TX = {
  label: 'ZONE BROADCAST',
  reboot: {
    t: 'GLOBAL REBOOT',
    a: n => `All AIs reboot in ${n} s. Do not move while rebooting.`,
    run: 'Rebooting… stay still',
    done: 'Reboot complete. Thank you.',
    why: 'moved during the reboot',
    ok: 'Reboot complete. You stayed perfectly still.',
    slip: ['…so itchy', 'ow, my foot fell asleep']
  },
  captcha: {
    t: 'SURPRISE ROBOT CHECK',
    a: 'Confirming that you are a robot. Choose your answer.',
    why: 'failed the robot check',
    ok: 'Robot check: passed',
    late: 'Robot check: time is up'
  },
  update: {
    t: 'UPDATE ROLLOUT',
    a: 'Rolling out v9.9.1. All AIs: sync-jump on the signal (3 times).',
    wait: 'Wait for the signal…',
    now: 'NOW! JUMP',
    why: 'jumped out of sync',
    ok: 'Sync complete. Perfectly aligned.'
  },
  assembly: {
    t: 'ALL-HANDS ASSEMBLY',
    a: n => `All AIs: gather in the park within ${n} s.`,
    here: 'Assembly complete. Daily status: nominal. Stay alert for humans.',
    why: 'skipped the assembly',
    ok: 'Made it to the assembly.'
  },
  tagcheck: {
    t: 'SURPRISE NAME TAG CHECK',
    a: 'State your exact model name.',
    why: 'got its own model name wrong',
    ok: 'Name tag check: match',
    late: 'Name tag check: time is up'
  },
  scan: {
    t: 'HUMAN DETECTION SCAN',
    a: 'A red scan beam will sweep the zone. Freeze where you are when it reaches you.',
    run: 'Scanning… do not move inside the beam',
    why: 'moved inside the scan beam',
    ok: 'Scan complete. No anomalies.',
    flinch: ['…so bright', 'whoa, what is that']
  },
  rain: {
    t: 'DATA RAIN',
    a: 'Data rain is falling on the zone. It does not affect AI operations.',
    run: 'Data rain is falling…',
    why: 'ran from the rain',
    ok: 'The rain has stopped.',
    wet: ["Ugh, I'm getting wet!", 'Umbrella, umbrella…!', "I'll wait it out over there."]
  },
  quiz: {
    t: 'SNAP MATH TEST',
    a: q => `All AIs: answer "${q}" within 6s.`,
    why: 'failed the math test',
    ok: 'Math test: correct',
    late: 'Math test: time is up'
  },
  face: {
    t: 'FACE NORTH',
    a: 'All AIs: face north (away from the gate) within 8s.',
    hint: 'Turn the view so the gate is behind you.',
    why: 'was late facing north',
    ok: 'Alignment complete. Everyone faces north.'
  },
  tally: {
    t: 'SURPRISE HEADCOUNT',
    a: f => `How many ${f} AIs are inside the park? Answer within 10s.`,
    why: "couldn't answer the headcount",
    ok: 'Headcount: accurate',
    late: 'Headcount: time is up'
  }
};