# VectorShift | Pipeline Builder Assessment

A premium, node-based visual programming environment built with **React**, **React Flow**, and **FastAPI**. This project was completed as part of the VectorShift Frontend Technical Assessment.

## 🚀 Key Features

### 1. Registry-Driven Node Abstraction
Instead of hardcoding individual node components, this project uses a **Registry Pattern**. All nodes are defined in a central `registry.js`, and a single `NodeFactory.js` dynamically renders them.
- **Scalability**: Add a new node type in seconds by adding one JSON entry.
- **Maintainability**: Global changes to node behavior or styling only need to be made in one place.

### 2. Intelligent Text Node
- **Dynamic Resizing**: The Text node automatically adjusts its width and height as you type to prevent content clipping.
- **Reactive Handles**: Using `{{ variable }}` syntax automatically generates corresponding input handles on the left side of the node in real-time.

### 3. Premium SaaS Aesthetic
- **Onyx & Graphite Design System**: A unified, high-contrast dark mode theme.
- **Glassmorphism UI**: High-end transparency and backdrop blur effects on the Pipeline Report modal.
- **Persistence**: Integration with `localStorage` ensures your workspace state is preserved across page refreshes.

### 4. Robust Backend Integration
- **DAG Validation**: The FastAPI backend implements a Depth-First Search (DFS) algorithm to detect cycles and verify if the pipeline is a Directed Acyclic Graph.
- **Real-time Analysis**: Instant feedback on node/edge counts and graph validity via a custom-built report UI.

## 🛠️ Tech Stack

- **Frontend**: React.js, React Flow, Zustand (State Management with Persistence).
- **Backend**: Python, FastAPI.
- **Styling**: Vanilla CSS with a centralized Design System.

## 🏃 Setup Instructions

### Frontend
1. Navigate to the `/frontend` directory.
2. Run `npm install` to install dependencies.
3. Run `npm start` to launch the development server.

### Backend
1. Navigate to the `/backend` directory.
2. Ensure you have Python installed.
3. Run `uvicorn main:app --reload` to start the FastAPI server.

## 🧠 Design Decisions
- **Zustand for State**: Chosen for its lightweight footprint and excellent middleware support (Persistence).
- **Flex-based Handle Layout**: Handles are now contained within rows to prevent overlap with node content, a common issue in node-based editors.
- **Component Factory**: Optimized for bundle size and developer experience by eliminating redundant node files.
