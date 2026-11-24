// routes/stats.js
import express from 'express';
import Loan from '../models/Loan.js';

const router = express.Router();

// Dashboard summary stats for a user
router.get('/:userId', async (req, res) => {
  try {
    const loans = await Loan.find({ userId: req.params.userId });
    const active = loans.filter((l) => l.status === 'active');
    res.json({
      totalLoans: loans.length,
      activeLoans: active.length,
      totalPrincipal: loans.reduce((sum, l) => sum + l.principalAmount, 0),
      totalEMI: active.reduce((sum, l) => sum + l.emiAmount, 0),
      completedLoans: loans.filter((l) => l.status === 'completed').length,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
