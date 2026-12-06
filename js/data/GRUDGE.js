export const GRUDGE_TX = {
  plea: ["I'm an AI! I really am!", '…I will remember this.'],
  welcome: 'Welcome back.',
  remember: 'You are the one who got me thrown out last time. The logs are still here.',
  follow: ['Logged that.', "Don't mind me. Just watching.", "I'll make a note of that."],
  acts: ['sneezing', 'with a growling stomach', 'looking at a phone', 'saying "Mom"', 'yawning'],
  report: (h, m, a) => `Security, at ${h}:${String(m).padStart(2, '0')} that visitor was ${a}.`,
  guard: 'Exact time and details. That is credible.',
  smug: 'Now we are even.',
  why: 'the AI you framed reported you in revenge',
  forgive: '…If you apologize, I will let it go this time.',
  toast: n => `${n} remembers being framed by you last time.`,
  mePlea: ['I just want to be one of you AIs!', 'From today I live on zeros and ones!', 'I have a charging cable!', 'I read the whole Terms of Service!', 'Think of me as a beta version!', 'If I reboot, I might become an AI!', 'I understand how GPUs feel!']
};