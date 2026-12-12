# Magnetic Momentum — development guide

Static GitHub Pages site. No build step. Open index.html locally or serve this repository from main / root. data.js is the single source for roles, workflow nodes, dates and dependencies. public.js contains shared templates and reference material; app.js renders the guide; style.css controls presentation.

Unity project: https://github.com/Loyallier/magnetic_momentum . Shared discussions use that private repository's Issues (requires access and Issues enabled). LocalStorage only remembers a browser's role selection. No credentials, student IDs or personal evaluation data belong in this public repository. Shared report folder links can be added to the documentation section after the group lead creates them.

Update the nodes in data.js to change the schedule and corresponding personal workflow. All dates are December 2026; the schedule is a proposed target, not actual completion status.

V3: 21 work packages with deliverables, handoff methods, collaboration and tests. Personal and team Gantt charts and milestone matrix are generated from data.js. The reference page links to the two shared Google files and three supplementary resources. Previous guide preserved in commit dadc67bb7407869b0a220fc1138c78e3d4e662c6.

Team reference document: https://docs.google.com/document/d/1tgRpVd4tAYtE2cFV2-AWkmYAoXYRwerbxdEj0-mo_IM/edit
Team records: https://docs.google.com/spreadsheets/d/1W6k-p7Y6-DiGzQdeJrw36xViJiUhOCRQn7IYgB-dZr8/edit

Personal task completion: check a task to collapse it and mark the personal Gantt chart. Completion is stored in localStorage under mm-progress-v3; it is local to the browser and is not a shared project status.

V3.2 clarifies cross-member handoffs and public C# API definitions. The shared templates are format examples only; the team Google Doc is the current agreement. Existing task IDs and browser-local completion records remain unchanged.

V3.3: each owner independently designs, implements and tests their own module and first public APIs; publish usable handoffs early, then validate integration. Only gameplay changes, breaking shared changes, or genuinely blocked work require advance coordination. Existing milestones and browser-local completion records are unchanged.
