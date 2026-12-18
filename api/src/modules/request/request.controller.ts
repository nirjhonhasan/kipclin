import type { Request, Response } from "express";
import * as service from "./request.service.ts";
import { who } from "../../utils/auth.ts";

const send = (res: Response, data: unknown) => res.json({ success: true, data });
const id = (req: Request) => Number(req.params.id);

// Customer
export const myRequests = async (req: Request, res: Response) => send(res, await service.listForCustomer(who(res).id, req.query));
export const myRequest = async (req: Request, res: Response) => send(res, await service.findForCustomer(who(res).id, id(req)));
export const createRequest = async (req: Request, res: Response) => send(res.status(201), await service.create(who(res), req.body ?? {}));
export const cancelMyRequest = async (req: Request, res: Response) => send(res, await service.cancel(await service.findForCustomer(who(res).id, id(req)), "customer"));

// Admin
export const allRequests = async (req: Request, res: Response) => send(res, await service.listForAdmin(req.query));
export const anyRequest = async (req: Request, res: Response) => send(res, await service.findForAdmin(id(req)));
export const approve = async (req: Request, res: Response) => send(res, await service.assign(id(req), req.body?.operatorId, ["REQUESTED"]));
export const reassign = async (req: Request, res: Response) => send(res, await service.assign(id(req), req.body?.operatorId, ["APPROVED", "SCHEDULED"]));
export const reject = async (req: Request, res: Response) => send(res, await service.reject(id(req), req.body?.reason));
export const adminCancel = async (req: Request, res: Response) => send(res, await service.cancel(await service.findForAdmin(id(req)), "admin"));

// Operator
export const assignedRequests = async (req: Request, res: Response) => send(res, await service.listForOperator(who(res).id, req.query));
export const assignedRequest = async (req: Request, res: Response) => send(res, await service.findForOperator(who(res).id, id(req)));
export const schedule = async (req: Request, res: Response) => send(res, await service.schedule(who(res).id, id(req), req.body ?? {}));
export const collect = async (req: Request, res: Response) => send(res, await service.collect(who(res).id, id(req), req.body ?? {}));
export const recycling = async (req: Request, res: Response) => send(res, await service.recordRecycling(who(res).id, id(req), Number(req.params.itemId), req.body ?? {}));
export const operatorCancel = async (req: Request, res: Response) => send(res, await service.cancel(await service.findForOperator(who(res).id, id(req)), "operator"));
export const complete = async (req: Request, res: Response) => send(res, await service.complete(who(res).id, id(req)));
