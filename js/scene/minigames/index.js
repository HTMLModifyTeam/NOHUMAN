import AssemblyMinigame from './AssemblyMinigame.js';
import CaptchaMinigame from './CaptchaMinigame.js';
import FaceMinigame from './FaceMinigame.js';
import QuizMinigame from './QuizMinigame.js';
import RainMinigame from './RainMinigame.js';
import RebootMinigame from './RebootMinigame.js';
import ScanMinigame from './ScanMinigame.js';
import TagCheckMinigame from './TagCheckMinigame.js';
import TallyMinigame from './TallyMinigame.js';
import UpdateMinigame from './UpdateMinigame.js';

export { default as Minigame } from './Minigame.js';
export { default as ChoiceMinigame } from './ChoiceMinigame.js';

const GAMES = [
  AssemblyMinigame,
  CaptchaMinigame,
  FaceMinigame,
  QuizMinigame,
  RainMinigame,
  RebootMinigame,
  ScanMinigame,
  TagCheckMinigame,
  TallyMinigame,
  UpdateMinigame
];

export const MINIGAMES = Object.fromEntries(GAMES.map(Game => [Game.kind, Game]));