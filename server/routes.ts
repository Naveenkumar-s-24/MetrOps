import type { Express } from "express";
import { createServer, type Server } from "http";
import { Shift } from "./models/Shift";
import { Contract } from "./models/Contract";
import { Train } from "./models/Train";
import { JobCard } from "./models/JobCard";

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

  const httpServer = createServer(app);
  return httpServer;
}
