const mockWithAuthContext = jest.fn().mockReturnValue({ auth: "metadata" });

jest.mock("@/rapida/clients", () => ({
  WithAuthContext: (...args: unknown[]) => mockWithAuthContext(...args),
}));

import {
  GetAllAddons,
  GetBillingOverview,
  ListInvoices,
  CreateCheckoutSession,
  CreateBillingManagementSession,
} from "@/rapida/clients/billing";
import {
  CreateProductUsage,
  GetProductUsages,
  GetOrganizationUsages,
  GetOrganizationUsageSummary,
} from "@/rapida/clients/product-usage";
import * as messages from "@/rapida/clients/protos/billing-api_pb";
import { Criteria, Paginate } from "@/rapida/clients/protos/common_pb";
import { ConnectionConfig } from "@/rapida/types/connection-config";
import { UserAuthInfo } from "@/rapida/clients";

const cases: Array<{
  name: string;
  client: string;
  method: string;
  invoke: (connection: ConnectionConfig, request: any, auth?: UserAuthInfo) => Promise<unknown>;
  request: any;
}> = [
  { name: "GetAllAddons", client: "billingClient", method: "getAllAddons", invoke: GetAllAddons, request: new messages.GetAllAddonsRequest() },
  { name: "GetBillingOverview", client: "billingClient", method: "getBillingOverview", invoke: GetBillingOverview, request: new messages.GetBillingOverviewRequest() },
  { name: "ListInvoices", client: "billingClient", method: "listInvoices", invoke: ListInvoices, request: new messages.ListInvoicesRequest() },
  { name: "CreateCheckoutSession", client: "billingClient", method: "createCheckoutSession", invoke: CreateCheckoutSession, request: new messages.CreateCheckoutSessionRequest() },
  { name: "CreateBillingManagementSession", client: "billingClient", method: "createBillingManagementSession", invoke: CreateBillingManagementSession, request: new messages.CreateBillingManagementSessionRequest() },
  { name: "CreateProductUsage", client: "productUsageClient", method: "createProductUsage", invoke: CreateProductUsage, request: new messages.CreateProductUsageRequest() },
  { name: "GetProductUsages", client: "productUsageClient", method: "getProductUsages", invoke: GetProductUsages, request: new messages.GetProductUsagesRequest() },
  { name: "GetOrganizationUsages", client: "productUsageClient", method: "getOrganizationUsages", invoke: GetOrganizationUsages, request: new messages.GetOrganizationUsagesRequest() },
  { name: "GetOrganizationUsageSummary", client: "productUsageClient", method: "getOrganizationUsageSummary", invoke: GetOrganizationUsageSummary, request: new messages.GetOrganizationUsageSummaryRequest() },
];

describe.each(cases)("$name", ({ client, method, invoke, request }) => {
  beforeEach(() => jest.clearAllMocks());

  it("forwards the generated request with connection authentication", async () => {
    const response = { success: true };
    const rpc = jest.fn((_request, _metadata, callback) => callback(null, response));
    const connection = {
      auth: { authorization: "connection-token", "x-auth-id": "101", "x-organization-id": "201" },
      [client]: { [method]: rpc },
    } as unknown as ConnectionConfig;

    await expect(invoke(connection, request, { authorization: "fallback-token", "x-auth-id": "102" })).resolves.toBe(response);
    expect(mockWithAuthContext).toHaveBeenCalledWith(connection.auth);
    expect(rpc).toHaveBeenCalledWith(request, { auth: "metadata" }, expect.any(Function));
  });

  it("uses fallback authentication and preserves transport errors", async () => {
    const failure = { code: 7, message: "permission denied" };
    const rpc = jest.fn((_request, _metadata, callback) => callback(failure, null));
    const connection = { [client]: { [method]: rpc } } as unknown as ConnectionConfig;
    const auth = { authorization: "fallback-token", "x-auth-id": "101" };

    await expect(invoke(connection, request, auth)).rejects.toBe(failure);
    expect(mockWithAuthContext).toHaveBeenCalledWith(auth);
  });
});

describe("billing request contracts", () => {
  it("preserves invoice criteria and pagination", async () => {
    const request = new messages.ListInvoicesRequest();
    const criteria = new Criteria();
    criteria.setKey("status");
    criteria.setLogic("=");
    criteria.setValue("PAID");
    const paginate = new Paginate();
    paginate.setPage(2);
    paginate.setPagesize(20);
    request.setCriteriasList([criteria]);
    request.setPaginate(paginate);
    const rpc = jest.fn((received, _metadata, callback) => {
      const decoded = messages.ListInvoicesRequest.deserializeBinary(received.serializeBinary());
      expect(decoded.getCriteriasList()[0].toObject()).toEqual(criteria.toObject());
      expect(decoded.getPaginate()?.toObject()).toEqual(paginate.toObject());
      callback(null, new messages.ListInvoicesResponse());
    });

    await ListInvoices({ billingClient: { listInvoices: rpc } } as unknown as ConnectionConfig, request);
  });

  it("forwards checkout parameters and the caller's idempotency key unchanged", async () => {
    const request = new messages.CreateCheckoutSessionRequest();
    request.setPlanslug("scale");
    request.setBillinginterval("monthly");
    request.setIdempotencykey("123e4567-e89b-42d3-a456-426614174000");
    const rpc = jest.fn((received, _metadata, callback) => {
      const decoded = messages.CreateCheckoutSessionRequest.deserializeBinary(received.serializeBinary());
      expect(decoded.toObject()).toEqual({
        planslug: "scale",
        billinginterval: "monthly",
        idempotencykey: "123e4567-e89b-42d3-a456-426614174000",
      });
      callback(null, new messages.CreateCheckoutSessionResponse());
    });

    await CreateCheckoutSession({ billingClient: { createCheckoutSession: rpc } } as unknown as ConnectionConfig, request);
  });
});
