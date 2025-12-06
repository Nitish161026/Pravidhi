# Pravidhi Admin Panel

An advanced admin panel for managing customer suggestions, users, recipes, and analytics for the Pravidhi platform.

## Features

### 🎯 Core Features
- **Dashboard Overview**: Real-time metrics and key performance indicators
- **Suggestions Management**: Complete CRUD operations for customer suggestions
- **Analytics Dashboard**: Comprehensive data visualization and insights
- **User Management**: User administration (placeholder)
- **Recipe Management**: Recipe administration (placeholder)
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### 📊 Suggestions Management
- **Advanced Filtering**: Filter by status, category, priority, and search text
- **Multiple Views**: Grid view and table view for different use cases
- **Status Management**: Update suggestion status (pending, under-review, in-progress, resolved, rejected)
- **Priority Levels**: Low, Medium, High, Urgent priority classifications
- **Category System**: Feature requests, bug reports, improvements, recipe suggestions, general
- **Voting System**: Track user votes (thumbs up/down) for each suggestion
- **Admin Notes**: Add internal notes for tracking progress
- **Bulk Operations**: Efficient handling of multiple suggestions

### 📈 Analytics & Insights
- **Key Metrics**: Total suggestions, resolution rate, average response time, user satisfaction
- **Trend Analysis**: Visual charts showing suggestions and resolution trends over time
- **Category Performance**: Detailed breakdown of performance by category
- **User Engagement**: Track active users, new suggestions, and voting patterns
- **Response Time Metrics**: Monitor and improve response times
- **Priority Distribution**: Visual representation of suggestion priorities
- **Top Contributors**: Identify most active users in the community

## Technology Stack

### Frontend
- **React 19.1.1**: Latest React with hooks and modern features
- **Material-UI**: Complete UI component library
- **React Router DOM**: Client-side routing
- **Recharts**: Data visualization and charts
- **Axios**: HTTP client for API communication
- **React Hot Toast**: Toast notifications

### Backend
- **Node.js & Express**: Server framework
- **MongoDB**: Database for storing suggestions and data
- **Mongoose**: MongoDB object modeling

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### Backend Setup
1. Navigate to the Backend directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the Backend directory with your MongoDB connection string

4. Seed sample data:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm start
   ```

### Admin Panel Setup
1. Navigate to the Admin directory:
   ```bash
   cd Admin
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit: `http://localhost:5173`

## Usage Guide

### Dashboard
- View key performance indicators and metrics
- Monitor recent suggestions and trends
- Get overview of system performance

### Suggestions Management
1. **Navigate to Suggestions**: Click on "Suggestions" in the sidebar
2. **Filter Options**: Use search and filter controls to find specific suggestions
3. **View Modes**: Toggle between grid and table views
4. **Manage Suggestions**: Use the actions menu (three dots) to:
   - View detailed information
   - Edit suggestion details
   - Update status (pending → under-review → in-progress → resolved/rejected)
   - Add admin notes for internal tracking
   - Delete suggestions if necessary

### Analytics
- Select different time ranges for analysis
- Monitor category performance and resolution rates
- Track user engagement metrics
- Analyze response time distributions

## API Integration

The admin panel is designed to work with the backend API endpoints for suggestions:
- GET `/api/suggestions` - List suggestions with filtering
- GET `/api/suggestions/stats` - Get statistics
- PUT `/api/suggestions/:id/status` - Update status
- And more...

## Features Completed

✅ **Backend Infrastructure**
- MongoDB model for suggestions
- Complete CRUD API endpoints
- Advanced filtering and pagination
- Statistics aggregation
- Sample data seeding

✅ **Frontend Components**
- Modern Material-UI based admin interface
- Responsive dashboard with key metrics
- Advanced suggestions management interface
- Comprehensive analytics dashboard
- Interactive charts and data visualizations

✅ **User Experience**
- Intuitive navigation and layout
- Multiple view modes (grid/table)
- Real-time filtering and search
- Toast notifications for actions
- Loading states and error handling

## Next Steps

To connect the admin panel with real data:
1. Start the backend server (`cd Backend && npm start`)
2. Update the API base URL in `Admin/src/services/api.js` if needed
3. Replace mock data with actual API calls
4. Add authentication middleware for security

## Built with React + Vite

This template provides a minimal setup to get React working in Vite with HMR and modern development features.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
