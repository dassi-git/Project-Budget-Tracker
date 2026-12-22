# Project Budget Tracker

A small full-stack app for tracking project budgets: each project has a total budget and the amount used so far. Expenses can be added to a project, and projects that went over budget are shown on their own.

![The project list: projects over budget are shown in red, with the total used budget above](docs/projects.png)

## Features

- List all projects, with the remaining budget for each one
- **Budget overruns:** projects whose used budget exceeds the total, filtered on the server
- Add an expense to a project. The amount is validated and concurrency conflicts return `409`
- `RemainingBudget` is a column computed by the database, so it is always in sync with the budget fields

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/Projects` | All projects |
| GET | `/api/Projects/overruns` | Projects over budget |
| PUT | `/api/Projects/{id}/addExpense` | Add an expense: `{ "amount": 1500 }` |

## Run it

Requirements: .NET 9 SDK, SQL Server LocalDB, Node.js and the Angular CLI.

The repository has no EF migrations. The server expects an existing `Projects` table in which `RemainingBudget` is a computed column.

```bash
# Server: https://localhost:7226
cd WebApplication1
dotnet run --launch-profile https

# Client: http://localhost:4200
cd app-claient
npm install
ng serve
```

## Tech stack

ASP.NET Core 9 Web API · Entity Framework Core (SQL Server) · Angular 17
