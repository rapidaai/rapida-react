// package: billing_api
// file: billing-api.proto

import * as billing_api_pb from "./billing-api_pb";
import {grpc} from "@improbable-eng/grpc-web";

type BillingServiceGetAllPlans = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetAllPlansRequest;
  readonly responseType: typeof billing_api_pb.GetAllPlansResponse;
};

type BillingServiceGetAllAddons = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetAllAddonsRequest;
  readonly responseType: typeof billing_api_pb.GetAllAddonsResponse;
};

type BillingServiceGetSubscription = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetSubscriptionRequest;
  readonly responseType: typeof billing_api_pb.GetSubscriptionResponse;
};

type BillingServiceGetBillingOverview = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetBillingOverviewRequest;
  readonly responseType: typeof billing_api_pb.GetBillingOverviewResponse;
};

type BillingServiceListInvoices = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.ListInvoicesRequest;
  readonly responseType: typeof billing_api_pb.ListInvoicesResponse;
};

type BillingServiceCreateCheckoutSession = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.CreateCheckoutSessionRequest;
  readonly responseType: typeof billing_api_pb.CreateCheckoutSessionResponse;
};

type BillingServiceCreateBillingManagementSession = {
  readonly methodName: string;
  readonly service: typeof BillingService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.CreateBillingManagementSessionRequest;
  readonly responseType: typeof billing_api_pb.CreateBillingManagementSessionResponse;
};

export class BillingService {
  static readonly serviceName: string;
  static readonly GetAllPlans: BillingServiceGetAllPlans;
  static readonly GetAllAddons: BillingServiceGetAllAddons;
  static readonly GetSubscription: BillingServiceGetSubscription;
  static readonly GetBillingOverview: BillingServiceGetBillingOverview;
  static readonly ListInvoices: BillingServiceListInvoices;
  static readonly CreateCheckoutSession: BillingServiceCreateCheckoutSession;
  static readonly CreateBillingManagementSession: BillingServiceCreateBillingManagementSession;
}

type ProductUsageServiceCreateProductUsage = {
  readonly methodName: string;
  readonly service: typeof ProductUsageService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.CreateProductUsageRequest;
  readonly responseType: typeof billing_api_pb.GetProductUsageResponse;
};

type ProductUsageServiceGetProductUsages = {
  readonly methodName: string;
  readonly service: typeof ProductUsageService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetProductUsagesRequest;
  readonly responseType: typeof billing_api_pb.GetUsagesResponse;
};

type ProductUsageServiceGetOrganizationUsages = {
  readonly methodName: string;
  readonly service: typeof ProductUsageService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetOrganizationUsagesRequest;
  readonly responseType: typeof billing_api_pb.GetUsagesResponse;
};

type ProductUsageServiceGetOrganizationUsageSummary = {
  readonly methodName: string;
  readonly service: typeof ProductUsageService;
  readonly requestStream: false;
  readonly responseStream: false;
  readonly requestType: typeof billing_api_pb.GetOrganizationUsageSummaryRequest;
  readonly responseType: typeof billing_api_pb.GetOrganizationUsageSummaryResponse;
};

export class ProductUsageService {
  static readonly serviceName: string;
  static readonly CreateProductUsage: ProductUsageServiceCreateProductUsage;
  static readonly GetProductUsages: ProductUsageServiceGetProductUsages;
  static readonly GetOrganizationUsages: ProductUsageServiceGetOrganizationUsages;
  static readonly GetOrganizationUsageSummary: ProductUsageServiceGetOrganizationUsageSummary;
}

export type ServiceError = { message: string, code: number; metadata: grpc.Metadata }
export type Status = { details: string, code: number; metadata: grpc.Metadata }

interface UnaryResponse {
  cancel(): void;
}
interface ResponseStream<T> {
  cancel(): void;
  on(type: 'data', handler: (message: T) => void): ResponseStream<T>;
  on(type: 'end', handler: (status?: Status) => void): ResponseStream<T>;
  on(type: 'status', handler: (status: Status) => void): ResponseStream<T>;
}
interface RequestStream<T> {
  write(message: T): RequestStream<T>;
  end(): void;
  cancel(): void;
  on(type: 'end', handler: (status?: Status) => void): RequestStream<T>;
  on(type: 'status', handler: (status: Status) => void): RequestStream<T>;
}
interface BidirectionalStream<ReqT, ResT> {
  write(message: ReqT): BidirectionalStream<ReqT, ResT>;
  end(): void;
  cancel(): void;
  on(type: 'data', handler: (message: ResT) => void): BidirectionalStream<ReqT, ResT>;
  on(type: 'end', handler: (status?: Status) => void): BidirectionalStream<ReqT, ResT>;
  on(type: 'status', handler: (status: Status) => void): BidirectionalStream<ReqT, ResT>;
}

