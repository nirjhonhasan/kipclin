import type { Request, Response } from "express";
import * as service from "./request.service.ts";

const send = (res: Response, data: unknown) => res.json({ success: true, data });
const id = (req: Request) => Number(req.params.id);

// Customer
export const myRequests = (req: Request, res: Response) => send(res, service.listForCustomer(req.query));
export const myRequest = (req: Request, res: Response) => send(res, service.findForCustomer(id(req)));
export const createRequest = (req: Request, res: Response) => send(res.status(201), service.create(req.body ?? {}));
export const cancelMyRequest = (req: Request, res: Response) => send(res, service.cancel(service.findForCustomer(id(req))));

// Admin
export const allRequests = (req: Request, res: Response) => send(res, service.listForAdmin(req.query));
export const anyRequest = (req: Request, res: Response) => send(res, service.findForAdmin(id(req)));
export const approve = (req: Request, res: Response) => send(res, service.assign(id(req), req.body?.operatorId, ["REQUESTED"]));
export const reassign = (req: Request, res: Response) => send(res, service.assign(id(req), req.body?.operatorId, ["APPROVED", "SCHEDULED"]));
export const reject = (req: Request, res: Response) => send(res, service.reject(id(req), req.body?.reason));
export const adminCancel = (req: Request, res: Response) => send(res, service.cancel(service.findForAdmin(id(req))));

// Operator
export const assignedRequests = (req: Request, res: Response) => send(res, service.listForOperator(req.query));
export const assignedRequest = (req: Request, res: Response) => send(res, service.findForOperator(id(req)));
export const schedule = (req: Request, res: Response) => send(res, service.schedule(id(req), req.body ?? {}));
export const collect = (req: Request, res: Response) => send(res, service.collect(id(req), req.body ?? {}));
export const recycling = (req: Request, res: Response) => send(res, service.recordRecycling(id(req), Number(req.params.itemId), req.body ?? {}));
export const complete = (req: Request, res: Response) => send(res, service.complete(id(req)));
