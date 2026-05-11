# Notification System Design Document

## 1. Architecture Explanation
The Campus Notifications Microservice is designed with a modern React/Next.js stack utilizing the Context API for lightweight state management. The architecture is decoupled into distinct layers:
- **API/Service Layer**: Responsible for interacting with the external `evaluation-service`. Wraps API calls through a centralized Axios client which enforces strict logging policies.
- **State Management Layer (Context API)**: Manages global variables including `notifications`, `priorityNotifications`, filtering state, and pagination configurations. This prevents prop-drilling across the dashboard.
- **Priority Engine Layer**: Intercepts the raw notifications to compute scores and maintain a continuous Min-Heap of the most vital items.
- **UI Component Layer**: Purely presentational Material UI components ensuring visual consistency, responsiveness, and proper error/loading states.

## 2. Priority Algorithm
Notifications are scored based on two main factors: **Type Weight** and **Recency**.
- Weights assigned: `Placement` = 3, `Result` = 2, `Event` = 1.
- Recency is determined by calculating the UNIX timestamp (in seconds).
- **Formula**: `priorityScore = (typeWeight * 1000000) + timestamp`
By multiplying the type weight by `1,000,000`, we ensure that a notification's type dictates its primary order. The timestamp serves as a tie-breaker, inherently sorting recent events of the same type higher.

## 3. Heap / Priority Queue Explanation
To maintain the "Top N" priority notifications efficiently, we use a **Min-Heap** data structure.
- **Why Min-Heap?**: While we want the highest scores, maintaining a Min-Heap of fixed size `N` ensures optimal performance. As new notifications stream in, we compare their priority score against the root of the Min-Heap (the lowest score among our top `N`).
- If the new score is greater, we replace the root and `heapifyDown`, constantly maintaining only the `N` largest values in memory.

## 4. Time Complexity
- **Insertion into Heap**: `O(log N)`, where N is the configured limit (e.g., Top 10).
- **Initial Processing**: For `M` notifications, the total time complexity to build the top `N` heap is `O(M log N)`.
- **Extraction**: Retrieving the sorted list requires `O(N log N)` since we extract elements from the heap size of N.
This algorithm is drastically faster than sorting the entire list `O(M log M)` when `N` is substantially smaller than `M`.

## 5. Scalability Approach
- As the dataset grows, sorting all notifications on the frontend could freeze the UI thread. The Min-Heap operates efficiently in constant memory `O(N)` and processing time `O(M log N)`.
- Future iterations can transition the heap processing to a Web Worker, ensuring zero main thread blockage.
- The use of Pagination on the "All Notifications" page guarantees the DOM is never overloaded.

## 6. Future Improvements
- Implement WebSocket or Server-Sent Events (SSE) for real-time notification streams.
- Persist read/unread states locally using `localStorage` or `IndexedDB` to handle session continuity.
- Transition state management to Redux Toolkit or Zustand if complex actions emerge.

## 7. Logging Strategy
A global middleware `Log(stack, level, package, message)` ensures that every state transition, user interaction, and API network activity is captured. 
- Prevents silent failures by providing detailed audit trails of the system behavior.
- Strictly validates package names ("hook", "state", "api", "page") to maintain structured log indexing.
- Axios interceptors automatically fire the log events on success or failure without duplicating code logic in the components.

## 8. Error Handling Approach
- **API Errors**: Caught at the interceptor level, logged, and thrown safely to the UI.
- **Context Fallbacks**: Network failures propagate to an `error` state which drives fallback UI elements (error boundaries).
- **User Actions**: The UI prominently displays a "Retry" button to recover from disconnected states smoothly.
