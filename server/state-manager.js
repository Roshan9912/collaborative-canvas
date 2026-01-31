function createStateManager() {
  let strokes = [];

  return {
    addSegment(segment) {
      strokes.push(segment);
    },

    undoLast(userId) {
      for (let i = strokes.length - 1; i >= 0; i--) {
        if (strokes[i].userId === userId) {
          const strokeId = strokes[i].strokeId;
          strokes = strokes.filter(s => s.strokeId !== strokeId);
          break;
        }
      }
    },

    getAll() {
      return strokes;
    }
  };
}

module.exports = { createStateManager };
