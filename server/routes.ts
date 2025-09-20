import type { Express } from "express";
import { createServer, type Server } from "http";
import { Shift } from "./models/Shift";
import { Contract } from "./models/Contract";
import { Train } from "./models/Train";
import { JobCard } from "./models/JobCard";
import { aiService } from "./services/aiService";

export async function registerRoutes(app: Express): Promise<Server> {
  // Shifts API
  app.get('/api/shifts', async (req, res) => {
    try {
      const shifts = await Shift.find().sort({ createdAt: -1 });
      res.json(shifts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch shifts' });
    }
  });

  app.delete('/api/shifts/clear', async (req, res) => {
    try {
      await Shift.deleteMany({});
      res.json({ message: 'All shifts cleared' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to clear shifts' });
    }
  });

  app.post('/api/shifts', async (req, res) => {
    try {
      const shift = new Shift({
        ...req.body,
        workload: Math.floor(Math.random() * 40) + 80
      });
      await shift.save();
      res.json(shift);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create shift' });
    }
  });

  app.put('/api/shifts/:id', async (req, res) => {
    try {
      const shift = await Shift.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(shift);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update shift' });
    }
  });

  // Contracts API
  app.get('/api/contracts', async (req, res) => {
    try {
      const contracts = await Contract.find().sort({ createdAt: -1 });
      res.json(contracts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch contracts' });
    }
  });

  app.post('/api/contracts', async (req, res) => {
    try {
      const contract = new Contract(req.body);
      await contract.save();
      res.json(contract);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create contract' });
    }
  });

  app.put('/api/contracts/:id', async (req, res) => {
    try {
      const contract = await Contract.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(contract);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update contract' });
    }
  });

  app.delete('/api/contracts/:id', async (req, res) => {
    try {
      await Contract.findByIdAndDelete(req.params.id);
      res.json({ message: 'Contract deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete contract' });
    }
  });

  // Trains API
  app.get('/api/trains', async (req, res) => {
    try {
      const trains = await Train.find().sort({ number: 1 });
      res.json(trains);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch trains' });
    }
  });

  app.post('/api/trains', async (req, res) => {
    try {
      const train = new Train(req.body);
      await train.save();
      res.json(train);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create train' });
    }
  });

  app.put('/api/trains/:id', async (req, res) => {
    try {
      const train = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(train);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update train' });
    }
  });

  app.delete('/api/trains/:id', async (req, res) => {
    try {
      await Train.findByIdAndDelete(req.params.id);
      res.json({ message: 'Train deleted' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete train' });
    }
  });

  app.put('/api/trains/:id/status', async (req, res) => {
    try {
      const { status } = req.body;
      const train = await Train.findByIdAndUpdate(
        req.params.id, 
        { status }, 
        { new: true }
      );
      res.json(train);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update train status' });
    }
  });

  app.put('/api/trains/:id/clearance', async (req, res) => {
    try {
      const { clearanceStatus } = req.body;
      const train = await Train.findByIdAndUpdate(
        req.params.id, 
        { clearanceStatus }, 
        { new: true }
      );
      res.json(train);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update clearance status' });
    }
  });

  // JobCards API
  app.get('/api/jobcards', async (req, res) => {
    try {
      const jobCards = await JobCard.find().sort({ createdAt: -1 });
      res.json(jobCards);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch job cards' });
    }
  });

  app.post('/api/jobcards', async (req, res) => {
    try {
      const jobCard = new JobCard(req.body);
      await jobCard.save();
      res.json(jobCard);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create job card' });
    }
  });

  app.put('/api/jobcards/:id', async (req, res) => {
    try {
      const jobCard = await JobCard.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(jobCard);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update job card' });
    }
  });

  app.put('/api/jobcards/:id/status', async (req, res) => {
    try {
      const { status, progress } = req.body;
      const jobCard = await JobCard.findByIdAndUpdate(
        req.params.id, 
        { status, progress }, 
        { new: true }
      );
      res.json(jobCard);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update job card status' });
    }
  });

  // AI Routes for all modules
  app.get('/api/ai/train-insights/:id', async (req, res) => {
    try {
      const train = await Train.findById(req.params.id);
      const insights = await aiService.predictMaintenanceNeeds([train]);
      res.json(insights);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get train insights' });
    }
  });

  app.get('/api/ai/maintenance-predictions', async (req, res) => {
    try {
      const trains = await Train.find();
      const predictions = await aiService.predictMaintenanceNeeds(trains);
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get maintenance predictions' });
    }
  });

  app.post('/api/ai/optimize-jobs', async (req, res) => {
    try {
      const jobCards = await JobCard.find({ status: { $ne: 'completed' } });
      const optimization = await aiService.optimizeJobScheduling(jobCards);
      res.json(optimization);
    } catch (error) {
      res.status(500).json({ error: 'Failed to optimize jobs' });
    }
  });

  app.post('/api/ai/optimize-shifts', async (req, res) => {
    try {
      const shifts = await Shift.find();
      const optimization = await aiService.optimizeShiftAllocation(shifts, req.body.workload);
      res.json(optimization);
    } catch (error) {
      res.status(500).json({ error: 'Failed to optimize shifts' });
    }
  });

  app.get('/api/ai/contract-analysis', async (req, res) => {
    try {
      const contracts = await Contract.find();
      const analysis = await aiService.analyzeContractPerformance(contracts);
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: 'Failed to analyze contracts' });
    }
  });

  app.get('/api/ai/dashboard-insights', async (req, res) => {
    try {
      const trains = await Train.find();
      const jobCards = await JobCard.find();
      const shifts = await Shift.find();
      const contracts = await Contract.find();
      
      const dashboardData = { trains, jobCards, shifts, contracts };
      const insights = await aiService.generateExecutiveInsights(dashboardData);
      res.json(insights);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get dashboard insights' });
    }
  });

  // AI-Enhanced What-If Simulator API
  app.post('/api/simulate/ai-analysis', async (req, res) => {
    try {
      const { scenario, trainId, parameters } = req.body;
      
      // Get current operational data
      const trains = await Train.find();
      const jobCards = await JobCard.find({ status: { $ne: 'completed' } });
      
      const currentOperationalData = {
        totalTrains: trains.length,
        activeTrains: trains.filter(t => t.status === 'operational').length,
        maintenanceSchedule: jobCards,
        currentLoad: Math.floor(Math.random() * 100) + 50, // Mock current load
      };

      const analysis = await aiService.analyzeScenario({
        scenario,
        trainId,
        parameters,
        currentOperationalData,
      });

      res.json(analysis);
    } catch (error) {
      console.error('AI Analysis Error:', error);
      res.status(500).json({ error: 'Failed to perform AI analysis' });
    }
  });

  app.get('/api/simulate/predictive-insights', async (req, res) => {
    try {
      // Get historical data (mock for now)
      const historicalData = [
        { date: '2024-01-01', incidents: 2, efficiency: 95 },
        { date: '2024-01-02', incidents: 1, efficiency: 97 },
        { date: '2024-01-03', incidents: 3, efficiency: 92 },
      ];
      
      const insights = await aiService.generatePredictiveInsights(historicalData);
      res.json({ insights });
    } catch (error) {
      res.status(500).json({ error: 'Failed to generate insights' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
