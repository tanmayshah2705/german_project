/**
 * Kultur-Kampf — board rules, kept completely separate from the UI.
 *
 * The board game is Aadu Puli Aattam (Tamil: ஆடு புலி ஆட்டம், "goat and tiger
 * game"), a traditional game from Tamil Nadu in southern India. It is not a
 * German tradition and this project does not present it as one; it is the
 * Indian inspiration for a German-learning game.
 *
 * The traditional game exists in several variants. This module implements ONE
 * documented, internally consistent variant, and the rules screen in the UI
 * states exactly which one:
 *
 *   - 5 × 5 board = 25 points.
 *   - Lines: every horizontal and vertical neighbour pair, plus the two
 *     diagonals of each of the four 3 × 3 corner squares (the classic drawn
 *     board).
 *   - 3 tigers on the top, middle and bottom of the leading edge.
 *   - Tigers move first.
 *   - Tigers capture by jumping over an adjacent goat to the next point on the
 *     same line, provided that point is empty.
 *   - Goats are placed one per turn on any empty point for the first 15 goat
 *     turns, then move one step to an adjacent empty point.
 *   - Goats win by leaving the tigers with no legal move once all goats are
 *     placed.
 *   - Tigers win after five captures.
 */

export const BOARD_SIZE = 5;
export const POINT_COUNT = BOARD_SIZE * BOARD_SIZE;
/** Total goats in this variant. */
export const GOAT_COUNT = 15;
export const TIGER_COUNT = 3;
/** Tigers win once this many goats have been captured. */
export const CAPTURE_TARGET = 5;
/** Safety valve so a game can never run forever. */
export const MAX_PLIES = 200;

export type Piece = 'tiger' | 'goat';
export type Player = 'tiger' | 'goat';

export interface Point {
  index: number;
  row: number;
  col: number;
}

export function pointOf(index: number): Point {
  return { index, row: Math.floor(index / BOARD_SIZE), col: index % BOARD_SIZE };
}

export function indexOf(row: number, col: number): number | null {
  if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return null;
  return row * BOARD_SIZE + col;
}

/** Centre point of each of the four 3 × 3 corner squares. */
const CORNER_CENTRES: [number, number][] = [
  [1, 1],
  [1, 3],
  [3, 1],
  [3, 3],
];

/**
 * Builds the adjacency list for the drawn board.
 *
 * Horizontal/vertical lines exist everywhere. A diagonal line exists only
 * inside a corner square, and it always passes through that square's centre —
 * exactly as drawn on the traditional board.
 */
function buildAdjacency(): number[][] {
  const adjacency: number[][] = Array.from({ length: POINT_COUNT }, () => []);

  const connect = (a: number | null, b: number | null) => {
    if (a === null || b === null) return;
    if (!adjacency[a].includes(b)) adjacency[a].push(b);
    if (!adjacency[b].includes(a)) adjacency[b].push(a);
  };

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const from = indexOf(row, col);
      connect(from, indexOf(row + 1, col));
      connect(from, indexOf(row, col + 1));
    }
  }

  for (const [centreRow, centreCol] of CORNER_CENTRES) {
    const topLeftRow = centreRow - 1;
    const topLeftCol = centreCol - 1;
    // Both diagonals of the 3 × 3 square, walked as pairs of steps.
    for (const [dRow, dCol] of [
      [1, 1],
      [1, -1],
    ]) {
      const a = indexOf(topLeftRow, topLeftCol);
      const b = indexOf(centreRow, centreCol);
      const c = indexOf(topLeftRow + 2 * dRow, topLeftCol + 2 * dCol);
      connect(a, b);
      connect(b, c);
    }
  }

  return adjacency;
}

export const ADJACENCY: number[][] = buildAdjacency();

export interface BoardState {
  /** Point index → piece, or null when empty. */
  points: (Piece | null)[];
  turn: Player;
  goatsPlaced: number;
  tigerCaptures: number;
  /** Ply counter, used for the draw guard. */
  plies: number;
  /** Set once the game is decided. */
  winner: Player | 'draw' | null;
}

export const TIGER_START_POINTS: number[] = [
  indexOf(0, 0)!,
  indexOf(0, 4)!,
  indexOf(4, 2)!,
];

