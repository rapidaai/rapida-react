import type {
  CreateProductUsageRequest,
  GetProductUsageResponse,
  GetProductUsagesRequest,
  GetOrganizationUsagesRequest,
  GetUsagesResponse,
  GetOrganizationUsageSummaryRequest,
  GetOrganizationUsageSummaryResponse,
} from "./protos/billing-api_pb";
import { ClientAuthInfo, UserAuthInfo, WithAuthContext } from "@/rapida/clients";
import { ServiceError } from "@/rapida/clients/types";
import { ConnectionConfig } from "@/rapida/types/connection-config";

export function CreateProductUsage(
  connectionConfig: ConnectionConfig,
  request: CreateProductUsageRequest,
  authHeader?: ClientAuthInfo | UserAuthInfo
): Promise<GetProductUsageResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.productUsageClient.createProductUsage(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: GetProductUsageResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function GetProductUsages(
  connectionConfig: ConnectionConfig,
  request: GetProductUsagesRequest,
  authHeader?: ClientAuthInfo | UserAuthInfo
): Promise<GetUsagesResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.productUsageClient.getProductUsages(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: GetUsagesResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function GetOrganizationUsages(
  connectionConfig: ConnectionConfig,
  request: GetOrganizationUsagesRequest,
  authHeader?: ClientAuthInfo | UserAuthInfo
): Promise<GetUsagesResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.productUsageClient.getOrganizationUsages(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: GetUsagesResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}

export function GetOrganizationUsageSummary(
  connectionConfig: ConnectionConfig,
  request: GetOrganizationUsageSummaryRequest,
  authHeader?: ClientAuthInfo | UserAuthInfo
): Promise<GetOrganizationUsageSummaryResponse> {
  return new Promise((resolve, reject) => {
    connectionConfig.productUsageClient.getOrganizationUsageSummary(
      request,
      WithAuthContext(connectionConfig.auth || authHeader),
      (error: ServiceError | null, response: GetOrganizationUsageSummaryResponse | null) => {
        if (error) reject(error);
        else resolve(response!);
      }
    );
  });
}
