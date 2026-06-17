import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import threatsRouter from "./threats";
import assetsRouter from "./assets";
import complianceRouter from "./compliance";
import reportsRouter from "./reports";
import settingsRouter from "./settings";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(threatsRouter);
router.use(assetsRouter);
router.use(complianceRouter);
router.use(reportsRouter);
router.use(settingsRouter);

export default router;