export class BillingServiceClient {
  readonly serviceHost: string;

  constructor(serviceHost: string, options?: grpc.RpcOptions);
  getAllPlans(
    requestMessage: billing_api_pb.GetAllPlansRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetAllPlansResponse|null) => void
  ): UnaryResponse;
  getAllPlans(
    requestMessage: billing_api_pb.GetAllPlansRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetAllPlansResponse|null) => void
  ): UnaryResponse;
  getAllAddons(
    requestMessage: billing_api_pb.GetAllAddonsRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetAllAddonsResponse|null) => void
  ): UnaryResponse;
  getAllAddons(
    requestMessage: billing_api_pb.GetAllAddonsRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetAllAddonsResponse|null) => void
  ): UnaryResponse;
  getSubscription(
    requestMessage: billing_api_pb.GetSubscriptionRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetSubscriptionResponse|null) => void
  ): UnaryResponse;
  getSubscription(
    requestMessage: billing_api_pb.GetSubscriptionRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetSubscriptionResponse|null) => void
  ): UnaryResponse;
  getBillingOverview(
    requestMessage: billing_api_pb.GetBillingOverviewRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetBillingOverviewResponse|null) => void
  ): UnaryResponse;
  getBillingOverview(
    requestMessage: billing_api_pb.GetBillingOverviewRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetBillingOverviewResponse|null) => void
  ): UnaryResponse;
  listInvoices(
    requestMessage: billing_api_pb.ListInvoicesRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.ListInvoicesResponse|null) => void
  ): UnaryResponse;
  listInvoices(
    requestMessage: billing_api_pb.ListInvoicesRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.ListInvoicesResponse|null) => void
  ): UnaryResponse;
  createCheckoutSession(
    requestMessage: billing_api_pb.CreateCheckoutSessionRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.CreateCheckoutSessionResponse|null) => void
  ): UnaryResponse;
  createCheckoutSession(
    requestMessage: billing_api_pb.CreateCheckoutSessionRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.CreateCheckoutSessionResponse|null) => void
  ): UnaryResponse;
  createBillingManagementSession(
    requestMessage: billing_api_pb.CreateBillingManagementSessionRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.CreateBillingManagementSessionResponse|null) => void
  ): UnaryResponse;
  createBillingManagementSession(
    requestMessage: billing_api_pb.CreateBillingManagementSessionRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.CreateBillingManagementSessionResponse|null) => void
  ): UnaryResponse;
}

export class ProductUsageServiceClient {
  readonly serviceHost: string;

  constructor(serviceHost: string, options?: grpc.RpcOptions);
  createProductUsage(
    requestMessage: billing_api_pb.CreateProductUsageRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetProductUsageResponse|null) => void
  ): UnaryResponse;
  createProductUsage(
    requestMessage: billing_api_pb.CreateProductUsageRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetProductUsageResponse|null) => void
  ): UnaryResponse;
  getProductUsages(
    requestMessage: billing_api_pb.GetProductUsagesRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetUsagesResponse|null) => void
  ): UnaryResponse;
  getProductUsages(
    requestMessage: billing_api_pb.GetProductUsagesRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetUsagesResponse|null) => void
  ): UnaryResponse;
  getOrganizationUsages(
    requestMessage: billing_api_pb.GetOrganizationUsagesRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetUsagesResponse|null) => void
  ): UnaryResponse;
  getOrganizationUsages(
    requestMessage: billing_api_pb.GetOrganizationUsagesRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetUsagesResponse|null) => void
  ): UnaryResponse;
  getOrganizationUsageSummary(
    requestMessage: billing_api_pb.GetOrganizationUsageSummaryRequest,
    metadata: grpc.Metadata,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetOrganizationUsageSummaryResponse|null) => void
  ): UnaryResponse;
  getOrganizationUsageSummary(
    requestMessage: billing_api_pb.GetOrganizationUsageSummaryRequest,
    callback: (error: ServiceError|null, responseMessage: billing_api_pb.GetOrganizationUsageSummaryResponse|null) => void
  ): UnaryResponse;
}

