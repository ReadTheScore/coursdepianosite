import { Router, type IRouter } from "express";
import healthRouter from "./health";
import postsRouter from "./posts";
import productsRouter from "./products";
import registrationsRouter from "./registrations";
import contactsRouter from "./contacts";
import summaryRouter from "./summary";

const router: IRouter = Router();

router.use(healthRouter);
router.use(postsRouter);
router.use(productsRouter);
router.use(registrationsRouter);
router.use(contactsRouter);
router.use(summaryRouter);

export default router;
