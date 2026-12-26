import {
  GetAllPlansRequest,
  GetAllPlansResponse,
  GetSubscriptionRequest,
  GetSubscriptionResponse,
  GetAllAddonsRequest,
  GetAllAddonsResponse,
  GetBillingOverviewRequest,
  GetBillingOverviewResponse,
  ListInvoicesRequest,
  ListInvoicesResponse,
  CreateCheckoutSessionRequest,
  CreateCheckoutSessionResponse,
  CreateBillingManagementSessionRequest,
  CreateBillingManagementSessionResponse,
} from "./protos/billing-api_pb";
import {
  UserAuthInfo,
  ClientAuthInfo,
  WithAuthContext,
} from "@/rapida/clients";
import { ServiceError } from "@/rapida/clients/types";
import { ConnectionConfig } from "@/rapida/types/connection-config";

export function GetAllPlans(
  connectionConfig: ConnectionConfig,
  authHeader: ClientAuthInfo | UserAuthInfo,
  cb: (
    err: ServiceError | null,
    response: GetAllPlansResponse | null
  ) => void
) {
  const requestObject = new GetAllPlansRequest();
  return connectionConfig.billingClient.getAllPlans(
    requestObject,
    WithAuthContext(authHeader),
    cb
  );
}

export function GetSubscription(
  connectionConfig: ConnectionConfig,
  authHeader: ClientAuthInfo | UserAuthInfo,
  cb: (
    err: ServiceError | null,
    response: GetSubscriptionResponse | null
  ) => void
) {
  const requestObject = new GetSubscriptionRequest();
  return connectionConfig.billingClient.getSubscription(
    requestObject,
    WithAuthContext(authHeader),
    cb
  );
}

export function GetAllAddons(
  connectionConfig: ConnectionConfig,
  request: GetAllAddonsRequest,
  authHeader?: UserAuthInfo
): Promise<GetAllAddonsResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.billingClient.getAllAddons(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: GetAllAddonsResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function GetBillingOverview(
  connectionConfig: ConnectionConfig,
  request: GetBillingOverviewRequest,
  authHeader?: UserAuthInfo
): Promise<GetBillingOverviewResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.billingClient.getBillingOverview(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: GetBillingOverviewResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function ListInvoices(
  connectionConfig: ConnectionConfig,
  request: ListInvoicesRequest,
  authHeader?: UserAuthInfo
): Promise<ListInvoicesResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.billingClient.listInvoices(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: ListInvoicesResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function CreateCheckoutSession(
  connectionConfig: ConnectionConfig,
  request: CreateCheckoutSessionRequest,
  authHeader?: UserAuthInfo
): Promise<CreateCheckoutSessionResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.billingClient.createCheckoutSession(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: CreateCheckoutSessionResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function CreateBillingManagementSession(
  connectionConfig: ConnectionConfig,
  request: CreateBillingManagementSessionRequest,
  authHeader?: UserAuthInfo
): Promise<CreateBillingManagementSessionResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.billingClient.createBillingManagementSession(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: CreateBillingManagementSessionResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}
