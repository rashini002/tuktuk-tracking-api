import express from 'express';
import { getLiveLocations } from '../controllers/location.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Locations
 *   description: Live location tracking
 */

/**
 * @swagger
 * /api/locations/live:
 *   get:
 *     summary: Get all live locations (last 15 minutes)
 *     tags: [Locations]
 *     parameters:
 *       - in: query
 *         name: province
 *         schema:
 *           type: string
 *         description: Filter by province ID
 *       - in: query
 *         name: district
 *         schema:
 *           type: string
 *         description: Filter by district ID
 *     responses:
 *       200:
 *         description: Live location pings
 *       401:
 *         description: Unauthorized
 */
router.get('/live', protect, getLiveLocations);

export default router;
