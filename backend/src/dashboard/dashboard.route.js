import { Router } from "express";

import { getRepot, getDetailedReport } from "./dashboard.controller.js";

import {AdminUserGuard} from "../middleware/guard.middleware.js";

const DashboardRouter =Router();

DashboardRouter.get("/report",AdminUserGuard,getRepot);

DashboardRouter.get("/detailed-report", AdminUserGuard, getDetailedReport);

export default DashboardRouter;