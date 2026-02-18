# UrBackup Modern UI Design Plan

## 1. Introduction
This document outlines the design plan for the new UrBackup Modern UI, building upon the research conducted in `urbackup_ui_research_report.md`. The goal is to create a clean, modern, and user-friendly interface that addresses the shortcomings of the existing UI, particularly in guiding users through settings optimization.

## 2. Information Architecture (IA) - Navigation Structure
Based on the existing structure and user feedback, we will maintain the high-level navigation to ensure familiarity but will refine the content and organization within these sections.

### Top-Level Navigation (Main Menu)
*   **Dashboard** (replaces "Status")
*   **Clients** (existing category, potentially enhanced)
*   **Backups** (existing category, potentially enhanced)
*   **Activity & Logs** (combining "Activities" and "Logs" for better context)
*   **Reports & Statistics** (combining "Reports" and "Statistics")
*   **Settings** (re-organized internally)
*   **Users** (replaces "User Management")

### Settings - Internal Reorganization
The "Settings" section will be significantly reorganized to provide a clearer narrative and better guidance, especially for optimization. Instead of a flat list, settings will be grouped into logical categories.

*   **General Settings:** (Server URL, Basic Configuration)
*   **Backup Job Configuration:** (Global defaults for image/file backups, scheduling)
*   **Client Management:** (Default client settings, internet mode configuration)
*   **Performance Optimization:** (Max concurrent backups, compression, speed throttling - *this is where the detailed guidance will shine*)
*   **Storage Management:** (Backup storage path, retention policies)
*   **Notifications & Reporting:** (Email settings, alert thresholds)
*   **Advanced Settings:** (Rarely changed, expert-level options)

## 3. Style Guide - Core Design Elements
To ensure a consistent and modern look, we will establish a basic style guide.

### Color Palette
*   **Primary Accent:** A clear, professional blue (e.g., `#007BFF`)
*   **Secondary Accent:** A subtle teal or green for success/active states (e.g., `#28A745`)
*   **Warning/Error:** Red/Orange (e.g., `#DC3545`, `#FFC107`)
*   **Text/Background:** Shades of grey for text (`#343A40`), light grey for backgrounds (`#F8F9FA`), white for cards/panels (`#FFFFFF`).

### Typography
*   **Primary Font:** A clean sans-serif font (e.g., 'Inter', 'Roboto', or system default).
*   **Headings:** Bold, slightly larger for hierarchy.
*   **Body Text:** Readable size, good line height.

### Component Styling
*   **Buttons:** Clearly defined states (default, hover, active, disabled).
*   **Form Elements:** Modern, consistent styling for inputs, selects, checkboxes, with clear focus states.
*   **Cards/Panels:** Use shadow and rounded corners for depth and separation.
*   **Tooltips:** Clear, concise, and visually distinct for guidance.

## 4. High-Fidelity Mockups (Text-based Outlines)
Due to the current environment, I will provide text-based structural outlines for key pages, focusing on content placement and interaction concepts.

### 4.1. Dashboard (Overview)
```
+--------------------------------------------------------------------------+
| Header: UrBackup Modern                                                  |
| [Dashboard] [Clients] [Backups] [Activity & Logs] [Reports & Statistics] [Settings] [Users] |
+--------------------------------------------------------------------------+
|                                                                          |
|  [Page Title: Dashboard]                                                 |
|                                                                          |
|  +-----------------------------------+  +-----------------------------------+
|  | Card: System Health               |  | Card: Recent Activity             |
|  |-----------------------------------|  |-----------------------------------|
|  | - Server Status: [Online]         |  | - Client A backup completed (5m ago) |
|  | - Last Backup: [Success, 2h ago]  |  | - Client B backup failed (1h ago) |
|  | - Storage Usage: [60% Used]       |  | - Server update available           |
|  | [View Details ->]                 |  | [View All ->]                     |
|  +-----------------------------------+  +-----------------------------------+
|                                                                          |
|  +-----------------------------------+  +-----------------------------------+
|  | Card: Client Overview             |  | Card: Backup Summary              |
|  |-----------------------------------|  |-----------------------------------|
|  | [Chart: Online vs. Offline Clients]|  | [Chart: Image vs. File Backups]   |
|  | - Total Clients: 15               |  | - Total Backups: 250              |
|  | - Issues: 2                       |  | - Avg. Size: 50GB                 |
|  | [Manage Clients ->]               |  | [View Backups ->]                 |
|  +-----------------------------------+  +-----------------------------------+
|                                                                          |
+--------------------------------------------------------------------------+
```

### 4.2. Settings - Performance Optimization (Detailed Guidance)
```
+--------------------------------------------------------------------------+
| Header: UrBackup Modern                                                  |
| [Dashboard] [Clients] [Backups] [Activity & Logs] [Reports & Statistics] [Settings] [Users] |
+--------------------------------------------------------------------------+
|                                                                          |
|  [Page Title: Settings]                                                  |
|  [Sub-Navigation: General | Backup Jobs | Clients | Performance | Storage | Notifications | Advanced ] |
|                                                                          |
|  +----------------------------------------------------------------------+
|  | Section: Performance Optimization                                    |
|  |----------------------------------------------------------------------|
|  |  *Description:* These settings help balance backup speed with       |
|  |  system resource usage. Adjusting them correctly can prevent        |
|  |  your server from being overloaded during backup operations.        |
|  |                                                                      |
|  |  Setting: Max Concurrent Backups                                   |
|  |  [Input: 2] [Tooltip Icon]                                           |
|  |  *Guidance:* For servers with limited resources (e.g., 2 CPU, 4GB RAM), |
|  |  keeping this at 1-2 prevents overload. Powerful servers can increase |
|  |  this for faster overall completion. Consider your available CPU & RAM. |
|  |                                                                      |
|  |  Setting: Compression Algorithm                                      |
|  |  [Dropdown: LZO] [Tooltip Icon]                                      |
|  |  *Guidance:*                                                         |
|  |  - *LZO (Default):* Good balance of speed & compression.             |
|  |  - *ZSTD:* Higher compression, but more CPU intensive. Use on powerful servers. |
|  |  - *None:* Fastest backup (no CPU usage for compression), but larger  |
|  |    backup files. Useful if disk space isn't an issue & CPU is bottleneck. |
|  |                                                                      |
|  |  Setting: Max Backup Speed (Mbps)                                    |
|  |  [Input: 100] [Tooltip Icon]                                         |
|  |  *Guidance:* Throttles network and disk I/O. If other services are    |
|  |  affected during backups, reduce this value. Experiment to find the   |
|  |  optimal setting that doesn't impact critical services.              |
|  |                                                                      |
|  |  [Save Changes Button] [Cancel Button]                                |
|  +----------------------------------------------------------------------+
|                                                                          |
+--------------------------------------------------------------------------+
```
