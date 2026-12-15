const { useGameStore } = jest.requireActual('@/lib/store/game-store');

const game = () => useGameStore.getState();

describe('shared cards', () => {
  beforeEach(() => game().initQuickGame());

  it('reproduces an existing card in the original event order', () => {
    game().regenerateCard('qa37x');
    expect(game().grid.flat()).toEqual([
      "Team gets lost during task",
      "Attempt to backstab other team",
      "Candidate gets emotional",
      "Claude gets angry",
      "Cuts to interview where they say they knew it was a bad idea",
      "Karen steps in",
      "Team doesn't listen to market research",
      "Epic pitch fail",
      "Epic negotiation fail"
    ]);
  });

  it('shares the initial card, and distinguishes generated alphanumeric seeds', () => {
    const { cardSeed, grid } = game();
    expect(cardSeed).toBeTruthy();
    game().regenerateCard('mxp1zzis');
    const first = game().grid.flat();
    expect(new Set(first).size).toBe(9);
    expect(first.every(Boolean)).toBe(true);
    game().regenerateCard('mxp201an');
    expect(game().grid.flat()).not.toEqual(first);
    game().regenerateCard(cardSeed);
    expect(game().grid).toEqual(grid);
  });

  it('keeps the card and team when a player resets after a win', () => {
    const { cardSeed, teamId, grid } = game();
    game().setGameMode('number');
    game().setTargetNumber(1);
    game().toggleSquare(0, 0);
    expect(game().isLocked).toBe(true);
    game().resetMarks();
    expect(game()).toMatchObject({ cardSeed, teamId, grid, isLocked: false, markedSquares: [] });
  });
});
