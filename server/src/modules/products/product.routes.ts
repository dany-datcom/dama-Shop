
import { Router } from "express";
import * as productController from "./product.controller.js";
import { validate } from "../../middleware/validate.js";
import {
  createProductSchema,
  updateProductSchema,
} from "./product.schema.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     ProductInput:
 *       type: object
 *       required:
 *         - categoryId
 *         - name
 *         - slug
 *       properties:
 *         categoryId:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Summer Blouse
 *         nameEs:
 *           type: string
 *           nullable: true
 *           example: Blusa de verano
 *         slug:
 *           type: string
 *           example: summer-blouse
 *         description:
 *           type: string
 *           nullable: true
 *         descriptionEs:
 *           type: string
 *           nullable: true
 *         material:
 *           type: string
 *           nullable: true
 *         rating:
 *           type: number
 *           minimum: 0
 *           maximum: 5
 *           nullable: true
 *         isFeatured:
 *           type: boolean
 *           default: false
 *
 *     Product:
 *       allOf:
 *         - $ref: '#/components/schemas/ProductInput'
 *         - type: object
 *           properties:
 *             id:
 *               type: integer
 *             isActive:
 *               type: boolean
 *             createdAt:
 *               type: string
 *               format: date-time
 *             updatedAt:
 *               type: string
 *               format: date-time
 *             categoryName:
 *               type: string
 *             categoryNameEs:
 *               type: string
 *               nullable: true
 *             images:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   imageUrl:
 *                     type: string
 *                   altText:
 *                     type: string
 *                     nullable: true
 *                   displayOrder:
 *                     type: integer
 *                   isPrimary:
 *                     type: boolean
 *             variants:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   sku:
 *                     type: string
 *                   color:
 *                     type: string
 *                     nullable: true
 *                   size:
 *                     type: string
 *                     nullable: true
 *                   price:
 *                     type: number
 *                   stock:
 *                     type: integer
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all active products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *   post:
 *     summary: Create a product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Invalid input or referenced category
 *       409:
 *         description: Duplicate value
 */
router.get("/", productController.getProducts);
router.post(
  "/",
  validate(createProductSchema),
  productController.createProduct
);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *   put:
 *     summary: Update a product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             allOf:
 *               - $ref: '#/components/schemas/ProductInput'
 *             description: Send at least one field. All fields are optional.
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Product not found
 *   delete:
 *     summary: Deactivate a product
 *     description: Soft-deletes a product by setting isActive to false.
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deactivated
 *       404:
 *         description: Product not found
 */
router.get("/:id", productController.getProduct);
router.put(
  "/:id",
  validate(updateProductSchema),
  productController.updateProduct
);
router.delete("/:id", productController.deleteProduct);

export default router;
