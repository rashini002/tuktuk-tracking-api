import express from 'express';
import { getAllTukTuks, getTukTukById, registerTukTuk, updateTukTuk, deactivateTukTuk } from '../controllers/tuktuk.controller.js';
import { sendLocationPing, getLatestLocation, getLocationHistory } from '../controllers/location.controller.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: TukTuk
 *   description: TukTuk vehicle management
 */

/**
 * @swagger
 * /api/tuktuk:
 *   get:
 *     summary: Get all tuk-tuks
 *     tags: [TukTuk]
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
 *       - in: query
 *         name: isActive
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Results per page
 *     responses:
 *       200:
 *         description: List of tuk-tuks
 *       401:
 *         description: Unauthorized
 */
router.get('/', protect, getAllTukTuks);

/**
 * @swagger
 * /api/tuktuk:
 *   post:
 *     summary: Register new tuk-tuk
 *     tags: [TukTuk]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationNumber
 *               - ownerName
 *               - ownerNIC
 *               - deviceId
 *               - homeDistrict
 *               - homeProvince
 *             properties:
 *               registrationNumber:
 *                 type: string
 *                 example: TK-TEST-001
 *               ownerName:
 *                 type: string
 *                 example: Kamal Perera
 *               ownerNIC:
 *                 type: string
 *                 example: 199012345678
 *               ownerContact:
 *                 type: string
 *                 example: "0771234567"
 *               deviceId:
 *                 type: string
 *                 example: DEVICE-TEST-001
 *               homeDistrict:
 *                 type: string
 *                 example: DISTRICT_ID_HERE
 *               homeProvince:
 *                 type: string
 *                 example: PROVINCE_ID_HERE
 *     responses:
 *       201:
 *         description: TukTuk registered
 *       403:
 *         description: Not authorized
 */
router.post('/', protect, authorize('hq_admin', 'provincial_admin'), registerTukTuk);

/**
 * @swagger
 * /api/tuktuk/{id}:
 *   get:
 *     summary: Get single tuk-tuk
 *     tags: [TukTuk]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: TukTuk found
 *       404:
 *         description: Not found
 */
router.get('/:id', protect, getTukTukById);

/**
 * @swagger
 * /api/tuktuk/{id}:
 *   put:
 *     summary: Update tuk-tuk
 *     tags: [TukTuk]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: TukTuk updated
 *       404:
 *         description: Not found
 */
router.put('/:id', protect, authorize('hq_admin', 'provincial_admin'), updateTukTuk);

/**
 * @swagger
 * /api/tuktuk/{id}:
 *   delete:
 *     summary: Deactivate tuk-tuk
 *     tags: [TukTuk]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: TukTuk deactivated
 *       404:
 *         description: Not found
 */
router.delete('/:id', protect, authorize('hq_admin'), deactivateTukTuk);

/**
 * @swagger
 * /api/tuktuk/{id}/location:
 *   post:
 *     summary: Send GPS location ping
 *     tags: [TukTuk]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - latitude
 *               - longitude
 *             properties:
 *               latitude:
 *                 type: number
 *                 example: 6.9271
 *               longitude:
 *                 type: number
 *                 example: 79.8612
 *               speed:
 *                 type: number
 *                 example: 35
 *               heading:
 *                 type: number
 *                 example: 180
 *               province:
 *                 type: string
 *                 example: PROVINCE_ID_HERE
 *               district:
 *                 type: string
 *                 example: DISTRICT_ID_HERE
 *     responses:
 *       201:
 *         description: Location ping saved
 *       404:
 *         description: TukTuk not found
 */
router.post('/:id/location', protect, authorize('device'), sendLocationPing);

/**
 * @swagger
 * /api/tuktuk/{id}/location/latest:
 *   get:
 *     summary: Get latest location of tuk-tuk
 *     tags: [TukTuk]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Latest location
 *       404:
 *         description: No location found
 */
router.get('/:id/location/latest', protect, getLatestLocation);

/**
 * @swagger
 * /api/tuktuk/{id}/location/history:
 *   get:
 *     summary: Get location history of tuk-tuk
 *     tags: [TukTuk]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *         description: Start date (e.g. 2026-05-01)
 *       - in: query
 *         name: to
 *         schema:
 *           type: string
 *         description: End date (e.g. 2026-05-29)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Max results
 *     responses:
 *       200:
 *         description: Location history
 */
router.get('/:id/location/history', protect, getLocationHistory);

export default router;
