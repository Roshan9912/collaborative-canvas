Real-Time Collaborative Drawing Canvas

1. Introduction

This project is a real-time collaborative drawing application where multiple users can draw simultaneously on a shared canvas.
The system is built using the HTML5 Canvas API on the frontend and Node.js with WebSockets (Socket.io) on the backend.

The primary architectural goal is to ensure:

1.Real-time synchronization

2.Consistent global state

3.Reliable global undo functionality

4.Smooth drawing performance

To achieve this, the application follows a server-authoritative architecture.

2. High-Level Architecture
Core Principle:

The server is the single source of truth.

Clients do not maintain independent global state.
They only:

1.Capture user input

2.Render drawing operations

3.Apply state updates sent by the server

Components -
Client:

1.Captures mouse/pointer events

2.Converts input into drawing operations

3.Sends drawing data to the server

4.Renders strokes on the canvas

Server:

1.Manages WebSocket connections

2.Maintains global drawing history

3.Broadcasts drawing updates

4.Handles global undo logic

3. Data Flow
Drawing Flow:

User draws on canvas
        ↓
Client captures pointer movement
        ↓
Client emits stroke segment via WebSocket
        ↓
Server stores segment in global history
        ↓
Server broadcasts segment to all clients
        ↓
All clients render the segment

Undo Flow:

User clicks Undo
        ↓
Client sends undo request
        ↓
Server updates global history
        ↓
Server sends full canvas state
        ↓
Clients clear canvas and re-render


This design ensures that all users always see the same canvas state.

4. WebSocket Communication Protocol
Events Emitted by Client
stroke_segment

Represents a small portion of a drawing stroke.

{
  "userId": "socket-id",
  "strokeId": "unique-stroke-id",
  "start": { "x": 120, "y": 200 },
  "end": { "x": 130, "y": 210 },
  "color": "#ff0000",
  "width": 5
}


1.Sent continuously while drawing

2.Enables smooth, real-time rendering

undo
{}


1.Requests removal of the most recent stroke created by the current user

Events Emitted by Server
init
{
  "userId": "socket-id",
  "strokes": [ ... ]
}


1.Sent when a new user connects

2.Synchronizes the full canvas state

stroke_segment:

Broadcasts drawing updates to all connected users

full_state
[
  { "strokeId": "...", "start": {...}, "end": {...}, ... }
]


1.Sent after an undo operation

2.Forces clients to re-render the entire canvas

5. Canvas Rendering Strategy
Why Operations Instead of Pixels

The application synchronizes drawing operations, not raw pixels.

Reasons:

1.Pixel-level synchronization is expensive and inefficient

2.Operations are lightweight and replayable

3.Enables undo/redo functionality

4.Guarantees consistent rendering across clients

Rendering Rules:

1.Each stroke is rendered as a series of segments

2.Canvas uses optimized drawing settings:

lineCap = "round"

Adjustable stroke width and color

3.n undo, the canvas is cleared and fully re-rendered

6. Global Undo Strategy (Key Design Decision)
Problem

In a multi-user environment:

1.Multiple users draw concurrently

2.Undo must not remove other users’ work

3.State must remain synchronized

Solution

1.Each stroke is identified by:

a.strokeId

b.userId

2.Server maintains a linear history of all stroke segments

3.On undo:

a.Server finds the most recent stroke created by the requesting user

b.Removes all segments belonging to that stroke

c.Broadcasts the updated full state to all clients

Why This Works

1.Server-authoritative decision making

2.Deterministic state recalculation

3.No client-side assumptions

4.Easy to debug and explain

7. Conflict Resolution Strategy
Problem

Multiple users may draw on the same area at the same time.

Resolution

1.The system does not lock canvas regions

2.Drawing operations are applied in the order received by the server

3.Later strokes naturally appear on top

Rationale

1.Matches real-world whiteboard behavior

2.Avoids complex locking mechanisms

3.Keeps the system responsive and simple

8. Performance Optimizations

1.Stroke segments instead of full paths

2.Minimal data sent over WebSockets

3.Canvas redraw only on undo

4.No unnecessary DOM manipulation

5.Efficient broadcast strategy

These optimizations ensure smooth drawing even under high activity.

9. Scalability Considerations
Current Capabilities:

1.Multiple concurrent users

2.Stable WebSocket connections

3.Stateless clients

Future Improvements:

1.Room-based canvas isolation

2.Stroke batching

3.Snapshot checkpoints for large histories

4.OffscreenCanvas for heavy rendering

5.Horizontal scaling using WebSocket adapters

10. Technology Choices
Why Socket.io:

1.Simplified WebSocket management

2.Automatic reconnection

3.Built-in broadcasting

4.Event-driven architecture

This improves reliability and developer productivity.

11. Error Handling & Reliability

1.Server handles disconnects gracefully

2.Clients can refresh and resynchronize state

3.Undo operations are validated server-side

4.Invalid or partial states are never applied

12. Summary

This architecture prioritizes:

1.Correctness over shortcuts

2.Server-authoritative global state

3.Operation-based synchronization

4.Clean separation of concerns

5.Explainability during technical interviews

The system is intentionally simple, robust, and extensible, making it suitable for real-world collaborative applications.

✅ Final Note

Every architectural decision in this project was made to balance real-time performance, consistency, and clarity, while strictly adhering to the constraints of using the raw HTML Canvas API.