
import { Router } from "express";
import * as productController from "./product.controller.js";
import { validate} from "../../middleware/validate.js";
import { 
    createProductSchema, 
    updateProductSchema 
} from "./product.schema.js";

const router = Router();

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);

router.post(
  "/",
  validate(createProductSchema),
  productController.createProduct
);
router.put(
  "/:id",
  validate(updateProductSchema),
  productController.updateProduct
);
router.delete("/:id", productController.deleteProduct);

export default router;
