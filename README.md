# VectorShift Technical Assessment

## Overview

This project is a drag-and-drop pipeline builder built using React Flow and FastAPI.

The application allows users to create pipelines visually, connect nodes, and validate the resulting graph structure using a backend DAG analysis service.

## Features

* Drag-and-drop pipeline builder
* Reusable BaseNode architecture
* Dynamic TextNode variable parsing
* Automatic handle generation from variables
* Node and edge counting
* Directed Acyclic Graph (DAG) validation
* FastAPI backend integration

## Custom Nodes

* Input Node
* Output Node
* LLM Node
* Text Node
* Prompt Node
* API Node
* Database Node
* Filter Node
* Math Node

## Tech Stack

Frontend:

* React
* React Flow
* Zustand

Backend:

* Python
* FastAPI

## Running the Project

### Frontend

```bash
cd frontend
npm install
npm start
```

### Backend

```bash
cd backend
uvicorn main:app --reload
```

## Backend Response Format

```json
{
  "num_nodes": 0,
  "num_edges": 0,
  "is_dag": true
}
```