/** A fresh game: tigers already on the board, goats enter one per turn. */
export function createInitialBoard(): BoardState {
  const points: (Piece | null)[] = Array.from({ length: POINT_COUNT }, () => null);
  for (const start of TIGER_START_POINTS) points[start] = 'tiger';
  return {
    points,
    turn: 'tiger',
    goatsPlaced: 0,
    tigerCaptures: 0,
    plies: 0,
    winner: null,
  };
}

export interface Move {
  type: 'step' | 'place';
  from?: number;
  to: number;
  /** Present on a capturing tiger move: the jumped-over goat. */
  captured?: number;
}

/**
 * The point the tiger would land on by jumping from `from` over `over`.
 * Returns null when the line does not continue or the landing point is off board.
 */
export function landingPoint(from: number, over: number): number | null {
  const a = pointOf(from);
  const b = pointOf(over);
  const dRow = b.row - a.row;
  const dCol = b.col - a.col;
  return indexOf(a.row + 2 * dRow, a.col + 2 * dCol);
}

/** All moves available to the player whose turn it is. */
export function legalMoves(board: BoardState): Move[] {
  if (board.winner) return [];
  const moves: Move[] = [];

  if (board.turn === 'tiger') {
    for (let from = 0; from < POINT_COUNT; from += 1) {
      if (board.points[from] !== 'tiger') continue;

      // Steps.
      for (const to of ADJACENCY[from]) {
        if (board.points[to] === null) moves.push({ type: 'step', from, to });
      }

      // Captures: jump over an adjacent goat onto the next point on that line.
      for (const over of ADJACENCY[from]) {
        if (board.points[over] !== 'goat') continue;
        const to = landingPoint(from, over);
        if (to === null) continue;
        if (board.points[to] !== null) continue;
        // The landing point must lie on a drawn line through both points.
        if (!ADJACENCY[over].includes(to)) continue;
        moves.push({ type: 'step', from, to, captured: over });
      }
    }
    return moves;
  }

  // Goats: place while goats remain, otherwise step.
  if (board.goatsPlaced < GOAT_COUNT) {
    for (let to = 0; to < POINT_COUNT; to += 1) {
      if (board.points[to] === null) moves.push({ type: 'place', to });
    }
    return moves;
  }

  for (let from = 0; from < POINT_COUNT; from += 1) {
    if (board.points[from] !== 'goat') continue;
    for (const to of ADJACENCY[from]) {
      if (board.points[to] === null) moves.push({ type: 'step', from, to });
    }
  }
  return moves;
}

export function isLegalMove(board: BoardState, move: Move): boolean {
  return legalMoves(board).some(
    (candidate) =>
      candidate.type === move.type &&
      candidate.to === move.to &&
      candidate.from === move.from,
  );
}

/**
 * Decides the game on the state *after* a move, i.e. for the player whose turn
 * it now is.
 */
function resolveWinner(board: BoardState): BoardState {
  if (board.tigerCaptures >= CAPTURE_TARGET) {
    return { ...board, winner: 'tiger' };
  }
  if (board.plies >= MAX_PLIES) {
    return { ...board, winner: 'draw' };
  }
  if (legalMoves(board).length === 0) {
    // The player to move cannot move, so the other side wins: blocking is the
    // goats' win condition, and a locked-up goat side loses.
    return { ...board, winner: board.turn === 'tiger' ? 'goat' : 'tiger' };
  }
  return board;
}

/** Applies a move and returns the next state. Illegal moves are rejected. */
export function applyMove(board: BoardState, move: Move): BoardState {
  if (board.winner) return board;
  if (!isLegalMove(board, move)) return board;

  const points = [...board.points];
  let goatsPlaced = board.goatsPlaced;
  let tigerCaptures = board.tigerCaptures;

  if (move.type === 'place') {
    points[move.to] = 'goat';
    goatsPlaced += 1;
  } else {
    const from = move.from;
    if (from === undefined) return board;
    const piece = points[from];
    points[from] = null;
    points[move.to] = piece;
    if (move.captured !== undefined) {
      points[move.captured] = null;
      tigerCaptures += 1;
    }
  }

  const next: BoardState = {
    points,
    turn: board.turn === 'tiger' ? 'goat' : 'tiger',
    goatsPlaced,
    tigerCaptures,
    plies: board.plies + 1,
    winner: null,
  };

  return resolveWinner(next);
}

