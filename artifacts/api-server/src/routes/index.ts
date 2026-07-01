import { Router, type IRouter } from "express";
import healthRouter from "./health";
import postsRouter from "./posts";
import productsRouter from "./products";
import registrationsRouter from "./registrations";
import contactsRouter from "./contacts";
import summaryRouter from "./summary";
import ordersRouter from "./orders";
import coursesPublicRouter from "./courses-public";
import adminAuthRouter from "./admin/auth";
import adminDashboardRouter from "./admin/dashboard";
import adminRegistrationsRouter from "./admin/registrations";
import adminContactsRouter from "./admin/contacts";
import adminPostsRouter from "./admin/posts";
import adminProductsRouter from "./admin/products";
import adminCoursesRouter from "./admin/courses";
import adminOrdersRouter from "./admin/orders";
import adminSettingsRouter from "./admin/settings";

const router: IRouter = Router();

router.use(healthRouter);
router.use(postsRouter);
router.use(productsRouter);
router.use(registrationsRouter);
router.use(contactsRouter);
router.use(summaryRouter);
router.use(ordersRouter);
router.use(coursesPublicRouter);

router.use(adminAuthRouter);
router.use(adminDashboardRouter);
router.use(adminRegistrationsRouter);
router.use(adminContactsRouter);
router.use(adminPostsRouter);
router.use(adminProductsRouter);
router.use(adminCoursesRouter);
router.use(adminOrdersRouter);
router.use(adminSettingsRouter);

export default router;
