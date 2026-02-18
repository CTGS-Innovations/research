# UrBackup React Refactor Plan

This document outlines a plan for refactoring the UrBackup web interface (`www` folder) with a modern React-based UI. The goal is to create a more user-friendly, maintainable, and extensible interface while mapping to the existing UrBackup backend structures.

## 1. Current Architecture Analysis

The current web interface is served from the `/usr/share/urbackup/www/` directory. It consists of static HTML, CSS, and JavaScript files. The interface communicates with the `urbackupsrv` backend, but the exact API is not formally documented.

## 2. Proposed React-based Architecture

We propose a new architecture that introduces a React-based frontend and an API layer to communicate with the UrBackup backend. The new and old UIs can be run in parallel using a reverse proxy.

### 2.1. Architectural Diagram

```mermaid
graph TD
    subgraph User Browser
        A["React UI (Modern)"]
        B["Legacy UI (Current)"]
    end

    subgraph Web Server
        C{Reverse Proxy (Nginx)}
    end

    subgraph Application Servers
        D["Node.js API Layer (New)"]
        E["urbackupsrv (Existing)"]
    end

    A -- "/new-ui/*" --> C
    B -- "/*" --> C
    C -- "/api/*" --> D
    C -- "/*" --> E
    D -- "(Calls UrBackup backend)" --> E
```

### 2.2. Components

*   **React Frontend:** A modern, single-page application (SPA) built with React. It will provide a rich and interactive user experience.
*   **API Layer:** A Node.js application (e.g., using Express.js) that acts as a bridge between the new React UI and the existing `urbackupsrv` backend. This layer will provide a clean, well-documented RESTful API for the frontend and handle communication with the UrBackup backend.
*   **Reverse Proxy:** A reverse proxy like Nginx will be used to route traffic. Requests to `/new-ui` will be directed to the new React UI, while all other requests will go to the existing UrBackup UI. This allows for parallel operation and gradual migration.

## 3. Development and Implementation Strategy

### 3.1. Offline Development

The new React UI and the API layer will be developed in a separate environment. This will not affect the existing UrBackup installation during development.

### 3.2. Phase 1: Proof of Concept (PoC)

The first phase will focus on building a single page of the new UI (e.g., the main dashboard) to validate the architecture and approach.

*   **Objective:** To prove that the React UI can communicate with the UrBackup backend through the API layer and display real data.
*   **Steps:**
    1.  Set up the development environment for the React UI and Node.js API layer.
    2.  Reverse-engineer a small part of the UrBackup backend communication to implement in the API layer.
    3.  Build the dashboard page in React to display data from the API layer.
    4.  Test the PoC thoroughly.

### 3.3. Phase 2: Full UI Development

Once the PoC is successful, we will proceed with the full UI development. The UI will be built component by component, mapping to all the functionalities of the existing UI.

### 3.4. Parallel Operation

The reverse proxy setup will allow us to run the new and old UIs in parallel. This will enable us to test the new UI with real users and gather feedback while still having the old UI as a fallback.

## 4. UI Mock-ups

Below are some simple text-based mock-ups to illustrate the new UI design. These can be used as a starting point for the actual design.

### 4.1. Dashboard

```
+--------------------------------------------------------------------------+
| UrBackup                                                                 |
+--------------------------------------------------------------------------+
| Dashboard   |   Clients   |   Backups   |   Reports   |   Settings         |
+--------------------------------------------------------------------------+
|                                                                          |
|  +---------------------+        +---------------------+                  |
|  |   Backup Status     |        |   Recent Activities |                  |
|  |---------------------|        |---------------------|                  |
|  |  Clients: 10        |        | - Client A backup.. |                  |
|  |  Backups: 150       |        | - Client B backup.. |                  |
|  |  Issues: 2          |        | - Restore completed |                  |
|  +---------------------+        +---------------------+                  |
|                                                                          |
+--------------------------------------------------------------------------+
```

### 4.2. Clients Page

```
+--------------------------------------------------------------------------+
| UrBackup                                                                 |
+--------------------------------------------------------------------------+
| Dashboard   |   Clients   |   Backups   |   Reports   |   Settings         |
+--------------------------------------------------------------------------+
|                                                                          |
|  Search: [___________]                                                   |
|                                                                          |
|  +-----------+-----------+----------------+----------------+             |
|  | Name      | IP Address| Last Seen      | Status         |             |
|  +-----------+-----------+----------------+----------------+             |
|  | Client A  | 192.168.1.10 | 2 hours ago    | Online         |             |
|  | Client B  | 192.168.1.12 | 1 day ago      | Offline        |             |
|  +-----------+-----------+----------------+----------------+             |
|                                                                          |
+--------------------------------------------------------------------------+
```

## 5. Next Steps

1.  **Finalize the plan:** Review and approve this plan.
2.  **Set up the development environment:** Set up the necessary tools and infrastructure for React and Node.js development.
3.  **Start the Proof of Concept:** Begin the development of the PoC.