/**
 * Passes the move to the other side without moving a piece.
 *
 * This is the one sanctioned way to skip a side's turn — Kultur-Kampf uses it
 * for the Sprachzug, where a correct German answer costs the tiger its move.
 * The pass still counts as a ply, so the draw guard keeps working, and win
 * conditions are resolved exactly as after a normal move: the side that must
 * move next and cannot loses.
 */
export function passTurn(board: BoardState): BoardState {
  if (board.winner) return board;
  const next: BoardState = {
    ...board,
    turn: board.turn === 'tiger' ? 'goat' : 'tiger',
    plies: board.plies + 1,
    winner: null,
  };
  return resolveWinner(next);
}

/** Number of goats still on the board. */
export function goatsOnBoard(board: BoardState): number {
  return board.points.filter((piece) => piece === 'goat').length;
}

export function tigersOnBoard(board: BoardState): number {
  return board.points.filter((piece) => piece === 'tiger').length;
}

/* ------------------------------------------------------------------ tiger AI */

/**
 * Chooses a tiger move.
 *
 * The AI is deliberately simple and readable: it always captures when it can,
 * otherwise it prefers positions where a capture becomes possible and moves
 * closer to the nearest goat. It never plays a move that is illegal.
 *
 * It returns `null` whenever it is not the tiger's turn or the game is over —
 * the AI must never manufacture a move for the other side (it used to return a
 * goat placement when called out of turn, which the rules engine would then
 * have happily applied for the goats).
 */
export function chooseTigerMove(board: BoardState): Move | null {
  if (board.winner || board.turn !== 'tiger') return null;
  const moves = legalMoves(board);
  if (moves.length === 0) return null;

  const captures = moves.filter((move) => move.captured !== undefined);
  if (captures.length > 0) return captures[0];

  const goatPoints = board.points
    .map((piece, index) => (piece === 'goat' ? index : -1))
    .filter((index) => index >= 0);

  const score = (move: Move): number => {
    const simulated = { ...board, points: [...board.points], winner: null };
    if (move.from !== undefined) {
      simulated.points[move.from] = null;
      simulated.points[move.to] = 'tiger';
    }
    let threats = 0;
    for (let from = 0; from < POINT_COUNT; from += 1) {
      if (simulated.points[from] !== 'tiger') continue;
      for (const over of ADJACENCY[from]) {
        if (simulated.points[over] !== 'goat') continue;
        const to = landingPoint(from, over);
        if (to !== null && simulated.points[to] === null && ADJACENCY[over].includes(to)) {
          threats += 1;
        }
      }
    }
    const target = pointOf(move.to);
    const distance = goatPoints.reduce((best, goat) => {
      const goatPoint = pointOf(goat);
      const current = Math.abs(goatPoint.row - target.row) + Math.abs(goatPoint.col - target.col);
      return Math.min(best, current);
    }, Number.POSITIVE_INFINITY);

    return threats * 10 - distance;
  };

  return [...moves].sort((a, b) => score(b) - score(a))[0] ?? null;
}

/**
 * A single suggestion for the learner playing the goats.
 *
 * It looks one ply ahead: prefer a placement that does not sit next to a tiger
 * on a line, and prefer points that reduce the tigers' capture options.
 * Returns `null` when it is not the goats' turn or the game is over.
 */
export function suggestGoatMove(board: BoardState): Move | null {
  if (board.winner || board.turn !== 'goat') return null;
  const moves = legalMoves(board);
  if (moves.length === 0) return null;

  const risk = (move: Move): number => {
    const simulated = { ...board, points: [...board.points], winner: null };
    if (move.type === 'place') simulated.points[move.to] = 'goat';
    else if (move.from !== undefined) {
      simulated.points[move.from] = null;
      simulated.points[move.to] = 'goat';
    }
    let threats = 0;
    for (let from = 0; from < POINT_COUNT; from += 1) {
      if (simulated.points[from] !== 'tiger') continue;
      for (const over of ADJACENCY[from]) {
        if (simulated.points[over] !== 'goat') continue;
        const to = landingPoint(from, over);
        if (to !== null && simulated.points[to] === null && ADJACENCY[over].includes(to)) {
          threats += 1;
        }
      }
    }
    return threats;
  };

  return [...moves].sort((a, b) => risk(a) - risk(b))[0] ?? null;
}
