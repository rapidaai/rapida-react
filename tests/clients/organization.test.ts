const mockWithAuthContext = jest.fn().mockReturnValue({ auth: "metadata" });

jest.mock("@/rapida/clients", () => ({
  WithAuthContext: (...args: unknown[]) => mockWithAuthContext(...args),
}));

import {
  CreateOrganization,
  UpdateOrganization,
  ListOrganizations,
  ListOrganizationAuditEvents,
} from "@/rapida/clients/organization";
import {
  CreateOrganizationRequest,
  UpdateOrganizationRequest,
  ListOrganizationsRequest,
  ListOrganizationAuditEventsRequest,
} from "@/rapida/clients/protos/web-api_pb";
import { ConnectionConfig } from "@/rapida/types/connection-config";
import { UserAuthInfo } from "@/rapida/clients";

describe("organization contact details", () => {
  const auth = { authorization: "user-token", "x-auth-id": "101" };

  beforeEach(() => jest.clearAllMocks());

  it("sends contact fields when creating an organization", () => {
    const rpc = jest.fn().mockReturnValue({ cancel: jest.fn() });
    const connection = { organizationClient: { createOrganization: rpc } } as unknown as ConnectionConfig;
    const callback = jest.fn();

    const result = CreateOrganization(connection, "Acme", "agency", "Software", auth, callback,
      "billing@example.com", "Contact", "+1 555 0100");

    const request = CreateOrganizationRequest.deserializeBinary(rpc.mock.calls[0][0].serializeBinary());
    expect(request.getOrganizationname()).toBe("Acme");
    expect(request.getOrganizationsize()).toBe("agency");
    expect(request.getOrganizationcontact()).toBe("billing@example.com");
    expect(request.getOrganizationcontactname()).toBe("Contact");
    expect(request.getOrganizationcontactphone()).toBe("+1 555 0100");
    expect(rpc).toHaveBeenCalledWith(expect.any(CreateOrganizationRequest), { auth: "metadata" }, callback);
    expect(result).toBe(rpc.mock.results[0].value);
  });

  it("keeps optional contacts absent for the existing create call signature", () => {
    const rpc = jest.fn();
    CreateOrganization({ organizationClient: { createOrganization: rpc } } as unknown as ConnectionConfig,
      "Acme", "agency", "Software", auth, jest.fn());

    const request = CreateOrganizationRequest.deserializeBinary(rpc.mock.calls[0][0].serializeBinary());
    expect(request.hasOrganizationcontact()).toBe(false);
    expect(request.hasOrganizationcontactname()).toBe(false);
    expect(request.hasOrganizationcontactphone()).toBe(false);
  });

  it("updates the organization type and contact while explicitly clearing a phone", () => {
    const rpc = jest.fn();
    UpdateOrganization({ organizationClient: { updateOrganization: rpc } } as unknown as ConnectionConfig,
      "9007199254740993", auth, jest.fn(), undefined, undefined, "billing@example.com",
      "enterprise", "Contact", "");

    const request = UpdateOrganizationRequest.deserializeBinary(rpc.mock.calls[0][0].serializeBinary());
    expect(request.getOrganizationid()).toBe("9007199254740993");
    expect(request.hasOrganizationname()).toBe(false);
    expect(request.hasOrganizationindustry()).toBe(false);
    expect(request.getOrganizationcontact()).toBe("billing@example.com");
    expect(request.getOrganizationsize()).toBe("enterprise");
    expect(request.getOrganizationcontactname()).toBe("Contact");
    expect(request.hasOrganizationcontactphone()).toBe(true);
    expect(request.getOrganizationcontactphone()).toBe("");
  });

  it("keeps omitted update fields absent", () => {
    const rpc = jest.fn();
    UpdateOrganization({ organizationClient: { updateOrganization: rpc } } as unknown as ConnectionConfig,
      "201", auth, jest.fn(), "Renamed");

    const request = UpdateOrganizationRequest.deserializeBinary(rpc.mock.calls[0][0].serializeBinary());
    expect(request.getOrganizationname()).toBe("Renamed");
    expect(request.hasOrganizationcontact()).toBe(false);
    expect(request.hasOrganizationsize()).toBe(false);
    expect(request.hasOrganizationcontactname()).toBe(false);
    expect(request.hasOrganizationcontactphone()).toBe(false);
  });
});

const cases: Array<{
  name: string;
  method: string;
  invoke: (connection: ConnectionConfig, request: any, auth?: UserAuthInfo) => Promise<unknown>;
  request: any;
}> = [
  { name: "ListOrganizations", method: "listOrganizations", invoke: ListOrganizations, request: new ListOrganizationsRequest() },
  { name: "ListOrganizationAuditEvents", method: "listOrganizationAuditEvents", invoke: ListOrganizationAuditEvents, request: new ListOrganizationAuditEventsRequest() },
];

describe.each(cases)("$name", ({ method, invoke, request }) => {
  beforeEach(() => jest.clearAllMocks());

  it("forwards the request with connection authentication", async () => {
    const response = { success: true };
    const rpc = jest.fn((_request, _metadata, callback) => callback(null, response));
    const connection = {
      auth: { authorization: "connection-token", "x-auth-id": "101" },
      organizationClient: { [method]: rpc },
    } as unknown as ConnectionConfig;

    await expect(invoke(connection, request)).resolves.toBe(response);
    expect(rpc).toHaveBeenCalledWith(request, { auth: "metadata" }, expect.any(Function));
    expect(mockWithAuthContext).toHaveBeenCalledWith(connection.auth);
  });

  it("uses fallback authentication and rejects transport failures", async () => {
    const failure = { code: 7, message: "permission denied" };
    const rpc = jest.fn((_request, _metadata, callback) => callback(failure, null));
    const connection = { organizationClient: { [method]: rpc } } as unknown as ConnectionConfig;
    const auth = { authorization: "fallback-token", "x-auth-id": "101" };

    await expect(invoke(connection, request, auth)).rejects.toBe(failure);
    expect(mockWithAuthContext).toHaveBeenCalledWith(auth);
  });
});
