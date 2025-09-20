# MetrOps - Metro Operations Management System

A comprehensive metro operations management system built for KMRL (Kochi Metro Rail Limited) to streamline train operations, maintenance, and administrative tasks.

## 🚇 Features

### Core Modules
- **Dashboard** - Executive overview with key metrics and analytics
- **Train Status Management** - Real-time train monitoring and status updates
- **Job Card Management** - Maintenance task tracking and documentation
- **Shift Management** - Automated workload distribution and scheduling
- **Advertisement Management** - Contract tracking and train assignments
- **What-If Simulator** - Scenario testing with 18+ operational scenarios
- **Alert Center** - System-wide notifications and critical alerts
- **Settings** - System configuration and user preferences

### Key Capabilities
- **Real-time Monitoring** - Live train status and operational metrics
- **MongoDB Integration** - Persistent data storage with fallback mock data
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Dark/Light Theme** - User preference-based theming
- **Export Functionality** - CSV exports for reports and data analysis
- **Comprehensive Simulation** - Test operational scenarios before implementation

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn/ui** component library
- **Vite** for build tooling
- **Wouter** for routing

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **TypeScript** for type safety
- **RESTful API** architecture

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Naveenkumar-s-24/MetrOps.git
cd MetrOps
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env file in root directory
MONGODB_URI=mongodb://localhost:27017/metrops
PORT=3003
```

4. Start MongoDB (if running locally):
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

5. Run the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:3003`

## 📊 System Architecture

```
MetrOps/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Main application pages
│   │   ├── contexts/      # React contexts for state management
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utility functions and configurations
│   └── public/            # Static assets
├── server/                # Backend Node.js application
│   ├── models/           # MongoDB data models
│   ├── routes.ts         # API route definitions
│   ├── database.ts       # Database connection setup
│   └── index.ts          # Server entry point
└── package.json          # Project dependencies and scripts
```

## 🔧 API Endpoints

### Trains
- `GET /api/trains` - Get all trains
- `POST /api/trains` - Create new train
- `PUT /api/trains/:id` - Update train
- `PUT /api/trains/:id/status` - Update train status
- `PUT /api/trains/:id/clearance` - Update clearance status

### Job Cards
- `GET /api/jobcards` - Get all job cards
- `POST /api/jobcards` - Create new job card
- `PUT /api/jobcards/:id` - Update job card
- `PUT /api/jobcards/:id/status` - Update job card status

### Shifts
- `GET /api/shifts` - Get all shifts
- `POST /api/shifts` - Create new shift
- `PUT /api/shifts/:id` - Update shift
- `DELETE /api/shifts/clear` - Clear all shifts

### Contracts
- `GET /api/contracts` - Get all contracts
- `POST /api/contracts` - Create new contract
- `PUT /api/contracts/:id` - Update contract

## 🎯 Key Features

### Train Management
- Real-time status monitoring
- Clearance tracking
- Maintenance scheduling
- Operator assignment

### Maintenance Operations
- Job card creation and tracking
- Document upload/download
- Progress monitoring
- Status updates

### Shift Optimization
- Automated workload distribution
- Shift scheduling
- Performance tracking
- Overtime monitoring

### Advertisement Management
- Contract lifecycle management
- Train assignment optimization
- Revenue tracking
- Expiry notifications

### Scenario Simulation
- 18+ operational scenarios
- Impact analysis
- Risk assessment
- Automated recommendations

## 🔒 Security Features
- Two-factor authentication support
- Session timeout management
- Audit logging
- Data backup functionality

## 📱 Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop enhancement
- Cross-browser compatibility

## 🌙 Theme Support
- Light/Dark mode toggle
- System preference detection
- Persistent user preferences

## 📈 Analytics & Reporting
- Executive dashboard
- Performance metrics
- Trend analysis
- CSV export functionality

## 🚨 Alert System
- Critical system alerts
- Maintenance reminders
- Contract notifications
- Clearance expiry warnings

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License
This project is licensed under the MIT License.

## 🤝 Support
For support and questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for KMRL Operations Team**
