const { createStateManager } = require("./state-manager");

function createRoom() {
  const state = createStateManager();
  const users = new Map();

  return {
    join(socket) {
      const userId = socket.id;
      users.set(userId, socket);

      socket.emit("init", {
        userId,
        strokes: state.getAll()
      });

      socket.on("stroke_segment", data => {
        state.addSegment(data);
        socket.broadcast.emit("stroke_segment", data);
      });

      socket.on("cursor_move", data => {
        socket.broadcast.emit("cursor_move", {
          userId,
          ...data
        });
      });

      socket.on("undo", () => {
        state.undoLast(userId);
        const fullState = state.getAll();
        for (const s of users.values()) {
          s.emit("full_state", fullState);
        }
      });
    },

    leave(socket) {
      users.delete(socket.id);
    }
  };
}

module.exports = { createRoom };
