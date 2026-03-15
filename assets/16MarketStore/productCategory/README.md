# Dynamic Workflow Management System (Payload CMS)

This project implements a **Dynamic Workflow Management System** using
**Payload CMS**. The system allows administrators to create and manage
**multi-stage approval workflows** for any collection such as Blogs,
Contracts, Products, or Documents.

The workflow engine is designed to be **dynamic, reusable, and
scalable**, allowing workflows to be configured directly from the
Payload Admin UI.

------------------------------------------------------------------------

# Project Overview

The goal of this assignment is to build a **generic workflow engine**
inside Payload CMS that supports:

-   Multi-step approval workflows
-   Dynamic workflow configuration
-   Workflow execution on document creation/update
-   Workflow logs and audit trail
-   Role/user based approval actions
-   Custom APIs for workflow control

------------------------------------------------------------------------

# Tech Stack

-   Payload CMS v2+
-   Node.js
-   TypeScript
-   MongoDB
-   Express-based hooks/plugins

------------------------------------------------------------------------

# Project Structure

    src/

    collections/
      Blogs.ts
      Contracts.ts
      Workflows.ts
      WorkflowLogs.ts

    hooks/
      triggerWorkflow.ts

    utils/
      runWorkflow.ts

    api/
      workflows/
        trigger.ts
        status.ts

------------------------------------------------------------------------

# Workflow Execution Flow

1.  Admin creates a workflow in the **Workflows collection**
2.  Workflow defines multiple steps
3.  A document is created or updated
4.  `afterChange` hook triggers workflow engine
5.  Workflow step is executed
6.  All actions are stored in **WorkflowLogs**

------------------------------------------------------------------------

# API Endpoints

## Trigger Workflow

POST

    /workflows/trigger

Body:

    {
      "collection": "blogs",
      "documentId": "DOCUMENT_ID"
    }

## Get Workflow Status

GET

    /workflows/status/:docId

------------------------------------------------------------------------

# Setup Instructions

## Install Dependencies

    npm install

## Run Development Server

    npm run dev

Admin panel:

    http://localhost:3000/admin

------------------------------------------------------------------------

# Demo Credentials

Admin

Email: admin@example.com\
Password: admin123

Reviewer

Email: reviewer@example.com\
Password: reviewer123

------------------------------------------------------------------------

# Loom Walkthrough Video

Add your Loom video link here:

    YOUR_LOOM_VIDEO_LINK

------------------------------------------------------------------------

# Author

Your Name

Backend Developer Assignment Submission for **WeframeTech**
