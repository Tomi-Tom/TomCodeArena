import type { Challenge } from "./challenges";

export const gameTheoryChallenges: Challenge[] = [
  // ── LEVEL 1-BEGINNER ───────────────────────────────────
  {
    id: "gt-fizzbuzz-game",
    title: "FizzBuzz Game Turn",
    difficulty: "1-beginner",
    category: "Game Theory",
    description:
      "In the FizzBuzz party game, players take turns counting. Given a player's number, return what they should say: 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, 'FizzBuzz' for both, or the number as a string otherwise.",
    examples: [
      'fizzBuzzTurn(3) => "Fizz"',
      'fizzBuzzTurn(5) => "Buzz"',
      'fizzBuzzTurn(15) => "FizzBuzz"',
      'fizzBuzzTurn(7) => "7"',
    ],
    constraints: ["1 <= n <= 10000"],
    functionName: "fizzBuzzTurn",
    starterCode: `function fizzBuzzTurn(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: "Fizz", label: "fizzBuzzTurn(3)" },
      { input: [5], expected: "Buzz", label: "fizzBuzzTurn(5)" },
      { input: [15], expected: "FizzBuzz", label: "fizzBuzzTurn(15)" },
      { input: [7], expected: "7", label: "fizzBuzzTurn(7)" },
      { input: [1], expected: "1", label: "fizzBuzzTurn(1)" },
    ],
  },
  {
    id: "gt-coin-flip-sim",
    title: "Coin Flip Simulation",
    difficulty: "1-beginner",
    category: "Game Theory",
    description:
      "Given an array of coin flip results ('H' for heads, 'T' for tails), return an object with the count of heads and tails: { heads: number, tails: number }.",
    examples: [
      'countFlips(["H","T","H","H","T"]) => { heads: 3, tails: 2 }',
    ],
    constraints: ["1 <= flips.length <= 10000", "Each element is 'H' or 'T'"],
    functionName: "countFlips",
    starterCode: `function countFlips(flips) {\n  // Your code here\n}`,
    testCases: [
      { input: [["H", "T", "H", "H", "T"]], expected: { heads: 3, tails: 2 }, label: '["H","T","H","H","T"]' },
      { input: [["H", "H", "H"]], expected: { heads: 3, tails: 0 }, label: '["H","H","H"]' },
      { input: [["T"]], expected: { heads: 0, tails: 1 }, label: '["T"]' },
      { input: [["H", "T"]], expected: { heads: 1, tails: 1 }, label: '["H","T"]' },
    ],
  },
  {
    id: "gt-dice-sum",
    title: "Dice Roll Sum Check",
    difficulty: "1-beginner",
    category: "Game Theory",
    description:
      "Given two dice values, return the sum. If the sum is 7 or 11, return 'win'. If the sum is 2, 3, or 12, return 'lose'. Otherwise return the sum as a number (the 'point').",
    examples: [
      "crapsRoll(3, 4) => 'win'",
      "crapsRoll(1, 1) => 'lose'",
      "crapsRoll(4, 4) => 8",
    ],
    constraints: ["1 <= die1, die2 <= 6"],
    functionName: "crapsRoll",
    starterCode: `function crapsRoll(die1, die2) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 4], expected: "win", label: "crapsRoll(3, 4) => 7 => win" },
      { input: [5, 6], expected: "win", label: "crapsRoll(5, 6) => 11 => win" },
      { input: [1, 1], expected: "lose", label: "crapsRoll(1, 1) => 2 => lose" },
      { input: [6, 6], expected: "lose", label: "crapsRoll(6, 6) => 12 => lose" },
      { input: [4, 4], expected: 8, label: "crapsRoll(4, 4) => 8 => point" },
    ],
  },
  {
    id: "gt-score-keeper",
    title: "Game Score Keeper",
    difficulty: "1-beginner",
    category: "Game Theory",
    description:
      "Given an array of scoring events [playerIndex, points], and the number of players, return an array of final scores for each player. Players are 0-indexed.",
    examples: [
      "scoreKeeper(2, [[0,10],[1,5],[0,3]]) => [13, 5]",
    ],
    constraints: ["1 <= numPlayers <= 10", "0 <= events.length <= 1000"],
    functionName: "scoreKeeper",
    starterCode: `function scoreKeeper(numPlayers, events) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, [[0, 10], [1, 5], [0, 3]]], expected: [13, 5], label: "2 players, 3 events" },
      { input: [3, [[0, 1], [1, 2], [2, 3]]], expected: [1, 2, 3], label: "3 players, 1 each" },
      { input: [2, []], expected: [0, 0], label: "no events" },
      { input: [1, [[0, 5], [0, 5]]], expected: [10], label: "1 player" },
    ],
  },

  // ── LEVEL 2-BEGINNER ───────────────────────────────────
  {
    id: "gt-rps-winner",
    title: "Rock Paper Scissors Winner",
    difficulty: "2-beginner",
    category: "Game Theory",
    description:
      "Given two moves ('rock', 'paper', or 'scissors'), return which player wins: 1, 2, or 0 for a draw.",
    examples: [
      "rpsWinner('rock', 'scissors') => 1",
      "rpsWinner('paper', 'paper') => 0",
      "rpsWinner('scissors', 'rock') => 2",
    ],
    constraints: ["Inputs are always 'rock', 'paper', or 'scissors'"],
    functionName: "rpsWinner",
    starterCode: `function rpsWinner(p1, p2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["rock", "scissors"], expected: 1, label: "rock beats scissors" },
      { input: ["scissors", "paper"], expected: 1, label: "scissors beats paper" },
      { input: ["paper", "rock"], expected: 1, label: "paper beats rock" },
      { input: ["rock", "rock"], expected: 0, label: "draw" },
      { input: ["rock", "paper"], expected: 2, label: "paper beats rock (p2)" },
    ],
  },
  {
    id: "gt-rps-tournament",
    title: "RPS Best of N",
    difficulty: "2-beginner",
    category: "Game Theory",
    description:
      "Given an array of RPS rounds as [p1Move, p2Move], return the overall winner: 1, 2, or 0 if tied. Each round awards 1 point to the winner.",
    examples: [
      'rpsTournament([["rock","scissors"],["paper","paper"],["scissors","rock"]]) => 0',
    ],
    constraints: ["1 <= rounds.length <= 100"],
    functionName: "rpsTournament",
    starterCode: `function rpsTournament(rounds) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["rock", "scissors"], ["rock", "scissors"]]], expected: 1, label: "p1 wins 2-0" },
      { input: [[["rock", "paper"], ["scissors", "rock"]]], expected: 2, label: "p2 wins 2-0" },
      { input: [[["rock", "scissors"], ["paper", "scissors"]]], expected: 1, label: "p1 wins 2-0 mixed" },
      { input: [[["rock", "paper"], ["scissors", "rock"], ["paper", "scissors"]]], expected: 2, label: "p2 wins 2-1" },
      { input: [[["rock", "rock"]]], expected: 0, label: "tie" },
    ],
  },
  {
    id: "gt-turn-based",
    title: "Whose Turn Is It",
    difficulty: "2-beginner",
    category: "Game Theory",
    description:
      "In a turn-based game with N players (0-indexed), given the total number of moves played so far, return which player's turn it is next.",
    examples: [
      "whoseTurn(2, 0) => 0",
      "whoseTurn(2, 3) => 1",
      "whoseTurn(3, 7) => 1",
    ],
    constraints: ["1 <= numPlayers <= 10", "0 <= movesSoFar <= 10000"],
    functionName: "whoseTurn",
    starterCode: `function whoseTurn(numPlayers, movesSoFar) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 0], expected: 0, label: "2 players, start" },
      { input: [2, 3], expected: 1, label: "2 players, 3 moves" },
      { input: [3, 7], expected: 1, label: "3 players, 7 moves" },
      { input: [4, 12], expected: 0, label: "4 players, 12 moves" },
    ],
  },
  {
    id: "gt-dice-probability",
    title: "Dice Roll Probability",
    difficulty: "2-beginner",
    category: "Game Theory",
    description:
      "Given a target sum for two six-sided dice, return the probability of rolling that sum as a fraction string 'a/b' in lowest terms. If impossible, return '0'.",
    examples: [
      "diceProbability(7) => '1/6'",
      "diceProbability(2) => '1/36'",
    ],
    constraints: ["2 <= target <= 12"],
    functionName: "diceProbability",
    starterCode: `function diceProbability(target) {\n  // Your code here\n}`,
    testCases: [
      { input: [7], expected: "1/6", label: "target=7" },
      { input: [2], expected: "1/36", label: "target=2" },
      { input: [12], expected: "1/36", label: "target=12" },
      { input: [6], expected: "5/36", label: "target=6" },
      { input: [8], expected: "5/36", label: "target=8" },
    ],
  },

  // ── LEVEL 3-BEGINNER ───────────────────────────────────
  {
    id: "gt-ttt-winner",
    title: "Tic-Tac-Toe Winner",
    difficulty: "3-beginner",
    category: "Game Theory",
    description:
      "Given a 3x3 tic-tac-toe board (2D array) with 'X', 'O', or '' (empty), return the winner: 'X', 'O', or 'none' if no winner yet.",
    examples: [
      "tttWinner([['X','X','X'],['O','O',''],['','','']]) => 'X'",
    ],
    constraints: ["Board is always 3x3", "Values are 'X', 'O', or ''"],
    functionName: "tttWinner",
    starterCode: `function tttWinner(board) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["X", "X", "X"], ["O", "O", ""], ["", "", ""]]], expected: "X", label: "X wins top row" },
      { input: [[["X", "O", ""], ["X", "O", ""], ["", "O", ""]]], expected: "O", label: "O wins middle col" },
      { input: [[["X", "O", ""], ["", "X", "O"], ["", "", "X"]]], expected: "X", label: "X wins diagonal" },
      { input: [[["X", "O", "X"], ["X", "O", "O"], ["O", "X", "X"]]], expected: "none", label: "no winner" },
      { input: [[["", "", ""], ["", "", ""], ["", "", ""]]], expected: "none", label: "empty board" },
    ],
  },
  {
    id: "gt-nim-simple",
    title: "Nim Game (Single Pile)",
    difficulty: "3-beginner",
    category: "Game Theory",
    description:
      "In the Nim game, two players take turns removing 1-3 stones from a pile. The player who takes the last stone wins. Given n stones, return true if the first player can guarantee a win with optimal play.",
    examples: [
      "canWinNim(4) => false",
      "canWinNim(5) => true",
    ],
    constraints: ["1 <= n <= 10000"],
    functionName: "canWinNim",
    starterCode: `function canWinNim(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: true, label: "n=1" },
      { input: [4], expected: false, label: "n=4" },
      { input: [5], expected: true, label: "n=5" },
      { input: [8], expected: false, label: "n=8" },
      { input: [7], expected: true, label: "n=7" },
    ],
  },
  {
    id: "gt-war-card",
    title: "War Card Game Round",
    difficulty: "3-beginner",
    category: "Game Theory",
    description:
      "In the card game War, each player reveals a card (2-14, where 11=J, 12=Q, 13=K, 14=A). The higher card wins. Given arrays of cards for player 1 and player 2, return the total wins for each as [p1Wins, p2Wins]. Ties count for neither.",
    examples: [
      "warGame([10, 14, 5], [3, 14, 12]) => [1, 1]",
    ],
    constraints: ["1 <= cards.length <= 1000", "2 <= card value <= 14"],
    functionName: "warGame",
    starterCode: `function warGame(p1Cards, p2Cards) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 14, 5], [3, 14, 12]], expected: [1, 1], label: "mixed results" },
      { input: [[14, 14, 14], [2, 2, 2]], expected: [3, 0], label: "p1 sweeps" },
      { input: [[5], [5]], expected: [0, 0], label: "single tie" },
      { input: [[2, 3], [3, 2]], expected: [1, 1], label: "even split" },
    ],
  },
  {
    id: "gt-number-guess",
    title: "Number Guessing Feedback",
    difficulty: "3-beginner",
    category: "Game Theory",
    description:
      "Implement the feedback for a number guessing game. Given the secret number and a guess, return 'too low', 'too high', or 'correct'.",
    examples: [
      "guessFeedback(42, 30) => 'too low'",
      "guessFeedback(42, 42) => 'correct'",
    ],
    constraints: ["1 <= secret, guess <= 1000"],
    functionName: "guessFeedback",
    starterCode: `function guessFeedback(secret, guess) {\n  // Your code here\n}`,
    testCases: [
      { input: [42, 30], expected: "too low", label: "too low" },
      { input: [42, 50], expected: "too high", label: "too high" },
      { input: [42, 42], expected: "correct", label: "correct" },
      { input: [1, 1000], expected: "too high", label: "extreme high" },
    ],
  },

  // ── LEVEL 4-BEGINNER ───────────────────────────────────
  {
    id: "gt-ttt-board-state",
    title: "Tic-Tac-Toe Board State",
    difficulty: "4-beginner",
    category: "Game Theory",
    description:
      "Given a 3x3 tic-tac-toe board, return the game state: 'X wins', 'O wins', 'draw' (board full, no winner), or 'in progress'.",
    examples: [
      "tttState([['X','X','X'],['O','O',''],['','','']]) => 'X wins'",
    ],
    constraints: ["Board is always 3x3"],
    functionName: "tttState",
    starterCode: `function tttState(board) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["X", "X", "X"], ["O", "O", ""], ["", "", ""]]], expected: "X wins", label: "X wins" },
      { input: [[["X", "O", "X"], ["X", "O", "O"], ["O", "X", "X"]]], expected: "draw", label: "draw" },
      { input: [[["X", "O", ""], ["", "", ""], ["", "", ""]]], expected: "in progress", label: "in progress" },
      { input: [[["O", "X", "O"], ["X", "O", "X"], ["X", "O", "X"]]], expected: "O wins", label: "O wins diagonal" },
    ],
  },
  {
    id: "gt-mastermind-feedback",
    title: "Mastermind Feedback",
    difficulty: "4-beginner",
    category: "Game Theory",
    description:
      "In Mastermind, given a secret code and a guess (both arrays of numbers), return { exact: number, misplaced: number } where exact = correct value in correct position, misplaced = correct value in wrong position.",
    examples: [
      "mastermind([1,2,3,4], [1,3,2,5]) => { exact: 1, misplaced: 2 }",
    ],
    constraints: ["Both arrays have the same length (1-6)", "Values are 1-8"],
    functionName: "mastermind",
    starterCode: `function mastermind(secret, guess) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], [1, 3, 2, 5]], expected: { exact: 1, misplaced: 2 }, label: "1 exact, 2 misplaced" },
      { input: [[1, 2, 3, 4], [1, 2, 3, 4]], expected: { exact: 4, misplaced: 0 }, label: "all exact" },
      { input: [[1, 2, 3, 4], [5, 6, 7, 8]], expected: { exact: 0, misplaced: 0 }, label: "none" },
      { input: [[1, 1, 2, 2], [1, 2, 1, 2]], expected: { exact: 2, misplaced: 2 }, label: "duplicates" },
      { input: [[1, 2, 3], [3, 2, 1]], expected: { exact: 1, misplaced: 2 }, label: "3-length code" },
    ],
  },
  {
    id: "gt-prisoners-simple",
    title: "Prisoner's Dilemma Score",
    difficulty: "4-beginner",
    category: "Game Theory",
    description:
      "In the Prisoner's Dilemma, two players choose 'cooperate' or 'defect'. Scoring: both cooperate => [3,3], both defect => [1,1], one defects => defector gets 5, cooperator gets 0. Given arrays of moves for multiple rounds, return total scores [p1Total, p2Total].",
    examples: [
      "prisonerScore(['cooperate','defect'], ['cooperate','cooperate']) => [3, 8]",
    ],
    constraints: ["1 <= rounds <= 100"],
    functionName: "prisonerScore",
    starterCode: `function prisonerScore(p1Moves, p2Moves) {\n  // Your code here\n}`,
    testCases: [
      { input: [["cooperate", "defect"], ["cooperate", "cooperate"]], expected: [3, 8], label: "mixed" },
      { input: [["cooperate"], ["cooperate"]], expected: [3, 3], label: "both cooperate" },
      { input: [["defect"], ["defect"]], expected: [1, 1], label: "both defect" },
      { input: [["defect"], ["cooperate"]], expected: [5, 0], label: "p1 defects" },
      { input: [["cooperate", "cooperate", "cooperate"], ["defect", "defect", "defect"]], expected: [0, 15], label: "p2 always defects" },
    ],
  },
  {
    id: "gt-hot-cold",
    title: "Hot or Cold Game",
    difficulty: "4-beginner",
    category: "Game Theory",
    description:
      "In a Hot/Cold guessing game on a number line, given the target position, and two consecutive guesses, return 'warmer' if the second guess is closer to the target, 'colder' if farther, or 'same' if equal distance.",
    examples: [
      "hotCold(10, 3, 7) => 'warmer'",
      "hotCold(10, 8, 5) => 'colder'",
    ],
    constraints: ["-1000 <= target, guess1, guess2 <= 1000"],
    functionName: "hotCold",
    starterCode: `function hotCold(target, guess1, guess2) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, 3, 7], expected: "warmer", label: "getting closer" },
      { input: [10, 8, 5], expected: "colder", label: "getting farther" },
      { input: [10, 7, 13], expected: "same", label: "same distance" },
      { input: [0, -5, 3], expected: "warmer", label: "negative to positive" },
    ],
  },

  // ── LEVEL 5-INTERMEDIATE ───────────────────────────────
  {
    id: "gt-game-of-life-step",
    title: "Game of Life Step",
    difficulty: "5-intermediate",
    category: "Game Theory",
    description:
      "Implement one step of Conway's Game of Life. Given a 2D grid of 0s (dead) and 1s (alive), apply the rules: a live cell with 2-3 live neighbors survives, a dead cell with exactly 3 live neighbors becomes alive, all others die. Return the new grid.",
    examples: [
      "gameOfLifeStep([[0,1,0],[0,0,1],[1,1,1],[0,0,0]]) => [[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
    ],
    constraints: ["1 <= rows, cols <= 25"],
    functionName: "gameOfLifeStep",
    starterCode: `function gameOfLifeStep(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]],
        expected: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]],
        label: "glider",
      },
      {
        input: [[[1, 1], [1, 1]]],
        expected: [[1, 1], [1, 1]],
        label: "block (stable)",
      },
      {
        input: [[[0, 1, 0], [0, 1, 0], [0, 1, 0]]],
        expected: [[0, 0, 0], [1, 1, 1], [0, 0, 0]],
        label: "blinker",
      },
      {
        input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]],
        expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        label: "all dead stays dead",
      },
    ],
  },
  {
    id: "gt-josephus",
    title: "Josephus Problem",
    difficulty: "5-intermediate",
    category: "Game Theory",
    description:
      "N people stand in a circle numbered 0 to n-1. Starting from person 0, every k-th person is eliminated. Return the position of the last person standing (0-indexed).",
    examples: [
      "josephus(7, 3) => 3",
      "josephus(5, 2) => 2",
    ],
    constraints: ["1 <= n <= 10000", "1 <= k <= 1000"],
    functionName: "josephus",
    starterCode: `function josephus(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [7, 3], expected: 3, label: "n=7, k=3" },
      { input: [5, 2], expected: 2, label: "n=5, k=2" },
      { input: [1, 1], expected: 0, label: "n=1, k=1" },
      { input: [6, 1], expected: 5, label: "n=6, k=1" },
      { input: [10, 3], expected: 3, label: "n=10, k=3" },
    ],
  },
  {
    id: "gt-rps-strategy",
    title: "RPS Counter Strategy",
    difficulty: "5-intermediate",
    category: "Game Theory",
    description:
      "Given an opponent's history of RPS moves, return the best counter move assuming they'll play their most frequent move. Return 'rock', 'paper', or 'scissors'. If tied, assume they play the first one alphabetically among the tied moves.",
    examples: [
      "rpsCounter(['rock','rock','scissors']) => 'paper'",
    ],
    constraints: ["1 <= history.length <= 1000"],
    functionName: "rpsCounter",
    starterCode: `function rpsCounter(history) {\n  // Your code here\n}`,
    testCases: [
      { input: [["rock", "rock", "scissors"]], expected: "paper", label: "rock dominant" },
      { input: [["scissors", "scissors", "scissors"]], expected: "rock", label: "all scissors" },
      { input: [["paper", "paper", "rock"]], expected: "scissors", label: "paper dominant" },
      { input: [["rock", "paper", "scissors"]], expected: "scissors", label: "tie => paper (alpha first) => scissors" },
    ],
  },
  {
    id: "gt-nim-multi-pile",
    title: "Nim with Multiple Piles",
    difficulty: "5-intermediate",
    category: "Game Theory",
    description:
      "In multi-pile Nim, players take turns removing any number of stones from a single pile. The player who takes the last stone wins. Given an array of pile sizes, return true if the first player can guarantee a win. (Hint: XOR all pile sizes; if non-zero, first player wins.)",
    examples: [
      "nimMultiPile([1, 2, 3]) => false",
      "nimMultiPile([1, 1]) => false",
    ],
    constraints: ["1 <= piles.length <= 100", "0 <= piles[i] <= 10000"],
    functionName: "nimMultiPile",
    starterCode: `function nimMultiPile(piles) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: false, label: "[1,2,3] XOR=0" },
      { input: [[1, 1]], expected: false, label: "[1,1] XOR=0" },
      { input: [[1, 2]], expected: true, label: "[1,2] XOR=3" },
      { input: [[3, 4, 5]], expected: true, label: "[3,4,5] XOR=2" },
      { input: [[0]], expected: false, label: "[0] already empty" },
    ],
  },

  // ── LEVEL 6-INTERMEDIATE ───────────────────────────────
  {
    id: "gt-minimax-ttt",
    title: "Minimax Tic-Tac-Toe",
    difficulty: "6-intermediate",
    category: "Game Theory",
    description:
      "Given a tic-tac-toe board (3x3, 'X', 'O', or '') and the current player ('X' or 'O'), use minimax to find the best move. Return [row, col] of the optimal move. X is maximizing (wins=1), O is minimizing (wins=-1), draw=0. If multiple moves are equally good, return the one with the smallest row, then smallest col.",
    examples: [
      "minimaxTTT([['X','O','X'],['','','O'],['','','']]) => [1,0]",
    ],
    constraints: ["Board is 3x3", "Game is not yet over"],
    functionName: "minimaxTTT",
    starterCode: `function minimaxTTT(board, player) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["X", "O", "X"], ["O", "X", ""], ["", "", "O"]], "X"], expected: [2, 0], label: "X should win" },
      { input: [[["X", "", ""], ["", "O", ""], ["", "", ""]], "X"], expected: [0, 1], label: "X second move" },
      { input: [[["X", "O", "X"], ["X", "O", "O"], ["", "", ""]], "X"], expected: [2, 0], label: "X blocks and plays" },
      { input: [[["", "", ""], ["", "", ""], ["", "", ""]], "X"], expected: [0, 0], label: "empty board" },
    ],
  },
  {
    id: "gt-sprague-grundy-simple",
    title: "Sprague-Grundy for Subtraction Game",
    difficulty: "6-intermediate",
    category: "Game Theory",
    description:
      "In a subtraction game, players take turns removing stones from a pile. The allowed moves are given as an array (e.g., [1,3,4] means you can remove 1, 3, or 4 stones). The player who cannot move loses. Given pile size n and allowed moves, compute the Grundy number (nimber). Return the Grundy number.",
    examples: [
      "grundy(5, [1, 3, 4]) => 0",
      "grundy(3, [1, 3, 4]) => 2",
    ],
    constraints: ["0 <= n <= 100", "1 <= moves.length <= 10"],
    functionName: "grundy",
    starterCode: `function grundy(n, moves) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, [1, 3, 4]], expected: 0, label: "n=0, no moves" },
      { input: [1, [1, 3, 4]], expected: 1, label: "n=1" },
      { input: [5, [1, 3, 4]], expected: 0, label: "n=5" },
      { input: [3, [1, 3, 4]], expected: 2, label: "n=3" },
      { input: [7, [1, 2, 3]], expected: 1, label: "n=7, moves=[1,2,3]" },
    ],
  },
  {
    id: "gt-prisoners-iterated",
    title: "Iterated Prisoner's Dilemma Strategies",
    difficulty: "6-intermediate",
    category: "Game Theory",
    description:
      "Simulate the iterated Prisoner's Dilemma between two strategies for a given number of rounds. Strategy types: 'always_cooperate', 'always_defect', 'tit_for_tat' (cooperate first, then copy opponent's last move), 'random' (cooperate on even rounds 0-indexed, defect on odd). Scoring: both cooperate => 3 each, both defect => 1 each, one defects => 5 for defector, 0 for cooperator. Return [p1Score, p2Score].",
    examples: [
      "simulate('tit_for_tat', 'always_defect', 5) => [4, 9]",
    ],
    constraints: ["1 <= rounds <= 100"],
    functionName: "simulate",
    starterCode: `function simulate(strategy1, strategy2, rounds) {\n  // Your code here\n}`,
    testCases: [
      { input: ["always_cooperate", "always_cooperate", 3], expected: [9, 9], label: "both cooperate" },
      { input: ["always_defect", "always_defect", 3], expected: [3, 3], label: "both defect" },
      { input: ["tit_for_tat", "always_cooperate", 3], expected: [9, 9], label: "tft vs cooperate" },
      { input: ["tit_for_tat", "always_defect", 5], expected: [4, 9], label: "tft vs defect" },
    ],
  },
  {
    id: "gt-blackjack-hand",
    title: "Blackjack Hand Value",
    difficulty: "6-intermediate",
    category: "Game Theory",
    description:
      "Given a hand of cards (array of strings like '2','3',...,'10','J','Q','K','A'), calculate the best hand value. Face cards (J,Q,K) are worth 10. Aces are worth 11 unless that would bust (exceed 21), then 1. Return the best total. If over 21, return the total (bust).",
    examples: [
      "blackjackValue(['A', 'K']) => 21",
      "blackjackValue(['A', 'A', '9']) => 21",
    ],
    constraints: ["1 <= hand.length <= 11"],
    functionName: "blackjackValue",
    starterCode: `function blackjackValue(hand) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "K"]], expected: 21, label: "blackjack" },
      { input: [["A", "A", "9"]], expected: 21, label: "two aces" },
      { input: [["K", "Q", "5"]], expected: 25, label: "bust" },
      { input: [["2", "3", "4"]], expected: 9, label: "simple sum" },
      { input: [["A", "A", "A"]], expected: 13, label: "three aces" },
    ],
  },

  // ── LEVEL 7-INTERMEDIATE ───────────────────────────────
  {
    id: "gt-minesweeper-count",
    title: "Minesweeper Neighbor Counts",
    difficulty: "7-intermediate",
    category: "Game Theory",
    description:
      "Given a 2D grid where -1 represents a mine and 0 represents empty, fill in each empty cell with the count of adjacent mines (8 neighbors). Return the updated grid. Mine cells remain -1.",
    examples: [
      "minesweeperCounts([[-1,0,0],[0,0,0],[0,0,-1]]) => [[-1,1,0],[1,2,1],[0,1,-1]]",
    ],
    constraints: ["1 <= rows, cols <= 30"],
    functionName: "minesweeperCounts",
    starterCode: `function minesweeperCounts(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[-1, 0, 0], [0, 0, 0], [0, 0, -1]]],
        expected: [[-1, 1, 0], [1, 2, 1], [0, 1, -1]],
        label: "3x3 two mines",
      },
      {
        input: [[[-1, -1], [-1, -1]]],
        expected: [[-1, -1], [-1, -1]],
        label: "all mines",
      },
      {
        input: [[[0, 0], [0, 0]]],
        expected: [[0, 0], [0, 0]],
        label: "no mines",
      },
      {
        input: [[[0, -1, 0]]],
        expected: [[1, -1, 1]],
        label: "single row",
      },
    ],
  },
  {
    id: "gt-connect-four-drop",
    title: "Connect Four Drop Piece",
    difficulty: "7-intermediate",
    category: "Game Theory",
    description:
      "Given a Connect Four board (6 rows x 7 cols, 0=empty, 1=player1, 2=player2) and a column index and player number, drop the piece into that column (it falls to the lowest empty row). Return the updated board. If the column is full, return the board unchanged.",
    examples: [
      "dropPiece([[0,0,...],[0,0,...],[0,0,...],[0,0,...],[0,0,...],[0,0,...]], 3, 1)",
    ],
    constraints: ["Board is 6x7", "0 <= col <= 6", "player is 1 or 2"],
    functionName: "dropPiece",
    starterCode: `function dropPiece(board, col, player) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],
          3, 1,
        ],
        expected: [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,1,0,0,0]],
        label: "drop in empty col",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,1,0,0,0]],
          3, 2,
        ],
        expected: [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,2,0,0,0],[0,0,0,1,0,0,0]],
        label: "drop on existing piece",
      },
      {
        input: [
          [[0,0,0,1,0,0,0],[0,0,0,2,0,0,0],[0,0,0,1,0,0,0],[0,0,0,2,0,0,0],[0,0,0,1,0,0,0],[0,0,0,2,0,0,0]],
          3, 1,
        ],
        expected: [[0,0,0,1,0,0,0],[0,0,0,2,0,0,0],[0,0,0,1,0,0,0],[0,0,0,2,0,0,0],[0,0,0,1,0,0,0],[0,0,0,2,0,0,0]],
        label: "full column unchanged",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],
          0, 2,
        ],
        expected: [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[2,0,0,0,0,0,0]],
        label: "drop in col 0",
      },
    ],
  },
  {
    id: "gt-battleship-hit",
    title: "Battleship Hit Check",
    difficulty: "7-intermediate",
    category: "Game Theory",
    description:
      "Given a battleship board (2D grid, 0=water, 1=ship) and a shot coordinate [row, col], return 'hit' if there's a ship, 'miss' if water, or 'invalid' if out of bounds. Also, given a list of previous shots, return 'already shot' if already targeted.",
    examples: [
      "battleshipShot([[0,1],[0,0]], [0,1], []) => 'hit'",
    ],
    constraints: ["1 <= board size <= 10"],
    functionName: "battleshipShot",
    starterCode: `function battleshipShot(board, shot, previousShots) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1], [0, 0]], [0, 1], []], expected: "hit", label: "hit" },
      { input: [[[0, 1], [0, 0]], [1, 0], []], expected: "miss", label: "miss" },
      { input: [[[0, 1], [0, 0]], [2, 0], []], expected: "invalid", label: "out of bounds" },
      { input: [[[0, 1], [0, 0]], [0, 1], [[0, 1]]], expected: "already shot", label: "already shot" },
    ],
  },
  {
    id: "gt-twenty-one-pickup",
    title: "21 Pickup Game",
    difficulty: "7-intermediate",
    category: "Game Theory",
    description:
      "In the 21-pickup game, there are 21 sticks. Players alternate picking 1, 2, or 3 sticks. The player forced to pick the last stick loses. Given the number of sticks remaining, return the optimal number to pick (1, 2, or 3) for the current player. If no winning move exists, return 1.",
    examples: [
      "pickupStrategy(21) => 1",
      "pickupStrategy(5) => 1",
    ],
    constraints: ["1 <= sticks <= 21"],
    functionName: "pickupStrategy",
    starterCode: `function pickupStrategy(sticks) {\n  // Your code here\n}`,
    testCases: [
      { input: [21], expected: 1, label: "21 sticks" },
      { input: [5], expected: 1, label: "5 sticks => take 1" },
      { input: [2], expected: 1, label: "2 sticks => take 1" },
      { input: [3], expected: 2, label: "3 sticks => take 2" },
      { input: [4], expected: 3, label: "4 sticks => take 3" },
    ],
  },

  // ── LEVEL 8-INTERMEDIATE ───────────────────────────────
  {
    id: "gt-game-of-life-pattern",
    title: "Game of Life Pattern Detection",
    difficulty: "8-intermediate",
    category: "Game Theory",
    description:
      "Given a Game of Life grid, simulate n steps and return the resulting grid. Use standard Conway rules.",
    examples: [
      "golSimulate([[0,1,0],[0,0,1],[1,1,1],[0,0,0]], 2) => glider moved",
    ],
    constraints: ["1 <= rows, cols <= 20", "1 <= steps <= 50"],
    functionName: "golSimulate",
    starterCode: `function golSimulate(grid, steps) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 1], [1, 1]], 10],
        expected: [[1, 1], [1, 1]],
        label: "block stays stable",
      },
      {
        input: [[[0, 1, 0], [0, 1, 0], [0, 1, 0]], 1],
        expected: [[0, 0, 0], [1, 1, 1], [0, 0, 0]],
        label: "blinker step 1",
      },
      {
        input: [[[0, 1, 0], [0, 1, 0], [0, 1, 0]], 2],
        expected: [[0, 1, 0], [0, 1, 0], [0, 1, 0]],
        label: "blinker step 2 returns",
      },
      {
        input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]], 5],
        expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        label: "empty stays empty",
      },
    ],
  },
  {
    id: "gt-nim-move-suggestion",
    title: "Nim Optimal Move",
    difficulty: "8-intermediate",
    category: "Game Theory",
    description:
      "In multi-pile Nim, given pile sizes, return the optimal move as [pileIndex, removeCount] that leaves the opponent in a losing position (XOR of all piles = 0). If already in a losing position, return [0, 1]. Among multiple optimal moves, return the one with smallest pile index, then smallest remove count.",
    examples: [
      "nimMove([3, 4, 5]) => [0, 2]",
    ],
    constraints: ["1 <= piles.length <= 20", "1 <= piles[i] <= 100"],
    functionName: "nimMove",
    starterCode: `function nimMove(piles) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 4, 5]], expected: [0, 2], label: "[3,4,5] => remove 2 from pile 0" },
      { input: [[1, 1]], expected: [0, 1], label: "[1,1] => losing, return [0,1]" },
      { input: [[1, 2, 3]], expected: [0, 1], label: "[1,2,3] XOR=0, losing" },
      { input: [[5]], expected: [0, 5], label: "single pile, take all" },
    ],
  },
  {
    id: "gt-payload-strategy",
    title: "Greedy vs Patient Strategy",
    difficulty: "8-intermediate",
    category: "Game Theory",
    description:
      "Two players take turns picking numbers from either end of an array. Each player wants to maximize their own total. Simulate where player 1 uses 'greedy' strategy (always picks larger end) and player 2 also uses 'greedy'. Return [p1Score, p2Score]. Player 1 goes first.",
    examples: [
      "greedyGame([5, 3, 7, 10]) => [15, 10]",
    ],
    constraints: ["2 <= arr.length <= 100", "arr.length is even"],
    functionName: "greedyGame",
    starterCode: `function greedyGame(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 7, 10]], expected: [15, 10], label: "[5,3,7,10]" },
      { input: [[1, 2]], expected: [2, 1], label: "[1,2]" },
      { input: [[8, 15, 3, 7]], expected: [15, 18], label: "[8,15,3,7]" },
      { input: [[1, 1, 1, 1]], expected: [2, 2], label: "all equal" },
    ],
  },
  {
    id: "gt-2048-merge",
    title: "2048 Row Merge",
    difficulty: "8-intermediate",
    category: "Game Theory",
    description:
      "In the game 2048, implement merging a single row to the left. Tiles slide left, and adjacent equal tiles merge (doubling the value). Each tile can only merge once per move. 0 represents empty. Return the resulting row.",
    examples: [
      "mergeRow([2, 2, 4, 4]) => [4, 8, 0, 0]",
      "mergeRow([2, 2, 2, 2]) => [4, 4, 0, 0]",
    ],
    constraints: ["Row length is 4", "Values are 0 or powers of 2"],
    functionName: "mergeRow",
    starterCode: `function mergeRow(row) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 2, 4, 4]], expected: [4, 8, 0, 0], label: "[2,2,4,4]" },
      { input: [[2, 2, 2, 2]], expected: [4, 4, 0, 0], label: "[2,2,2,2]" },
      { input: [[0, 2, 0, 2]], expected: [4, 0, 0, 0], label: "[0,2,0,2]" },
      { input: [[4, 0, 0, 4]], expected: [8, 0, 0, 0], label: "[4,0,0,4]" },
      { input: [[2, 4, 8, 16]], expected: [2, 4, 8, 16], label: "no merge" },
    ],
  },

  // ── LEVEL 9-ADVANCED ───────────────────────────────────
  {
    id: "gt-connect-four-winner",
    title: "Connect Four Winner Check",
    difficulty: "9-advanced",
    category: "Game Theory",
    description:
      "Given a Connect Four board (6 rows x 7 cols, 0=empty, 1=player1, 2=player2), check if there's a winner. Return 1, 2, or 0 if no winner. A win is 4 in a row horizontally, vertically, or diagonally.",
    examples: [
      "connectFourWinner(board) => 1",
    ],
    constraints: ["Board is 6x7"],
    functionName: "connectFourWinner",
    starterCode: `function connectFourWinner(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[1,1,1,1,0,0,0]]],
        expected: 1,
        label: "horizontal win p1",
      },
      {
        input: [[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,2,0,0,0,0],[0,0,2,0,0,0,0],[0,0,2,0,0,0,0],[0,0,2,0,0,0,0]]],
        expected: 2,
        label: "vertical win p2",
      },
      {
        input: [[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,1,0,0,0],[0,0,1,2,0,0,0],[0,1,2,2,0,0,0],[1,2,2,1,0,0,0]]],
        expected: 1,
        label: "diagonal win p1",
      },
      {
        input: [[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]]],
        expected: 0,
        label: "no winner",
      },
    ],
  },
  {
    id: "gt-chess-knight-moves",
    title: "Chess Knight Valid Moves",
    difficulty: "9-advanced",
    category: "Game Theory",
    description:
      "Given a chess knight's position as a string (e.g. 'e4'), return an array of all valid squares the knight can move to, sorted alphabetically. The board is standard 8x8 with columns a-h and rows 1-8.",
    examples: [
      "knightMoves('e4') => ['c3','c5','d2','d6','f2','f6','g3','g5']",
    ],
    constraints: ["Input is a valid chess square"],
    functionName: "knightMoves",
    starterCode: `function knightMoves(square) {\n  // Your code here\n}`,
    testCases: [
      { input: ["e4"], expected: ["c3", "c5", "d2", "d6", "f2", "f6", "g3", "g5"], label: "e4 center" },
      { input: ["a1"], expected: ["b3", "c2"], label: "a1 corner" },
      { input: ["h8"], expected: ["f7", "g6"], label: "h8 corner" },
      { input: ["b1"], expected: ["a3", "c3", "d2"], label: "b1 edge" },
    ],
  },
  {
    id: "gt-chess-bishop-coverage",
    title: "Chess Bishop Coverage",
    difficulty: "9-advanced",
    category: "Game Theory",
    description:
      "Given a bishop's position on a standard 8x8 chess board as a string (e.g. 'd4'), return the number of squares the bishop can reach (assuming an empty board). Do not count the bishop's own square.",
    examples: [
      "bishopCoverage('d4') => 13",
    ],
    constraints: ["Input is a valid chess square"],
    functionName: "bishopCoverage",
    starterCode: `function bishopCoverage(square) {\n  // Your code here\n}`,
    testCases: [
      { input: ["d4"], expected: 13, label: "d4" },
      { input: ["a1"], expected: 7, label: "a1 corner" },
      { input: ["h1"], expected: 7, label: "h1 corner" },
      { input: ["e5"], expected: 13, label: "e5 center-ish" },
      { input: ["a4"], expected: 7, label: "a4 edge" },
    ],
  },
  {
    id: "gt-minesweeper-reveal",
    title: "Minesweeper Flood Reveal",
    difficulty: "9-advanced",
    category: "Game Theory",
    description:
      "Given a minesweeper board (2D array: -1=mine, numbers=neighbor counts already computed), a click position [row, col], and a 'revealed' grid (2D boolean), perform flood-fill reveal. If clicking a mine, return 'boom'. Otherwise, reveal the cell. If it's 0, also reveal all adjacent non-mine cells recursively (flood fill for 0s). Return the updated revealed grid.",
    examples: [
      "mineReveal(board, revealed, [0, 0])",
    ],
    constraints: ["1 <= rows, cols <= 20"],
    functionName: "mineReveal",
    starterCode: `function mineReveal(board, revealed, click) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [[0, 0, 1], [0, 1, -1], [0, 1, 1]],
          [[false, false, false], [false, false, false], [false, false, false]],
          [0, 0],
        ],
        expected: [[true, true, true], [true, true, false], [true, true, false]],
        label: "flood fill from 0",
      },
      {
        input: [
          [[0, 1, -1], [0, 1, 1], [0, 0, 0]],
          [[false, false, false], [false, false, false], [false, false, false]],
          [0, 2],
        ],
        expected: "boom",
        label: "click on mine",
      },
      {
        input: [
          [[1, 1], [1, -1]],
          [[false, false], [false, false]],
          [0, 0],
        ],
        expected: [[true, false], [false, false]],
        label: "click on number, no flood",
      },
      {
        input: [
          [[0, 0], [0, 0]],
          [[false, false], [false, false]],
          [1, 1],
        ],
        expected: [[true, true], [true, true]],
        label: "all zeros flood",
      },
    ],
  },

  // ── LEVEL 10-ADVANCED ──────────────────────────────────
  {
    id: "gt-snake-step",
    title: "Snake Game Step",
    difficulty: "10-advanced",
    category: "Game Theory",
    description:
      "Simulate one step of the snake game. Given the snake body as array of [row,col] (head first), a direction ('up','down','left','right'), the board dimensions [rows,cols], and food position [row,col] or null, return { snake: newBody, ate: boolean, alive: boolean }. The snake moves in the direction. If it eats food, it grows. If it hits a wall or itself, alive=false.",
    examples: [
      "snakeStep([[1,1],[1,0]], 'right', [5,5], [1,2]) => {snake:[[1,2],[1,1],[1,0]], ate:true, alive:true}",
    ],
    constraints: ["Board is at least 2x2"],
    functionName: "snakeStep",
    starterCode: `function snakeStep(snake, direction, boardSize, food) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 1], [1, 0]], "right", [5, 5], [1, 2]],
        expected: { snake: [[1, 2], [1, 1], [1, 0]], ate: true, alive: true },
        label: "eat food and grow",
      },
      {
        input: [[[1, 1], [1, 0]], "right", [5, 5], null],
        expected: { snake: [[1, 2], [1, 1]], ate: false, alive: true },
        label: "move without food",
      },
      {
        input: [[[0, 0], [0, 1]], "up", [5, 5], null],
        expected: { snake: [[0, 0], [0, 1]], ate: false, alive: false },
        label: "hit top wall",
      },
      {
        input: [[[1, 1], [1, 2], [2, 2], [2, 1]], "down", [5, 5], null],
        expected: { snake: [[1, 1], [1, 2], [2, 2], [2, 1]], ate: false, alive: false },
        label: "hit self",
      },
    ],
  },
  {
    id: "gt-2048-board",
    title: "2048 Full Board Move",
    difficulty: "10-advanced",
    category: "Game Theory",
    description:
      "Given a 4x4 board for the game 2048, perform a move in a given direction ('left', 'right', 'up', 'down'). All tiles slide and merge according to 2048 rules. Return the resulting board (without adding a new random tile).",
    examples: [
      "move2048([[2,2,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], 'left') => [[4,0,0,0],...]",
    ],
    constraints: ["Board is 4x4"],
    functionName: "move2048",
    starterCode: `function move2048(board, direction) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[2, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "left"],
        expected: [[4, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
        label: "merge left",
      },
      {
        input: [[[2, 0, 0, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "right"],
        expected: [[0, 0, 0, 4], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
        label: "merge right",
      },
      {
        input: [[[2, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "up"],
        expected: [[4, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
        label: "merge up",
      },
      {
        input: [[[2, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "down"],
        expected: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [4, 0, 0, 0]],
        label: "merge down",
      },
      {
        input: [[[2, 2, 2, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], "left"],
        expected: [[4, 4, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
        label: "four merge to two",
      },
    ],
  },
  {
    id: "gt-reversi-valid-moves",
    title: "Reversi Valid Moves",
    difficulty: "10-advanced",
    category: "Game Theory",
    description:
      "In Reversi (Othello), given a board (8x8, 0=empty, 1=black, 2=white) and the current player (1 or 2), return an array of valid move positions [row, col] sorted by row then col. A valid move must be on an empty cell and must flip at least one opponent piece (sandwich opponent pieces between the new piece and an existing piece of the same color).",
    examples: [
      "reversiMoves(board, 1) => [[2,3],[3,2],[4,5],[5,4]]",
    ],
    constraints: ["Board is 8x8"],
    functionName: "reversiMoves",
    starterCode: `function reversiMoves(board, player) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
            [0,0,0,2,1,0,0,0],[0,0,0,1,2,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
          ],
          1,
        ],
        expected: [[2, 3], [3, 2], [4, 5], [5, 4]],
        label: "standard start, black moves",
      },
      {
        input: [
          [
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
            [0,0,0,2,1,0,0,0],[0,0,0,1,2,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
          ],
          2,
        ],
        expected: [[2, 4], [3, 5], [4, 2], [5, 3]],
        label: "standard start, white moves",
      },
      {
        input: [
          [
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
            [0,0,0,1,1,0,0,0],[0,0,0,1,1,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
          ],
          2,
        ],
        expected: [],
        label: "no valid moves",
      },
    ],
  },
  {
    id: "gt-knight-tour-possible",
    title: "Knight Tour Reachability",
    difficulty: "10-advanced",
    category: "Game Theory",
    description:
      "Given a chess knight at position [row, col] on an NxN board (0-indexed), return the minimum number of moves to reach a target [targetRow, targetCol]. Use BFS. Return -1 if unreachable (which shouldn't happen on a standard board).",
    examples: [
      "knightDistance(8, [0,0], [7,7]) => 6",
    ],
    constraints: ["1 <= N <= 20"],
    functionName: "knightDistance",
    starterCode: `function knightDistance(n, start, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [8, [0, 0], [7, 7]], expected: 6, label: "corner to corner 8x8" },
      { input: [8, [0, 0], [1, 2]], expected: 1, label: "one move away" },
      { input: [8, [3, 3], [3, 3]], expected: 0, label: "same position" },
      { input: [5, [0, 0], [4, 4]], expected: 4, label: "5x5 board" },
    ],
  },

  // ── LEVEL 11-ADVANCED ──────────────────────────────────
  {
    id: "gt-sudoku-validator",
    title: "Sudoku Board Validator",
    difficulty: "11-advanced",
    category: "Game Theory",
    description:
      "Given a 9x9 Sudoku board (2D array, 0 = empty), check if the filled cells are valid (no duplicate 1-9 in any row, column, or 3x3 box). Return true if valid, false if there's a conflict.",
    examples: [
      "validSudoku(board) => true",
    ],
    constraints: ["Board is 9x9", "Values 0-9"],
    functionName: "validSudoku",
    starterCode: `function validSudoku(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          [5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],
          [8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],
          [0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9],
        ]],
        expected: true,
        label: "valid board",
      },
      {
        input: [[
          [5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],
          [8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],
          [0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,5],
        ]],
        expected: false,
        label: "duplicate 5 in last column",
      },
      {
        input: [[
          [0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
          [0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
          [0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
        ]],
        expected: true,
        label: "empty board is valid",
      },
      {
        input: [[
          [1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
          [0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
          [0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
        ]],
        expected: false,
        label: "duplicate in row",
      },
    ],
  },
  {
    id: "gt-chess-check-detection",
    title: "Chess Check Detection",
    difficulty: "11-advanced",
    category: "Game Theory",
    description:
      "Given a simplified chess board (8x8, pieces as strings: 'K'=white king, 'k'=black king, 'R'=white rook, 'r'=black rook, 'B'=white bishop, 'b'=black bishop, 'N'=white knight, 'n'=black knight, 'Q'=white queen, 'q'=black queen, '.'=empty), determine if the white king ('K') is in check. Return true if in check.",
    examples: [
      "isInCheck(board) => true",
    ],
    constraints: ["Board is 8x8", "Exactly one 'K' on the board"],
    functionName: "isInCheck",
    starterCode: `function isInCheck(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],["K",".",".",".","r",".",".","."]]],
        expected: true,
        label: "rook checks king on same row",
      },
      {
        input: [[
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".","n",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","K"]]],
        expected: false,
        label: "knight not attacking king",
      },
      {
        input: [[
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".","b",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","K"]]],
        expected: false,
        label: "bishop not on diagonal of king",
      },
      {
        input: [[
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],[".",".",".",".",".",".","n","."],[".",".",".",".",".",".",".","."],[".",".",".",".","K",".",".","."]]],
        expected: true,
        label: "knight checks king",
      },
    ],
  },
  {
    id: "gt-game-tree-eval",
    title: "Simple Game Tree Evaluation",
    difficulty: "11-advanced",
    category: "Game Theory",
    description:
      "Given a game tree as a nested array (leaves are numbers, internal nodes are arrays of children), evaluate the tree using minimax. The root is a maximizing node, alternating min/max at each level. Return the value of the root.",
    examples: [
      "evalGameTree([[3, 5], [6, 9]]) => 5",
      "evalGameTree([[[3, 12], [8, 2]], [[14, 5], [2, 7]]]) => 5",
    ],
    constraints: ["Tree depth <= 10", "Leaf values are integers"],
    functionName: "evalGameTree",
    starterCode: `function evalGameTree(tree) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[3, 5], [6, 9]]], expected: 5, label: "depth 2" },
      { input: [[[[3, 12], [8, 2]], [[14, 5], [2, 7]]]], expected: 5, label: "depth 3" },
      { input: [5], expected: 5, label: "single leaf" },
      { input: [[[1, 2], [3, 4]]], expected: 2, label: "simple max of mins" },
    ],
  },
  {
    id: "gt-dots-boxes-score",
    title: "Dots and Boxes Scoring",
    difficulty: "11-advanced",
    category: "Game Theory",
    description:
      "In Dots and Boxes on an MxN grid of dots, given a list of drawn lines as {type:'h'|'v', row:number, col:number}, count how many 1x1 boxes are completed. A box at position (r,c) is complete when all 4 sides are drawn: top h(r,c), bottom h(r+1,c), left v(r,c), right v(r,c+1).",
    examples: [
      "countBoxes(2, 2, [{type:'h',row:0,col:0},{type:'h',row:1,col:0},{type:'v',row:0,col:0},{type:'v',row:0,col:1}]) => 1",
    ],
    constraints: ["2 <= m, n <= 10"],
    functionName: "countBoxes",
    starterCode: `function countBoxes(m, n, lines) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, 2, [
          { type: "h", row: 0, col: 0 }, { type: "h", row: 1, col: 0 },
          { type: "v", row: 0, col: 0 }, { type: "v", row: 0, col: 1 },
        ]],
        expected: 1,
        label: "one box complete",
      },
      {
        input: [2, 2, [
          { type: "h", row: 0, col: 0 }, { type: "h", row: 1, col: 0 },
          { type: "v", row: 0, col: 0 },
        ]],
        expected: 0,
        label: "three sides, no box",
      },
      {
        input: [2, 2, []],
        expected: 0,
        label: "no lines",
      },
      {
        input: [3, 3, [
          { type: "h", row: 0, col: 0 }, { type: "h", row: 1, col: 0 },
          { type: "v", row: 0, col: 0 }, { type: "v", row: 0, col: 1 },
          { type: "h", row: 0, col: 1 }, { type: "h", row: 1, col: 1 },
          { type: "v", row: 0, col: 2 },
        ]],
        expected: 2,
        label: "two boxes in a row",
      },
    ],
  },

  // ── LEVEL 12-ADVANCED ──────────────────────────────────
  {
    id: "gt-coin-game-optimal",
    title: "Optimal Coin Game",
    difficulty: "12-advanced",
    category: "Game Theory",
    description:
      "Two players take turns picking coins from either end of an array. Both play optimally to maximize their own score. Return the maximum score player 1 can achieve. Use dynamic programming.",
    examples: [
      "optimalCoinGame([5, 3, 7, 10]) => 15",
      "optimalCoinGame([8, 15, 3, 7]) => 22",
    ],
    constraints: ["2 <= arr.length <= 100", "arr.length is even"],
    functionName: "optimalCoinGame",
    starterCode: `function optimalCoinGame(coins) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 7, 10]], expected: 15, label: "[5,3,7,10]" },
      { input: [[8, 15, 3, 7]], expected: 22, label: "[8,15,3,7]" },
      { input: [[1, 2]], expected: 2, label: "[1,2]" },
      { input: [[20, 30, 2, 2, 2, 10]], expected: 42, label: "6 coins" },
    ],
  },
  {
    id: "gt-stone-game",
    title: "Stone Game (Piles)",
    difficulty: "12-advanced",
    category: "Game Theory",
    description:
      "Alice and Bob take turns picking from piles of stones. Each pile has a value. They can pick from either end. Alice goes first. Both play optimally. Return true if Alice can win (score strictly more than Bob). Total stones is odd so no ties.",
    examples: [
      "stoneGame([5, 3, 4, 5]) => true",
    ],
    constraints: ["2 <= piles.length <= 100", "piles.length is even", "sum is odd"],
    functionName: "stoneGame",
    starterCode: `function stoneGame(piles) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 4, 5]], expected: true, label: "[5,3,4,5]" },
      { input: [[3, 7, 2, 3]], expected: true, label: "[3,7,2,3]" },
      { input: [[1, 2]], expected: true, label: "[1,2]" },
      { input: [[1, 100, 1, 100]], expected: true, label: "large values" },
    ],
  },
  {
    id: "gt-minimax-nim",
    title: "Minimax for Custom Nim",
    difficulty: "12-advanced",
    category: "Game Theory",
    description:
      "In a custom Nim game, a player can take 1 to maxTake stones from a pile of n stones. The player who takes the last stone wins. Using minimax (with memoization), return true if the first player can win with optimal play.",
    examples: [
      "minimaxNim(7, 3) => true",
      "minimaxNim(4, 3) => false",
    ],
    constraints: ["1 <= n <= 1000", "1 <= maxTake <= 10"],
    functionName: "minimaxNim",
    starterCode: `function minimaxNim(n, maxTake) {\n  // Your code here\n}`,
    testCases: [
      { input: [7, 3], expected: true, label: "n=7, maxTake=3" },
      { input: [4, 3], expected: false, label: "n=4, maxTake=3" },
      { input: [1, 5], expected: true, label: "n=1, maxTake=5" },
      { input: [10, 3], expected: true, label: "n=10, maxTake=3" },
      { input: [8, 3], expected: false, label: "n=8, maxTake=3" },
    ],
  },
  {
    id: "gt-maze-solver",
    title: "Maze Solver (BFS)",
    difficulty: "12-advanced",
    category: "Game Theory",
    description:
      "Given a 2D maze (0=path, 1=wall), find the shortest path from top-left (0,0) to bottom-right (rows-1, cols-1). Return the path length (number of cells including start and end). If no path exists, return -1.",
    examples: [
      "solveMaze([[0,0,1],[1,0,1],[1,0,0]]) => 5",
    ],
    constraints: ["1 <= rows, cols <= 50"],
    functionName: "solveMaze",
    starterCode: `function solveMaze(maze) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 1], [1, 0, 1], [1, 0, 0]]], expected: 5, label: "3x3 maze" },
      { input: [[[0, 1], [1, 0]]], expected: -1, label: "no path" },
      { input: [[[0]]], expected: 1, label: "1x1" },
      { input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]], expected: 5, label: "open 3x3" },
    ],
  },

  // ── LEVEL 13-EXPERT ────────────────────────────────────
  {
    id: "gt-alpha-beta",
    title: "Minimax with Alpha-Beta Pruning",
    difficulty: "13-expert",
    category: "Game Theory",
    description:
      "Evaluate a game tree (nested arrays, leaves are numbers) using minimax with alpha-beta pruning. Root is maximizer. Return [value, nodesEvaluated] where nodesEvaluated counts only leaf nodes visited.",
    examples: [
      "alphaBeta([[3, 5], [6, 9]]) => [5, 4]",
    ],
    constraints: ["Tree depth <= 10"],
    functionName: "alphaBeta",
    starterCode: `function alphaBeta(tree) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[3, 5], [6, 9]]], expected: [5, 4], label: "depth 2, no pruning" },
      { input: [[[[3, 12], [8, 2]], [[14, 5], [2, 7]]]], expected: [5, 6], label: "depth 3, some pruning" },
      { input: [7], expected: [7, 1], label: "single leaf" },
      { input: [[[10, 5], [7, 3]]], expected: [5, 3], label: "pruning occurs" },
    ],
  },
  {
    id: "gt-gomoku-check",
    title: "Gomoku (Five in a Row) Check",
    difficulty: "13-expert",
    category: "Game Theory",
    description:
      "Given a 15x15 Gomoku board (0=empty, 1=black, 2=white), check if there is exactly five in a row (not more) for either player horizontally, vertically, or diagonally. Return the winner (1 or 2), or 0 if no winner.",
    examples: [
      "gomokuWinner(board) => 1",
    ],
    constraints: ["Board is 15x15"],
    functionName: "gomokuWinner",
    starterCode: `function gomokuWinner(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [(() => { const b = Array.from({length:15}, () => Array(15).fill(0)); b[7][3]=1;b[7][4]=1;b[7][5]=1;b[7][6]=1;b[7][7]=1; return b; })()],
        expected: 1,
        label: "black horizontal 5",
      },
      {
        input: [(() => { const b = Array.from({length:15}, () => Array(15).fill(0)); b[0][0]=2;b[1][0]=2;b[2][0]=2;b[3][0]=2;b[4][0]=2; return b; })()],
        expected: 2,
        label: "white vertical 5",
      },
      {
        input: [Array.from({length:15}, () => Array(15).fill(0))],
        expected: 0,
        label: "empty board",
      },
      {
        input: [(() => { const b = Array.from({length:15}, () => Array(15).fill(0)); b[0][0]=1;b[1][1]=1;b[2][2]=1;b[3][3]=1;b[4][4]=1; return b; })()],
        expected: 1,
        label: "black diagonal 5",
      },
    ],
  },
  {
    id: "gt-hex-winner",
    title: "Hex Game Winner Detection",
    difficulty: "13-expert",
    category: "Game Theory",
    description:
      "In the game of Hex on an NxN board, player 1 (value 1) tries to connect left to right, player 2 (value 2) tries to connect top to bottom. 0 is empty. Given a board state, return the winner (1 or 2) or 0 if no winner. Use flood fill / BFS.",
    examples: [
      "hexWinner([[1,0],[1,0]]) => 1",
    ],
    constraints: ["2 <= N <= 11"],
    functionName: "hexWinner",
    starterCode: `function hexWinner(board) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0], [1, 0]]], expected: 1, label: "2x2 p1 left-right" },
      { input: [[[2, 2], [0, 0]]], expected: 2, label: "2x2 p2 top-bottom" },
      { input: [[[1, 2], [2, 1]]], expected: 0, label: "2x2 no winner" },
      {
        input: [[[1, 2, 0], [0, 1, 2], [0, 0, 1]]],
        expected: 1,
        label: "3x3 diagonal p1 wins",
      },
    ],
  },
  {
    id: "gt-go-capture",
    title: "Go Capture Detection",
    difficulty: "13-expert",
    category: "Game Theory",
    description:
      "In the game of Go, a group of stones is captured when it has no liberties (no adjacent empty cells). Given a board (0=empty, 1=black, 2=white) and a position [row,col], determine if the group at that position has any liberties. Return true if the group is alive (has liberties), false if it's captured. If the cell is empty, return true.",
    examples: [
      "hasLiberties([[0,1,0],[1,2,1],[0,1,0]], [1,1]) => false",
    ],
    constraints: ["1 <= board size <= 19"],
    functionName: "hasLiberties",
    starterCode: `function hasLiberties(board, pos) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 1, 0], [1, 2, 1], [0, 1, 0]], [1, 1]],
        expected: false,
        label: "surrounded white stone",
      },
      {
        input: [[[0, 1, 0], [1, 2, 0], [0, 1, 0]], [1, 1]],
        expected: true,
        label: "white stone with liberty",
      },
      {
        input: [[[1, 1, 0], [1, 0, 0], [0, 0, 0]], [0, 0]],
        expected: true,
        label: "black group with liberties",
      },
      {
        input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]], [1, 1]],
        expected: true,
        label: "empty cell",
      },
    ],
  },

  // ── LEVEL 14-EXPERT ────────────────────────────────────
  {
    id: "gt-poker-hand-rank",
    title: "Poker Hand Ranker",
    difficulty: "14-expert",
    category: "Game Theory",
    description:
      "Given a poker hand of 5 cards (each as a string like '2H', '10S', 'AD', 'KC' where suits are H,D,C,S and values are 2-10,J,Q,K,A), return the hand rank as a string: 'royal flush', 'straight flush', 'four of a kind', 'full house', 'flush', 'straight', 'three of a kind', 'two pair', 'pair', or 'high card'.",
    examples: [
      "pokerRank(['10H','JH','QH','KH','AH']) => 'royal flush'",
      "pokerRank(['2H','2D','2S','3H','3D']) => 'full house'",
    ],
    constraints: ["Hand always has exactly 5 cards"],
    functionName: "pokerRank",
    starterCode: `function pokerRank(hand) {\n  // Your code here\n}`,
    testCases: [
      { input: [["10H", "JH", "QH", "KH", "AH"]], expected: "royal flush", label: "royal flush" },
      { input: [["5H", "6H", "7H", "8H", "9H"]], expected: "straight flush", label: "straight flush" },
      { input: [["2H", "2D", "2S", "2C", "5H"]], expected: "four of a kind", label: "four of a kind" },
      { input: [["2H", "2D", "2S", "3H", "3D"]], expected: "full house", label: "full house" },
      { input: [["2H", "5H", "8H", "JH", "AH"]], expected: "flush", label: "flush" },
      { input: [["5H", "6D", "7S", "8C", "9H"]], expected: "straight", label: "straight" },
    ],
  },
  {
    id: "gt-chess-legal-moves",
    title: "Chess Piece Legal Moves",
    difficulty: "14-expert",
    category: "Game Theory",
    description:
      "Given a simplified chess board (8x8, pieces as letters, '.'=empty), a piece position [row,col], return all legal destination squares [row,col] for that piece, sorted by row then col. Handle rook, bishop, queen, knight, and king moves. Pieces cannot pass through other pieces (except knight). Pieces can capture opponent pieces (lowercase=black, uppercase=white).",
    examples: [
      "legalMoves(board, [0, 0]) => [[0,1],[0,2],...]",
    ],
    constraints: ["Board is 8x8"],
    functionName: "legalMoves",
    starterCode: `function legalMoves(board, pos) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            ["R",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]], [0, 0]],
        expected: [[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]],
        label: "rook on empty board",
      },
      {
        input: [
          [
            ["N",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]], [0, 0]],
        expected: [[1,2],[2,1]],
        label: "knight in corner",
      },
      {
        input: [
          [
            ["K",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]], [0, 0]],
        expected: [[0,1],[1,0],[1,1]],
        label: "king in corner",
      },
      {
        input: [
          [
            ["R","P",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]], [0, 0]],
        expected: [[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]],
        label: "rook blocked by own piece",
      },
    ],
  },
  {
    id: "gt-game-nim-sprague",
    title: "Sprague-Grundy for Combined Games",
    difficulty: "14-expert",
    category: "Game Theory",
    description:
      "Given multiple independent subtraction games (each game has a pile size and its own allowed moves array), compute the overall Grundy value by XOR-ing individual Grundy values. Return true if the first player wins (XOR != 0).",
    examples: [
      "combinedGrundy([[5, [1,3,4]], [3, [1,2]]]) => true",
    ],
    constraints: ["1 <= games.length <= 10", "0 <= pileSize <= 100"],
    functionName: "combinedGrundy",
    starterCode: `function combinedGrundy(games) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[[5, [1, 3, 4]], [3, [1, 2]]]]], expected: true, label: "two games, p1 wins" },
      { input: [[[[0, [1, 2]], [0, [1, 3]]]]], expected: false, label: "both empty, p1 loses" },
      { input: [[[[3, [1, 2, 3]]]]], expected: true, label: "single game, n=3" },
      { input: [[[[4, [1, 2, 3]], [4, [1, 2, 3]]]]], expected: false, label: "identical games XOR=0" },
    ],
  },
  {
    id: "gt-checkers-moves",
    title: "Checkers Valid Moves",
    difficulty: "14-expert",
    category: "Game Theory",
    description:
      "On an 8x8 checkers board (0=empty, 1=red, 2=black, 3=red king, 4=black king), given a piece position [row,col], return all valid moves as arrays of [destRow, destCol]. Red moves down (increasing row), black moves up. Kings move both directions. Include single diagonal moves and jumps over opponent pieces. Sort by row then col.",
    examples: [
      "checkersMoves(board, [2, 1]) => [[3, 0], [3, 2]]",
    ],
    constraints: ["Board is 8x8"],
    functionName: "checkersMoves",
    starterCode: `function checkersMoves(board, pos) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
          ],
          [2, 1],
        ],
        expected: [[3, 0], [3, 2]],
        label: "red piece normal moves",
      },
      {
        input: [
          [
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0],
            [2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
          ],
          [2, 1],
        ],
        expected: [[3, 2], [4, 3]],
        label: "red can jump black but not move onto it, plus normal move right",
      },
      {
        input: [
          [
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,3,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
            [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],
          ],
          [2, 1],
        ],
        expected: [[1, 0], [1, 2], [3, 0], [3, 2]],
        label: "king moves all diagonals",
      },
    ],
  },

  // ── LEVEL 15-EXPERT ────────────────────────────────────
  {
    id: "gt-poker-hand-compare",
    title: "Poker Hand Comparison",
    difficulty: "15-expert",
    category: "Game Theory",
    description:
      "Given two poker hands (each 5 cards like '2H','AS'), return 1 if hand1 wins, 2 if hand2 wins, 0 if tie. Compare by rank (royal flush > straight flush > four of a kind > full house > flush > straight > three of a kind > two pair > pair > high card). For same rank, compare by highest relevant cards.",
    examples: [
      "compareHands(['AH','KH','QH','JH','10H'], ['KS','KD','KC','KH','2S']) => 1",
    ],
    constraints: ["Each hand has 5 cards"],
    functionName: "compareHands",
    starterCode: `function compareHands(hand1, hand2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["AH", "KH", "QH", "JH", "10H"], ["KS", "KD", "KC", "KH", "2S"]],
        expected: 1,
        label: "royal flush vs four of a kind",
      },
      {
        input: [["2H", "3H", "4H", "5H", "6H"], ["AS", "KS", "QS", "JS", "9S"]],
        expected: 1,
        label: "straight flush vs flush",
      },
      {
        input: [["AH", "AD", "AS", "KH", "KD"], ["KS", "KC", "KD", "QH", "QD"]],
        expected: 1,
        label: "full house A vs full house K",
      },
      {
        input: [["2H", "3D", "5S", "7C", "9H"], ["2D", "3S", "5C", "7H", "9D"]],
        expected: 0,
        label: "tie",
      },
    ],
  },
  {
    id: "gt-optimal-bst",
    title: "Optimal Strategy for Matrix Game",
    difficulty: "15-expert",
    category: "Game Theory",
    description:
      "Given a 2-player zero-sum game as a payoff matrix (rows = player 1 strategies, columns = player 2 strategies), find Player 1's maximin strategy: the row that maximizes the minimum payoff. Return the row index (0-based). If tied, return the smallest index.",
    examples: [
      "maximin([[3,2],[1,4]]) => 0",
    ],
    constraints: ["1 <= rows, cols <= 20"],
    functionName: "maximin",
    starterCode: `function maximin(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[3, 2], [1, 4]]], expected: 0, label: "2x2 matrix" },
      { input: [[[1, 5, 3], [4, 2, 6], [3, 3, 3]]], expected: 2, label: "3x3 matrix" },
      { input: [[[10]]], expected: 0, label: "1x1 matrix" },
      { input: [[[1, 2], [2, 1]]], expected: 0, label: "symmetric" },
    ],
  },
  {
    id: "gt-connect-four-ai",
    title: "Connect Four AI Move",
    difficulty: "15-expert",
    category: "Game Theory",
    description:
      "Given a Connect Four board (6x7) and the AI player number (1 or 2), determine the best column to drop a piece. Priorities: 1) Win immediately, 2) Block opponent's immediate win, 3) Center column preference (column 3, then 2/4, then 1/5, then 0/6). Return the column number.",
    examples: [
      "connectFourAI(board, 1) => 3",
    ],
    constraints: ["Board is 6x7"],
    functionName: "connectFourAI",
    starterCode: `function connectFourAI(board, player) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],
          1,
        ],
        expected: 3,
        label: "empty board, play center",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[1,1,1,0,0,0,0]],
          1,
        ],
        expected: 3,
        label: "win by completing 4",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[2,2,2,0,0,0,0]],
          1,
        ],
        expected: 3,
        label: "block opponent win",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,1,0,0,0,0]],
          1,
        ],
        expected: 3,
        label: "prefer center",
      },
    ],
  },
  {
    id: "gt-stratego-reveal",
    title: "Stratego Attack Resolution",
    difficulty: "15-expert",
    category: "Game Theory",
    description:
      "In Stratego, when two pieces battle, the higher-ranked piece wins (lower number = higher rank). Special rules: Spy (rank 10) defeats Marshal (rank 1) when attacking, Miner (rank 8) defeats Bomb (rank 0), and equal ranks destroy each other. Given attacker rank and defender rank, return 'attacker', 'defender', or 'both' (both destroyed).",
    examples: [
      "strategoAttack(3, 5) => 'attacker'",
      "strategoAttack(10, 1) => 'attacker'",
    ],
    constraints: ["Ranks: 0 (bomb), 1-10 (1=Marshal, 10=Spy)"],
    functionName: "strategoAttack",
    starterCode: `function strategoAttack(attackerRank, defenderRank) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 5], expected: "attacker", label: "lower rank wins" },
      { input: [5, 3], expected: "defender", label: "defender has lower rank" },
      { input: [4, 4], expected: "both", label: "equal ranks" },
      { input: [10, 1], expected: "attacker", label: "spy defeats marshal" },
      { input: [8, 0], expected: "attacker", label: "miner defeats bomb" },
      { input: [3, 0], expected: "defender", label: "non-miner vs bomb" },
    ],
  },

  // ── LEVEL 16-EXPERT ────────────────────────────────────
  {
    id: "gt-stone-game-ii",
    title: "Stone Game II",
    difficulty: "16-expert",
    category: "Game Theory",
    description:
      "Alice and Bob play a stone game. Piles of stones are in a row. On each turn, the current player can take stones from the first 1 to 2*M piles (initially M=1). After taking X piles, M becomes max(M, X). Both play optimally. Return the maximum stones Alice can get.",
    examples: [
      "stoneGameII([2,7,9,4,4]) => 10",
    ],
    constraints: ["1 <= piles.length <= 50"],
    functionName: "stoneGameII",
    starterCode: `function stoneGameII(piles) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 7, 9, 4, 4]], expected: 10, label: "[2,7,9,4,4]" },
      { input: [[1, 2, 3, 4, 5, 100]], expected: 104, label: "big last pile" },
      { input: [[1]], expected: 1, label: "single pile" },
      { input: [[1, 1, 1, 1]], expected: 2, label: "all ones" },
    ],
  },
  {
    id: "gt-bridge-trick-count",
    title: "Bridge Trick Counting",
    difficulty: "16-expert",
    category: "Game Theory",
    description:
      "In Bridge, given a hand of 13 cards (e.g. 'AH','KS'), count the High Card Points (HCP): A=4, K=3, Q=2, J=1, others=0. Also count distribution points: void suit=3, singleton=2, doubleton=1. Return { hcp: number, dist: number, total: number }.",
    examples: [
      "bridgePoints(['AH','KH','QH','JH','10H','AS','KS','QS','JS','10S','AD','KD','QD']) => {hcp:37, dist:2, total:39}",
    ],
    constraints: ["Hand has exactly 13 cards"],
    functionName: "bridgePoints",
    starterCode: `function bridgePoints(hand) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["AH", "KH", "QH", "JH", "10H", "AS", "KS", "QS", "2S", "AD", "KD", "2C", "3C"]],
        expected: { hcp: 30, dist: 1, total: 31 },
        label: "strong hand",
      },
      {
        input: [["2H", "3H", "4H", "5H", "6H", "7H", "8H", "9H", "10H", "2S", "3S", "4S", "5S"]],
        expected: { hcp: 0, dist: 6, total: 6 },
        label: "no honors, void+doubleton",
      },
      {
        input: [["AH", "KH", "QH", "JH", "AS", "KS", "QS", "JS", "AD", "KD", "QD", "JD", "AC"]],
        expected: { hcp: 40, dist: 2, total: 42 },
        label: "max HCP hand",
      },
      {
        input: [["2H", "3H", "4H", "2S", "3S", "4S", "2D", "3D", "4D", "2C", "3C", "4C", "5C"]],
        expected: { hcp: 0, dist: 0, total: 0 },
        label: "balanced no honors",
      },
    ],
  },
  {
    id: "gt-minimax-connect4",
    title: "Connect Four Minimax (Depth Limited)",
    difficulty: "16-expert",
    category: "Game Theory",
    description:
      "Given a Connect Four board (6x7) and a player, use minimax with a depth limit of 4 to find the best column. Evaluation: win=1000, loss=-1000, else count open 3-in-a-rows for each player. Return the best column.",
    examples: [
      "minimaxC4(board, 1, 4) => 3",
    ],
    constraints: ["Board is 6x7", "depth <= 6"],
    functionName: "minimaxC4",
    starterCode: `function minimaxC4(board, player, depth) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]],
          1, 4,
        ],
        expected: 3,
        label: "empty board, play center",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[1,1,1,0,0,0,0]],
          1, 4,
        ],
        expected: 3,
        label: "win immediately",
      },
      {
        input: [
          [[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[2,2,2,0,0,0,0]],
          1, 4,
        ],
        expected: 3,
        label: "block opponent",
      },
    ],
  },
  {
    id: "gt-auction-game",
    title: "Second-Price Auction (Vickrey)",
    difficulty: "16-expert",
    category: "Game Theory",
    description:
      "In a Vickrey (second-price sealed-bid) auction, the highest bidder wins but pays the second-highest bid. Given an array of bids [bidderId, amount], return { winner: bidderId, price: secondHighestBid }. If tie for highest, the first bidder (by array order) wins.",
    examples: [
      "vickreyAuction([[1,100],[2,150],[3,120]]) => {winner:2, price:120}",
    ],
    constraints: ["2 <= bids.length <= 100"],
    functionName: "vickreyAuction",
    starterCode: `function vickreyAuction(bids) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 100], [2, 150], [3, 120]]], expected: { winner: 2, price: 120 }, label: "basic auction" },
      { input: [[[1, 50], [2, 50]]], expected: { winner: 1, price: 50 }, label: "tie goes to first" },
      { input: [[[1, 200], [2, 100]]], expected: { winner: 1, price: 100 }, label: "two bidders" },
      { input: [[[1, 10], [2, 20], [3, 30], [4, 25]]], expected: { winner: 3, price: 25 }, label: "four bidders" },
    ],
  },

  // ── LEVEL 17-MASTER ────────────────────────────────────
  {
    id: "gt-chess-evaluate",
    title: "Chess Position Evaluator",
    difficulty: "17-master",
    category: "Game Theory",
    description:
      "Given a chess board (8x8), evaluate the position numerically. Use standard piece values: P/p=1, N/n=3, B/b=3, R/r=5, Q/q=9, K/k=0 (infinite, but 0 for counting). Add bonuses: +0.5 for each piece in the center 4 squares (d4,d5,e4,e5), +0.3 for each piece in the extended center (c3-f6). Positive = white advantage. Return the evaluation rounded to 1 decimal place.",
    examples: [
      "evaluatePosition(startingBoard) => 0.0",
    ],
    constraints: ["Board is 8x8", "Uppercase=white, lowercase=black"],
    functionName: "evaluatePosition",
    starterCode: `function evaluatePosition(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          ["r","n","b","q","k","b","n","r"],
          ["p","p","p","p","p","p","p","p"],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          ["P","P","P","P","P","P","P","P"],
          ["R","N","B","Q","K","B","N","R"],
        ]],
        expected: 0.0,
        label: "starting position",
      },
      {
        input: [[
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          ["Q",".",".",".",".",".",".","."]]],
        expected: 9.0,
        label: "lone white queen",
      },
      {
        input: [[
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".","N",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
        ]],
        expected: 3.5,
        label: "knight in center",
      },
      {
        input: [[
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".","n",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".","."],
        ]],
        expected: -3.5,
        label: "black knight in center",
      },
    ],
  },
  {
    id: "gt-monte-carlo-sim",
    title: "Monte Carlo Coin Game Estimator",
    difficulty: "17-master",
    category: "Game Theory",
    description:
      "Estimate the probability that a player wins a simple coin game using a deterministic simulation. In the game, each player starts with the same amount of coins. They flip coins (using a seed-based sequence), and if heads the current player gives 1 coin to the other. A player with 0 coins loses. Given starting coins, a sequence of flips ('H' or 'T'), return the winner (1 or 2) or 0 if game isn't over after all flips. Player 1 flips on even indices (0-indexed), player 2 on odd.",
    examples: [
      "coinGame(3, ['H','T','H','H','T','T']) => 0",
    ],
    constraints: ["1 <= startCoins <= 100", "1 <= flips.length <= 1000"],
    functionName: "coinGame",
    starterCode: `function coinGame(startCoins, flips) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [1, ["H", "H"]],
        expected: 2,
        label: "quick win for p2",
      },
      {
        input: [2, ["T", "T", "T", "T"]],
        expected: 0,
        label: "tails do nothing, no winner",
      },
      {
        input: [1, ["T", "H"]],
        expected: 1,
        label: "p2 gives to p1, then p1 safe",
      },
      {
        input: [1, ["H"]],
        expected: 2,
        label: "p1 gives away last coin",
      },
    ],
  },
  {
    id: "gt-game-transposition",
    title: "Game Tree with Transposition Table",
    difficulty: "17-master",
    category: "Game Theory",
    description:
      "Evaluate a Nim-like game (take 1-3 from pile of n, last stone wins) using minimax with a transposition table. Return both the game value (true if first player wins) and the number of unique states computed (entries in transposition table).",
    examples: [
      "nimTransposition(7) => { wins: true, states: 8 }",
    ],
    constraints: ["0 <= n <= 100"],
    functionName: "nimTransposition",
    starterCode: `function nimTransposition(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: { wins: false, states: 1 }, label: "n=0" },
      { input: [1], expected: { wins: true, states: 2 }, label: "n=1" },
      { input: [4], expected: { wins: false, states: 5 }, label: "n=4" },
      { input: [7], expected: { wins: true, states: 8 }, label: "n=7" },
      { input: [10], expected: { wins: true, states: 11 }, label: "n=10" },
    ],
  },
  {
    id: "gt-voting-power",
    title: "Banzhaf Power Index",
    difficulty: "17-master",
    category: "Game Theory",
    description:
      "In a weighted voting game, each voter has a weight and a quota is needed to pass. Calculate the Banzhaf power index for each voter. The power index for voter i = (number of winning coalitions where i is critical) / (total critical voter instances across all voters). A voter is critical if removing them from a winning coalition makes it losing. Return an array of power values rounded to 4 decimal places.",
    examples: [
      "banzhaf([3, 2, 1], 4) => [0.6, 0.2, 0.2]",
    ],
    constraints: ["1 <= voters <= 15", "quota > 0"],
    functionName: "banzhaf",
    starterCode: `function banzhaf(weights, quota) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 1], 4], expected: [0.6, 0.2, 0.2], label: "[3,2,1] quota 4" },
      { input: [[1, 1, 1], 2], expected: [0.3333, 0.3333, 0.3333], label: "equal weights" },
      { input: [[5, 1, 1, 1], 5], expected: [1.0, 0.0, 0.0, 0.0], label: "dictator" },
      { input: [[3, 2, 2], 4], expected: [0.6, 0.2, 0.2], label: "[3,2,2] quota 4" },
    ],
  },

  // ── LEVEL 18-MASTER ────────────────────────────────────
  {
    id: "gt-nash-equilibrium-2x2",
    title: "Nash Equilibrium Finder (2x2)",
    difficulty: "18-master",
    category: "Game Theory",
    description:
      "Given a 2x2 game matrix where each cell is [p1Payoff, p2Payoff], find all pure strategy Nash equilibria. A cell (i,j) is a Nash equilibrium if player 1 has no incentive to switch rows (given column j) and player 2 has no incentive to switch columns (given row i). Return array of [row, col] pairs sorted.",
    examples: [
      "nashEquilibria([[[3,3],[0,5]],[[5,0],[1,1]]]) => [[1,1]]",
    ],
    constraints: ["Matrix is 2x2"],
    functionName: "nashEquilibria",
    starterCode: `function nashEquilibria(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[[3, 3], [0, 5]], [[5, 0], [1, 1]]]],
        expected: [[1, 1]],
        label: "prisoner's dilemma",
      },
      {
        input: [[[[2, 1], [0, 0]], [[0, 0], [1, 2]]]],
        expected: [[0, 0], [1, 1]],
        label: "battle of sexes",
      },
      {
        input: [[[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]]],
        expected: [],
        label: "matching pennies (no pure NE)",
      },
      {
        input: [[[[3, 3], [3, 3]], [[3, 3], [3, 3]]]],
        expected: [[0, 0], [0, 1], [1, 0], [1, 1]],
        label: "all cells are NE",
      },
    ],
  },
  {
    id: "gt-poker-equity",
    title: "Poker Preflop Equity (Simplified)",
    difficulty: "18-master",
    category: "Game Theory",
    description:
      "Given two poker hole cards for two players (e.g., ['AH','AS'] vs ['KD','KC']), and a board of 5 community cards, determine the winner of the hand. Evaluate the best 5-card hand from 7 cards. Return 1 if player 1 wins, 2 if player 2 wins, 0 if tie.",
    examples: [
      "pokerShowdown(['AH','AS'], ['KD','KC'], ['2H','5D','8C','JS','QH']) => 1",
    ],
    constraints: ["Each player has 2 cards", "Board has 5 cards"],
    functionName: "pokerShowdown",
    starterCode: `function pokerShowdown(hand1, hand2, board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["AH", "AS"], ["KD", "KC"], ["2H", "5D", "8C", "JS", "QH"]],
        expected: 1,
        label: "pair of aces vs kings",
      },
      {
        input: [["AH", "KH"], ["2D", "7S"], ["3H", "4H", "5H", "9C", "QD"]],
        expected: 1,
        label: "flush vs nothing",
      },
      {
        input: [["2H", "3D"], ["2D", "3H"], ["AH", "KS", "QC", "JD", "10H"]],
        expected: 0,
        label: "same hand, tie",
      },
      {
        input: [["10H", "JH"], ["AS", "AD"], ["QH", "KH", "AH", "2C", "3D"]],
        expected: 1,
        label: "royal flush vs three of a kind",
      },
    ],
  },
  {
    id: "gt-shapley-value",
    title: "Shapley Value Calculator",
    difficulty: "18-master",
    category: "Game Theory",
    description:
      "Compute the Shapley value for each player in a cooperative game. Given N players and a value function v (as a map from sorted coalition string to value, e.g., '12' => 5 means coalition of players 1,2 has value 5), compute each player's Shapley value. Return an array of values rounded to 4 decimal places.",
    examples: [
      "shapley(2, {'': 0, '1': 5, '2': 3, '12': 10}) => [6, 4]",
    ],
    constraints: ["1 <= N <= 5"],
    functionName: "shapley",
    starterCode: `function shapley(n, v) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, { "": 0, "1": 5, "2": 3, "12": 10 }],
        expected: [6, 4],
        label: "2 players",
      },
      {
        input: [2, { "": 0, "1": 0, "2": 0, "12": 10 }],
        expected: [5, 5],
        label: "symmetric 2 players",
      },
      {
        input: [3, { "": 0, "1": 0, "2": 0, "3": 0, "12": 0, "13": 0, "23": 0, "123": 1 }],
        expected: [0.3333, 0.3333, 0.3333],
        label: "unanimity game",
      },
      {
        input: [1, { "": 0, "1": 10 }],
        expected: [10],
        label: "single player",
      },
    ],
  },
  {
    id: "gt-evolutionary-game",
    title: "Evolutionary Game Dynamics Step",
    difficulty: "18-master",
    category: "Game Theory",
    description:
      "Simulate one step of replicator dynamics in a symmetric 2-strategy game. Given population proportions [p, 1-p] for strategies A and B, and a 2x2 payoff matrix, compute the new proportions after one step. Formula: p' = p * f_A / f_avg where f_A = p*M[0][0] + (1-p)*M[0][1], f_B = p*M[1][0] + (1-p)*M[1][1], f_avg = p*f_A + (1-p)*f_B. Return p' rounded to 4 decimal places.",
    examples: [
      "replicatorStep(0.5, [[3,0],[5,1]]) => 0.4286",
    ],
    constraints: ["0 < p < 1"],
    functionName: "replicatorStep",
    starterCode: `function replicatorStep(p, matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [0.5, [[3, 0], [5, 1]]], expected: 0.4286, label: "hawk-dove variant" },
      { input: [0.5, [[2, 2], [2, 2]]], expected: 0.5, label: "neutral, no change" },
      { input: [0.3, [[4, 1], [2, 3]]], expected: 0.2951, label: "mixed game" },
      { input: [0.9, [[1, 0], [0, 1]]], expected: 0.9, label: "coordination game" },
    ],
  },

  // ── LEVEL 19-LEGENDARY ─────────────────────────────────
  {
    id: "gt-mcts-simulation",
    title: "Monte Carlo Tree Search (Simplified)",
    difficulty: "19-legendary",
    category: "Game Theory",
    description:
      "Implement a simplified MCTS for a Nim game (take 1-3 from pile, last stone wins). Given pile size n and number of simulations to run, use MCTS to determine the best first move. For each simulation: start from root, select child with highest UCB1, simulate random playout, backpropagate. Return the best move (1, 2, or 3). Use UCB1 = wins/visits + sqrt(2*ln(parentVisits)/visits).",
    examples: [
      "mctsNim(5, 1000) => 1",
    ],
    constraints: ["1 <= n <= 20", "100 <= simulations <= 10000"],
    functionName: "mctsNim",
    starterCode: `function mctsNim(n, simulations) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 1000], expected: 1, label: "n=5, should take 1" },
      { input: [3, 1000], expected: 3, label: "n=3, take all to win" },
      { input: [2, 1000], expected: 2, label: "n=2, take all to win" },
      { input: [1, 1000], expected: 1, label: "n=1, forced move" },
    ],
  },
  {
    id: "gt-go-territory",
    title: "Go Territory Counting",
    difficulty: "19-legendary",
    category: "Game Theory",
    description:
      "In Go, territory is empty space completely surrounded by one player's stones. Given a board (0=empty, 1=black, 2=white), count the territory for each player. A region of empty cells belongs to a player if all border stones are that player's color. Return { black: number, white: number }.",
    examples: [
      "goTerritory(board) => { black: 5, white: 3 }",
    ],
    constraints: ["1 <= board size <= 19"],
    functionName: "goTerritory",
    starterCode: `function goTerritory(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
        expected: { black: 1, white: 0 },
        label: "black surrounds 1",
      },
      {
        input: [[[2, 2, 2], [2, 0, 2], [2, 2, 2]]],
        expected: { black: 0, white: 1 },
        label: "white surrounds 1",
      },
      {
        input: [[[1, 1, 2, 2], [1, 0, 0, 2], [1, 1, 2, 2]]],
        expected: { black: 1, white: 1 },
        label: "split territory",
      },
      {
        input: [[[1, 2, 0], [0, 0, 0], [0, 0, 0]]],
        expected: { black: 0, white: 0 },
        label: "contested, no territory",
      },
    ],
  },
  {
    id: "gt-mechanism-design",
    title: "VCG Mechanism (Public Project)",
    difficulty: "19-legendary",
    category: "Game Theory",
    description:
      "In the VCG mechanism for a public project decision, each agent reports their valuation for the project. The project is built if sum of valuations > cost. Each agent pays: (cost - sum of others' valuations) if positive, else 0. Only agents whose presence changes the decision pay. Return { build: boolean, payments: number[] }.",
    examples: [
      "vcg([10, 8, 5], 20) => { build: true, payments: [7, 5, 0] }",
    ],
    constraints: ["1 <= agents <= 10", "cost > 0"],
    functionName: "vcg",
    starterCode: `function vcg(valuations, cost) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 8, 5], 20], expected: { build: true, payments: [7, 5, 0] }, label: "build with payments" },
      { input: [[5, 5, 5], 20], expected: { build: false, payments: [0, 0, 0] }, label: "don't build" },
      { input: [[20], 10], expected: { build: true, payments: [10] }, label: "single agent builds" },
      { input: [[10, 10], 15], expected: { build: true, payments: [5, 5] }, label: "two agents" },
    ],
  },
  {
    id: "gt-stable-matching",
    title: "Stable Matching (Gale-Shapley)",
    difficulty: "19-legendary",
    category: "Game Theory",
    description:
      "Implement the Gale-Shapley algorithm for stable matching. Given N men and N women with preference lists (0-indexed), return a stable matching as an array where result[i] is the woman matched to man i. Men propose, women accept/reject.",
    examples: [
      "stableMatch([[0,1],[1,0]], [[0,1],[0,1]]) => [0,1]",
    ],
    constraints: ["1 <= N <= 20"],
    functionName: "stableMatch",
    starterCode: `function stableMatch(menPrefs, womenPrefs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 1], [1, 0]], [[0, 1], [0, 1]]],
        expected: [0, 1],
        label: "2x2 simple",
      },
      {
        input: [[[0, 1], [0, 1]], [[0, 1], [0, 1]]],
        expected: [0, 1],
        label: "same preferences",
      },
      {
        input: [[[0, 1, 2], [1, 0, 2], [2, 1, 0]], [[0, 1, 2], [1, 0, 2], [2, 1, 0]]],
        expected: [0, 1, 2],
        label: "3x3 matching",
      },
      {
        input: [[[0]], [[0]]],
        expected: [0],
        label: "1x1 trivial",
      },
    ],
  },

  // ── LEVEL 20-IMPOSSIBLE ────────────────────────────────
  {
    id: "gt-chess-engine",
    title: "Mini Chess Engine",
    difficulty: "20-impossible",
    category: "Game Theory",
    description:
      "Implement a mini chess engine for a simplified game. Given a board (8x8), the side to move ('white' or 'black'), and a depth limit, find the best move using minimax with alpha-beta pruning. Only handle kings, rooks, and pawns. Piece values: P=1, R=5. Return the best move as { from: [r,c], to: [r,c] }. If no legal moves, return null. Evaluate by material + 0.1 * mobility (number of legal moves).",
    examples: [
      "miniChess(board, 'white', 3) => { from: [6,4], to: [4,4] }",
    ],
    constraints: ["Board is 8x8", "Depth <= 4", "Only K, R, P pieces"],
    functionName: "miniChess",
    starterCode: `function miniChess(board, side, depth) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            [".",".",".",".","k",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".","R","K",".",".","."]], "white", 2],
        expected: { from: [7, 3], to: [0, 3] },
        label: "rook delivers check/capture line",
      },
      {
        input: [
          [
            ["k",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".","P",".",".",".",".",".","."],["K",".",".",".",".",".",".","."]],
          "white", 2],
        expected: { from: [6, 1], to: [5, 1] },
        label: "push pawn",
      },
      {
        input: [
          [
            ["k",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","K"]],
          "white", 1],
        expected: { from: [7, 7], to: [6, 7] },
        label: "king moves up",
      },
    ],
  },
  {
    id: "gt-poker-hand-evaluator-full",
    title: "Full Poker Hand Evaluator",
    difficulty: "20-impossible",
    category: "Game Theory",
    description:
      "Given 7 cards (2 hole + 5 community), find the best 5-card poker hand. Return { rank: string, cards: [5 best cards sorted], value: number } where value is a numeric representation for comparison. Rank from high to low: 'royal flush'=10, 'straight flush'=9, 'four of a kind'=8, 'full house'=7, 'flush'=6, 'straight'=5, 'three of a kind'=4, 'two pair'=3, 'pair'=2, 'high card'=1.",
    examples: [
      "bestHand(['AH','KH','QH','JH','10H','2D','3C']) => { rank: 'royal flush', cards: ['10H','JH','QH','KH','AH'], value: 10 }",
    ],
    constraints: ["Exactly 7 cards"],
    functionName: "bestHand",
    starterCode: `function bestHand(cards) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["AH", "KH", "QH", "JH", "10H", "2D", "3C"]],
        expected: { rank: "royal flush", cards: ["10H", "JH", "QH", "KH", "AH"], value: 10 },
        label: "royal flush",
      },
      {
        input: [["2H", "2D", "2S", "2C", "AH", "KD", "QS"]],
        expected: { rank: "four of a kind", cards: ["2C", "2D", "2H", "2S", "AH"], value: 8 },
        label: "four of a kind",
      },
      {
        input: [["AH", "AD", "KH", "KD", "KS", "2C", "3C"]],
        expected: { rank: "full house", cards: ["KD", "KH", "KS", "AD", "AH"], value: 7 },
        label: "full house",
      },
      {
        input: [["2H", "5D", "8S", "JC", "AH", "3D", "7C"]],
        expected: { rank: "high card", cards: ["3D", "5D", "7C", "8S", "AH"], value: 1 },
        label: "high card (sorted low to high by value is tricky, return sorted by card value ascending)",
      },
    ],
  },
  {
    id: "gt-nash-mixed",
    title: "Mixed Strategy Nash Equilibrium",
    difficulty: "20-impossible",
    category: "Game Theory",
    description:
      "Given a 2x2 game matrix where each cell is [p1Payoff, p2Payoff], find the mixed strategy Nash equilibrium. Return { p1: [probRow0, probRow1], p2: [probCol0, probCol1] } with probabilities rounded to 4 decimal places. If a pure strategy NE exists and no mixed NE exists, return the pure probabilities (0 or 1). For games like Matching Pennies, compute the indifference probabilities.",
    examples: [
      "mixedNash([[[1,-1],[-1,1]],[[-1,1],[1,-1]]]) => { p1: [0.5, 0.5], p2: [0.5, 0.5] }",
    ],
    constraints: ["Matrix is 2x2"],
    functionName: "mixedNash",
    starterCode: `function mixedNash(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]]],
        expected: { p1: [0.5, 0.5], p2: [0.5, 0.5] },
        label: "matching pennies",
      },
      {
        input: [[[[2, 1], [0, 0]], [[0, 0], [1, 2]]]],
        expected: { p1: [0.6667, 0.3333], p2: [0.3333, 0.6667] },
        label: "battle of sexes mixed",
      },
      {
        input: [[[[3, 3], [0, 5]], [[5, 0], [1, 1]]]],
        expected: { p1: [0.25, 0.75], p2: [0.25, 0.75] },
        label: "prisoner's dilemma mixed",
      },
      {
        input: [[[[2, 0], [0, 2]], [[0, 2], [2, 0]]]],
        expected: { p1: [0.5, 0.5], p2: [0.5, 0.5] },
        label: "symmetric anti-coordination",
      },
    ],
  },
  {
    id: "gt-congestion-game",
    title: "Congestion Game Equilibrium",
    difficulty: "20-impossible",
    category: "Game Theory",
    description:
      "In a network congestion game, N players choose routes through a network. Each edge has a latency function: latency = baseCost + numUsers * congestionFactor. Given routes as arrays of edge indices, and edge definitions [{baseCost, congestionFactor}], compute total latency for each player given a route assignment. Then find if the assignment is a Nash equilibrium (no player can reduce latency by switching routes). Return { latencies: number[], isEquilibrium: boolean }.",
    examples: [
      "congestionGame(edgeDefs, routes, assignment) => { latencies: [5, 7], isEquilibrium: true }",
    ],
    constraints: ["1 <= players <= 10", "1 <= edges <= 20"],
    functionName: "congestionGame",
    starterCode: `function congestionGame(edges, routes, assignment) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ baseCost: 1, congestionFactor: 1 }, { baseCost: 2, congestionFactor: 0 }],
          [[0], [1], [0, 1]],
          [0, 1],
        ],
        expected: { latencies: [2, 2], isEquilibrium: true },
        label: "two routes, equilibrium",
      },
      {
        input: [
          [{ baseCost: 0, congestionFactor: 1 }, { baseCost: 3, congestionFactor: 0 }],
          [[0], [1]],
          [0, 0],
        ],
        expected: { latencies: [2, 2], isEquilibrium: true },
        label: "both on same route",
      },
      {
        input: [
          [{ baseCost: 0, congestionFactor: 2 }, { baseCost: 1, congestionFactor: 0 }],
          [[0], [1]],
          [0, 0],
        ],
        expected: { latencies: [4, 4], isEquilibrium: false },
        label: "not equilibrium, player can switch to route 1",
      },
      {
        input: [
          [{ baseCost: 1, congestionFactor: 1 }],
          [[0]],
          [0],
        ],
        expected: { latencies: [2], isEquilibrium: true },
        label: "single player",
      },
    ],
  },
];
