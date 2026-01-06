# Project Management Angular App

Angular application for managing projects with budget tracking and expense management.

## Features

- ✅ Display all projects in a table
- ✅ Calculate and display remaining budget (Total - Used)
- ✅ Red bold text highlighting for budget overruns
- ✅ Add expense functionality with prompt dialog
- ✅ Total used budget statistics across all projects
- ✅ Responsive design
- ✅ Real-time data updates

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI (`npm install -g @angular/cli`)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Update API URL:
   - Open `src/app/services/project.service.ts`
   - Update the `apiUrl` with your API endpoint (replace `7XXX` with your actual port)

## Running the Application

```bash
npm start
```

or

```bash
ng serve
```

Navigate to `http://localhost:4200/`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── projects/          # Main projects component
│   ├── models/
│   │   └── project.interface.ts  # Project data model
│   ├── services/
│   │   └── project.service.ts    # API communication service
│   ├── app.component.ts
│   └── app.module.ts
├── index.html
├── main.ts
└── styles.css
```

## API Endpoints Used

- `GET /api/Projects` - Fetch all projects
- `GET /api/Projects/overruns` - Fetch projects with budget overruns
- `PUT /api/Projects/{id}/addExpense` - Add expense to a project

## Features Demonstrated

### Client-Side Logic
- **Remaining Budget Calculation**: `totalBudget - usedBudget`
- **Budget Overrun Detection**: `usedBudget > totalBudget`
- **Total Used Budget Aggregation**: Uses JavaScript `reduce()` function

### UI Features
- **Dynamic Styling**: Rows with budget overruns display in red bold text
- **Interactive Actions**: Add expense button with prompt dialog
- **Statistics Display**: Real-time calculation of total used budget
- **Responsive Table**: Mobile-friendly design

## Technologies

- Angular 17
- TypeScript
- RxJS
- HttpClient for API communication
- CSS3 for styling

## Notes

Make sure your backend API supports CORS if running on a different domain/port.
