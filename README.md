# Project Budget Tracker

A small full-stack app for tracking project budgets: each project has a total budget and the amount used so far. Expenses can be added to a project, and projects that went over budget are shown on their own.

![The project list: projects over budget are shown in red, with the total used budget above](docs/projects.png)

## Features

- List all projects, with the remaining budget for each one
- **Budget overruns:** projects whose used budget exceeds the total, filtered on the server
- Add an expense to a project. The amount is validated and concurrency conflicts return `409`
- `RemainingBudget` is mapped as a database-computed column (`TotalBudget - UsedBudget`). The repository does not create the table, so the column must be defined that way when the table is created (see below)

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/Projects` | All projects |
| GET | `/api/Projects/overruns` | Projects over budget |
| PUT | `/api/Projects/{id}/addExpense` | Add an expense: `{ "amount": 1500 }` |

## Run it

Requirements: .NET 9 SDK, SQL Server LocalDB, Node.js and the Angular CLI.

The repository has no EF migrations, so create the `Projects` table yourself, in the database named in `appsettings.json` (`CustomerSupportDB`):

```sql
CREATE TABLE Projects (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    ProjectName     NVARCHAR(200)  NOT NULL,
    TotalBudget     DECIMAL(18,2)  NOT NULL,
    UsedBudget      DECIMAL(18,2)  NOT NULL,
    IsActive        BIT            NOT NULL,
    EndDate         DATETIME2      NULL,
    RemainingBudget AS (TotalBudget - UsedBudget)
);
```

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
