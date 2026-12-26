// package: billing_api
// file: billing-api.proto

import * as jspb from "google-protobuf";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";
import * as common_pb from "./common_pb";

export class Money extends jspb.Message {
  getAmountminor(): number;
  setAmountminor(value: number): void;

  getCurrency(): string;
  setCurrency(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Money.AsObject;
  static toObject(includeInstance: boolean, msg: Money): Money.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Money, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Money;
  static deserializeBinaryFromReader(message: Money, reader: jspb.BinaryReader): Money;
}

export namespace Money {
  export type AsObject = {
    amountminor: number,
    currency: string,
  }
}

export class BillingPlanQuota extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getResourcetype(): string;
  setResourcetype(value: string): void;

  getQuotalimit(): number;
  setQuotalimit(value: number): void;

  getUnit(): string;
  setUnit(value: string): void;

  getAllowancekind(): string;
  setAllowancekind(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingPlanQuota.AsObject;
  static toObject(includeInstance: boolean, msg: BillingPlanQuota): BillingPlanQuota.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingPlanQuota, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingPlanQuota;
  static deserializeBinaryFromReader(message: BillingPlanQuota, reader: jspb.BinaryReader): BillingPlanQuota;
}

export namespace BillingPlanQuota {
  export type AsObject = {
    id: string,
    resourcetype: string,
    quotalimit: number,
    unit: string,
    allowancekind: string,
  }
}

export class ProductUsage extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getProjectid(): string;
  setProjectid(value: string): void;

  getUsagetype(): string;
  setUsagetype(value: string): void;

  getUsages(): number;
  setUsages(value: number): void;

  getUnit(): string;
  setUnit(value: string): void;

  hasOccurredat(): boolean;
  clearOccurredat(): void;
  getOccurredat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setOccurredat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProductUsage.AsObject;
  static toObject(includeInstance: boolean, msg: ProductUsage): ProductUsage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ProductUsage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProductUsage;
  static deserializeBinaryFromReader(message: ProductUsage, reader: jspb.BinaryReader): ProductUsage;
}

export namespace ProductUsage {
  export type AsObject = {
    id: string,
    projectid: string,
    usagetype: string,
    usages: number,
    unit: string,
    occurredat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export class CreateProductUsageRequest extends jspb.Message {
  getUsagetype(): string;
  setUsagetype(value: string): void;

  getUsages(): number;
  setUsages(value: number): void;

  getUnit(): string;
  setUnit(value: string): void;

  hasOccurredat(): boolean;
  clearOccurredat(): void;
  getOccurredat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setOccurredat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateProductUsageRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateProductUsageRequest): CreateProductUsageRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateProductUsageRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateProductUsageRequest;
  static deserializeBinaryFromReader(message: CreateProductUsageRequest, reader: jspb.BinaryReader): CreateProductUsageRequest;
}

export namespace CreateProductUsageRequest {
  export type AsObject = {
    usagetype: string,
    usages: number,
    unit: string,
    occurredat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export class GetProductUsageResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  hasData(): boolean;
  clearData(): void;
  getData(): ProductUsage | undefined;
  setData(value?: ProductUsage): void;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetProductUsageResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetProductUsageResponse): GetProductUsageResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetProductUsageResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetProductUsageResponse;
  static deserializeBinaryFromReader(message: GetProductUsageResponse, reader: jspb.BinaryReader): GetProductUsageResponse;
}

export namespace GetProductUsageResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    data?: ProductUsage.AsObject,
    error?: common_pb.Error.AsObject,
  }
}

export class GetProductUsagesRequest extends jspb.Message {
  getUsagetype(): string;
  setUsagetype(value: string): void;

  hasPaginate(): boolean;
  clearPaginate(): void;
  getPaginate(): common_pb.Paginate | undefined;
  setPaginate(value?: common_pb.Paginate): void;

  clearCriteriasList(): void;
  getCriteriasList(): Array<common_pb.Criteria>;
  setCriteriasList(value: Array<common_pb.Criteria>): void;
  addCriterias(value?: common_pb.Criteria, index?: number): common_pb.Criteria;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetProductUsagesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetProductUsagesRequest): GetProductUsagesRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetProductUsagesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetProductUsagesRequest;
  static deserializeBinaryFromReader(message: GetProductUsagesRequest, reader: jspb.BinaryReader): GetProductUsagesRequest;
}

export namespace GetProductUsagesRequest {
  export type AsObject = {
    usagetype: string,
    paginate?: common_pb.Paginate.AsObject,
    criteriasList: Array<common_pb.Criteria.AsObject>,
  }
}

export class GetOrganizationUsagesRequest extends jspb.Message {
  hasPaginate(): boolean;
  clearPaginate(): void;
  getPaginate(): common_pb.Paginate | undefined;
  setPaginate(value?: common_pb.Paginate): void;

  clearCriteriasList(): void;
  getCriteriasList(): Array<common_pb.Criteria>;
  setCriteriasList(value: Array<common_pb.Criteria>): void;
  addCriterias(value?: common_pb.Criteria, index?: number): common_pb.Criteria;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetOrganizationUsagesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetOrganizationUsagesRequest): GetOrganizationUsagesRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetOrganizationUsagesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetOrganizationUsagesRequest;
  static deserializeBinaryFromReader(message: GetOrganizationUsagesRequest, reader: jspb.BinaryReader): GetOrganizationUsagesRequest;
}

export namespace GetOrganizationUsagesRequest {
  export type AsObject = {
    paginate?: common_pb.Paginate.AsObject,
    criteriasList: Array<common_pb.Criteria.AsObject>,
  }
}

export class GetUsagesResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  clearDataList(): void;
  getDataList(): Array<ProductUsage>;
  setDataList(value: Array<ProductUsage>): void;
  addData(value?: ProductUsage, index?: number): ProductUsage;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  hasPaginated(): boolean;
  clearPaginated(): void;
  getPaginated(): common_pb.Paginated | undefined;
  setPaginated(value?: common_pb.Paginated): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUsagesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetUsagesResponse): GetUsagesResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetUsagesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUsagesResponse;
  static deserializeBinaryFromReader(message: GetUsagesResponse, reader: jspb.BinaryReader): GetUsagesResponse;
}

export namespace GetUsagesResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    dataList: Array<ProductUsage.AsObject>,
    error?: common_pb.Error.AsObject,
    paginated?: common_pb.Paginated.AsObject,
  }
}

export class GetOrganizationUsageSummaryRequest extends jspb.Message {
  clearCriteriasList(): void;
  getCriteriasList(): Array<common_pb.Criteria>;
  setCriteriasList(value: Array<common_pb.Criteria>): void;
  addCriterias(value?: common_pb.Criteria, index?: number): common_pb.Criteria;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetOrganizationUsageSummaryRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetOrganizationUsageSummaryRequest): GetOrganizationUsageSummaryRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetOrganizationUsageSummaryRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetOrganizationUsageSummaryRequest;
  static deserializeBinaryFromReader(message: GetOrganizationUsageSummaryRequest, reader: jspb.BinaryReader): GetOrganizationUsageSummaryRequest;
}

export namespace GetOrganizationUsageSummaryRequest {
  export type AsObject = {
    criteriasList: Array<common_pb.Criteria.AsObject>,
  }
}

export class UsageTotal extends jspb.Message {
  getProjectid(): string;
  setProjectid(value: string): void;

  getUsagetype(): string;
  setUsagetype(value: string): void;

  getUnit(): string;
  setUnit(value: string): void;

  getTotal(): number;
  setTotal(value: number): void;

  getEventcount(): number;
  setEventcount(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UsageTotal.AsObject;
  static toObject(includeInstance: boolean, msg: UsageTotal): UsageTotal.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UsageTotal, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UsageTotal;
  static deserializeBinaryFromReader(message: UsageTotal, reader: jspb.BinaryReader): UsageTotal;
}

export namespace UsageTotal {
  export type AsObject = {
    projectid: string,
    usagetype: string,
    unit: string,
    total: number,
    eventcount: number,
  }
}

export class GetOrganizationUsageSummaryResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  clearDataList(): void;
  getDataList(): Array<UsageTotal>;
  setDataList(value: Array<UsageTotal>): void;
  addData(value?: UsageTotal, index?: number): UsageTotal;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  clearUnmeasuredmeasuresList(): void;
  getUnmeasuredmeasuresList(): Array<string>;
  setUnmeasuredmeasuresList(value: Array<string>): void;
  addUnmeasuredmeasures(value: string, index?: number): string;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetOrganizationUsageSummaryResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetOrganizationUsageSummaryResponse): GetOrganizationUsageSummaryResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetOrganizationUsageSummaryResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetOrganizationUsageSummaryResponse;
  static deserializeBinaryFromReader(message: GetOrganizationUsageSummaryResponse, reader: jspb.BinaryReader): GetOrganizationUsageSummaryResponse;
}

export namespace GetOrganizationUsageSummaryResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    dataList: Array<UsageTotal.AsObject>,
    error?: common_pb.Error.AsObject,
    unmeasuredmeasuresList: Array<string>,
  }
}

export class BillingPlan extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getSlug(): string;
  setSlug(value: string): void;

  getDescription(): string;
  setDescription(value: string): void;

  getIsdefault(): boolean;
  setIsdefault(value: boolean): void;

  getIsactive(): boolean;
  setIsactive(value: boolean): void;

  getSortorder(): number;
  setSortorder(value: number): void;

  getPricemonthly(): number;
  setPricemonthly(value: number): void;

  getPriceyearly(): number;
  setPriceyearly(value: number): void;

  getCurrency(): string;
  setCurrency(value: string): void;

  clearQuotasList(): void;
  getQuotasList(): Array<BillingPlanQuota>;
  setQuotasList(value: Array<BillingPlanQuota>): void;
  addQuotas(value?: BillingPlanQuota, index?: number): BillingPlanQuota;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingPlan.AsObject;
  static toObject(includeInstance: boolean, msg: BillingPlan): BillingPlan.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingPlan, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingPlan;
  static deserializeBinaryFromReader(message: BillingPlan, reader: jspb.BinaryReader): BillingPlan;
}

export namespace BillingPlan {
  export type AsObject = {
    id: string,
    name: string,
    slug: string,
    description: string,
    isdefault: boolean,
    isactive: boolean,
    sortorder: number,
    pricemonthly: number,
    priceyearly: number,
    currency: string,
    quotasList: Array<BillingPlanQuota.AsObject>,
  }
}

export class BillingAddon extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getName(): string;
  setName(value: string): void;

  getSlug(): string;
  setSlug(value: string): void;

  getDescription(): string;
  setDescription(value: string): void;

  getIsactive(): boolean;
  setIsactive(value: boolean): void;

  getSortorder(): number;
  setSortorder(value: number): void;

  getPricemonthly(): number;
  setPricemonthly(value: number): void;

  getPriceyearly(): number;
  setPriceyearly(value: number): void;

  getCurrency(): string;
  setCurrency(value: string): void;

  clearQuotasList(): void;
  getQuotasList(): Array<BillingPlanQuota>;
  setQuotasList(value: Array<BillingPlanQuota>): void;
  addQuotas(value?: BillingPlanQuota, index?: number): BillingPlanQuota;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingAddon.AsObject;
  static toObject(includeInstance: boolean, msg: BillingAddon): BillingAddon.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingAddon, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingAddon;
  static deserializeBinaryFromReader(message: BillingAddon, reader: jspb.BinaryReader): BillingAddon;
}

export namespace BillingAddon {
  export type AsObject = {
    id: string,
    name: string,
    slug: string,
    description: string,
    isactive: boolean,
    sortorder: number,
    pricemonthly: number,
    priceyearly: number,
    currency: string,
    quotasList: Array<BillingPlanQuota.AsObject>,
  }
}

export class BillingSubscriptionAddon extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  hasAddon(): boolean;
  clearAddon(): void;
  getAddon(): BillingAddon | undefined;
  setAddon(value?: BillingAddon): void;

  getQuantity(): number;
  setQuantity(value: number): void;

  getBillinginterval(): string;
  setBillinginterval(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingSubscriptionAddon.AsObject;
  static toObject(includeInstance: boolean, msg: BillingSubscriptionAddon): BillingSubscriptionAddon.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingSubscriptionAddon, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingSubscriptionAddon;
  static deserializeBinaryFromReader(message: BillingSubscriptionAddon, reader: jspb.BinaryReader): BillingSubscriptionAddon;
}

export namespace BillingSubscriptionAddon {
  export type AsObject = {
    id: string,
    addon?: BillingAddon.AsObject,
    quantity: number,
    billinginterval: string,
  }
}

export class PendingPlanChange extends jspb.Message {
  getKind(): string;
  setKind(value: string): void;

  getPlanslug(): string;
  setPlanslug(value: string): void;

  hasEffectiveat(): boolean;
  clearEffectiveat(): void;
  getEffectiveat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setEffectiveat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PendingPlanChange.AsObject;
  static toObject(includeInstance: boolean, msg: PendingPlanChange): PendingPlanChange.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PendingPlanChange, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PendingPlanChange;
  static deserializeBinaryFromReader(message: PendingPlanChange, reader: jspb.BinaryReader): PendingPlanChange;
}

export namespace PendingPlanChange {
  export type AsObject = {
    kind: string,
    planslug: string,
    effectiveat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export class BillingSubscription extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getOrganizationid(): string;
  setOrganizationid(value: string): void;

  getBillingplanid(): string;
  setBillingplanid(value: string): void;

  getStatus(): string;
  setStatus(value: string): void;

  getBillinginterval(): string;
  setBillinginterval(value: string): void;

  hasCurrentperiodstart(): boolean;
  clearCurrentperiodstart(): void;
  getCurrentperiodstart(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setCurrentperiodstart(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasCurrentperiodend(): boolean;
  clearCurrentperiodend(): void;
  getCurrentperiodend(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setCurrentperiodend(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasPlan(): boolean;
  clearPlan(): void;
  getPlan(): BillingPlan | undefined;
  setPlan(value?: BillingPlan): void;

  hasCreateddate(): boolean;
  clearCreateddate(): void;
  getCreateddate(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setCreateddate(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasUpdateddate(): boolean;
  clearUpdateddate(): void;
  getUpdateddate(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setUpdateddate(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getSubscriptionstate(): string;
  setSubscriptionstate(value: string): void;

  getCancelatperiodend(): boolean;
  setCancelatperiodend(value: boolean): void;

  hasPendingchange(): boolean;
  clearPendingchange(): void;
  getPendingchange(): PendingPlanChange | undefined;
  setPendingchange(value?: PendingPlanChange): void;

  clearAddonsList(): void;
  getAddonsList(): Array<BillingSubscriptionAddon>;
  setAddonsList(value: Array<BillingSubscriptionAddon>): void;
  addAddons(value?: BillingSubscriptionAddon, index?: number): BillingSubscriptionAddon;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingSubscription.AsObject;
  static toObject(includeInstance: boolean, msg: BillingSubscription): BillingSubscription.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingSubscription, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingSubscription;
  static deserializeBinaryFromReader(message: BillingSubscription, reader: jspb.BinaryReader): BillingSubscription;
}

export namespace BillingSubscription {
  export type AsObject = {
    id: string,
    organizationid: string,
    billingplanid: string,
    status: string,
    billinginterval: string,
    currentperiodstart?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    currentperiodend?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    plan?: BillingPlan.AsObject,
    createddate?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    updateddate?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    subscriptionstate: string,
    cancelatperiodend: boolean,
    pendingchange?: PendingPlanChange.AsObject,
    addonsList: Array<BillingSubscriptionAddon.AsObject>,
  }
}

export class GetAllPlansRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAllPlansRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAllPlansRequest): GetAllPlansRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAllPlansRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAllPlansRequest;
  static deserializeBinaryFromReader(message: GetAllPlansRequest, reader: jspb.BinaryReader): GetAllPlansRequest;
}

export namespace GetAllPlansRequest {
  export type AsObject = {
  }
}

export class GetAllPlansResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  clearDataList(): void;
  getDataList(): Array<BillingPlan>;
  setDataList(value: Array<BillingPlan>): void;
  addData(value?: BillingPlan, index?: number): BillingPlan;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAllPlansResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAllPlansResponse): GetAllPlansResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAllPlansResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAllPlansResponse;
  static deserializeBinaryFromReader(message: GetAllPlansResponse, reader: jspb.BinaryReader): GetAllPlansResponse;
}

export namespace GetAllPlansResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    dataList: Array<BillingPlan.AsObject>,
    error?: common_pb.Error.AsObject,
  }
}

export class GetAllAddonsRequest extends jspb.Message {
  hasPaginate(): boolean;
  clearPaginate(): void;
  getPaginate(): common_pb.Paginate | undefined;
  setPaginate(value?: common_pb.Paginate): void;

  clearCriteriasList(): void;
  getCriteriasList(): Array<common_pb.Criteria>;
  setCriteriasList(value: Array<common_pb.Criteria>): void;
  addCriterias(value?: common_pb.Criteria, index?: number): common_pb.Criteria;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAllAddonsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAllAddonsRequest): GetAllAddonsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAllAddonsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAllAddonsRequest;
  static deserializeBinaryFromReader(message: GetAllAddonsRequest, reader: jspb.BinaryReader): GetAllAddonsRequest;
}

export namespace GetAllAddonsRequest {
  export type AsObject = {
    paginate?: common_pb.Paginate.AsObject,
    criteriasList: Array<common_pb.Criteria.AsObject>,
  }
}

export class GetAllAddonsResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  clearDataList(): void;
  getDataList(): Array<BillingAddon>;
  setDataList(value: Array<BillingAddon>): void;
  addData(value?: BillingAddon, index?: number): BillingAddon;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  hasPaginated(): boolean;
  clearPaginated(): void;
  getPaginated(): common_pb.Paginated | undefined;
  setPaginated(value?: common_pb.Paginated): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAllAddonsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAllAddonsResponse): GetAllAddonsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetAllAddonsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAllAddonsResponse;
  static deserializeBinaryFromReader(message: GetAllAddonsResponse, reader: jspb.BinaryReader): GetAllAddonsResponse;
}

export namespace GetAllAddonsResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    dataList: Array<BillingAddon.AsObject>,
    error?: common_pb.Error.AsObject,
    paginated?: common_pb.Paginated.AsObject,
  }
}

export class GetSubscriptionRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetSubscriptionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetSubscriptionRequest): GetSubscriptionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetSubscriptionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetSubscriptionRequest;
  static deserializeBinaryFromReader(message: GetSubscriptionRequest, reader: jspb.BinaryReader): GetSubscriptionRequest;
}

export namespace GetSubscriptionRequest {
  export type AsObject = {
  }
}

export class GetSubscriptionResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  hasData(): boolean;
  clearData(): void;
  getData(): BillingSubscription | undefined;
  setData(value?: BillingSubscription): void;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetSubscriptionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetSubscriptionResponse): GetSubscriptionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetSubscriptionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetSubscriptionResponse;
  static deserializeBinaryFromReader(message: GetSubscriptionResponse, reader: jspb.BinaryReader): GetSubscriptionResponse;
}

export namespace GetSubscriptionResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    data?: BillingSubscription.AsObject,
    error?: common_pb.Error.AsObject,
  }
}

export class GetBillingOverviewRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetBillingOverviewRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetBillingOverviewRequest): GetBillingOverviewRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetBillingOverviewRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetBillingOverviewRequest;
  static deserializeBinaryFromReader(message: GetBillingOverviewRequest, reader: jspb.BinaryReader): GetBillingOverviewRequest;
}

export namespace GetBillingOverviewRequest {
  export type AsObject = {
  }
}

export class GetBillingOverviewResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  hasData(): boolean;
  clearData(): void;
  getData(): BillingOverview | undefined;
  setData(value?: BillingOverview): void;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetBillingOverviewResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetBillingOverviewResponse): GetBillingOverviewResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: GetBillingOverviewResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetBillingOverviewResponse;
  static deserializeBinaryFromReader(message: GetBillingOverviewResponse, reader: jspb.BinaryReader): GetBillingOverviewResponse;
}

export namespace GetBillingOverviewResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    data?: BillingOverview.AsObject,
    error?: common_pb.Error.AsObject,
  }
}

export class BillingOverview extends jspb.Message {
  hasSubscription(): boolean;
  clearSubscription(): void;
  getSubscription(): BillingSubscription | undefined;
  setSubscription(value?: BillingSubscription): void;

  getPaymentstate(): string;
  setPaymentstate(value: string): void;

  getActionurl(): string;
  setActionurl(value: string): void;

  hasDefaultpaymentmethod(): boolean;
  clearDefaultpaymentmethod(): void;
  getDefaultpaymentmethod(): PaymentMethodSummary | undefined;
  setDefaultpaymentmethod(value?: PaymentMethodSummary): void;

  hasBillingdetails(): boolean;
  clearBillingdetails(): void;
  getBillingdetails(): BillingDetails | undefined;
  setBillingdetails(value?: BillingDetails): void;

  hasUpcominginvoice(): boolean;
  clearUpcominginvoice(): void;
  getUpcominginvoice(): UpcomingInvoice | undefined;
  setUpcominginvoice(value?: UpcomingInvoice): void;

  getUpcominginvoicestate(): string;
  setUpcominginvoicestate(value: string): void;

  clearPaidthisyearList(): void;
  getPaidthisyearList(): Array<Money>;
  setPaidthisyearList(value: Array<Money>): void;
  addPaidthisyear(value?: Money, index?: number): Money;

  clearOutstandingList(): void;
  getOutstandingList(): Array<OutstandingTotal>;
  setOutstandingList(value: Array<OutstandingTotal>): void;
  addOutstanding(value?: OutstandingTotal, index?: number): OutstandingTotal;

  getMeteredchargesenabled(): boolean;
  setMeteredchargesenabled(value: boolean): void;

  hasSyncedat(): boolean;
  clearSyncedat(): void;
  getSyncedat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setSyncedat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasPendingoperation(): boolean;
  clearPendingoperation(): void;
  getPendingoperation(): BillingOperationSummary | undefined;
  setPendingoperation(value?: BillingOperationSummary): void;

  hasUsageperiodstart(): boolean;
  clearUsageperiodstart(): void;
  getUsageperiodstart(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setUsageperiodstart(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasUsageperiodend(): boolean;
  clearUsageperiodend(): void;
  getUsageperiodend(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setUsageperiodend(value?: google_protobuf_timestamp_pb.Timestamp): void;

  clearSupportedactionsList(): void;
  getSupportedactionsList(): Array<string>;
  setSupportedactionsList(value: Array<string>): void;
  addSupportedactions(value: string, index?: number): string;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingOverview.AsObject;
  static toObject(includeInstance: boolean, msg: BillingOverview): BillingOverview.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingOverview, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingOverview;
  static deserializeBinaryFromReader(message: BillingOverview, reader: jspb.BinaryReader): BillingOverview;
}

export namespace BillingOverview {
  export type AsObject = {
    subscription?: BillingSubscription.AsObject,
    paymentstate: string,
    actionurl: string,
    defaultpaymentmethod?: PaymentMethodSummary.AsObject,
    billingdetails?: BillingDetails.AsObject,
    upcominginvoice?: UpcomingInvoice.AsObject,
    upcominginvoicestate: string,
    paidthisyearList: Array<Money.AsObject>,
    outstandingList: Array<OutstandingTotal.AsObject>,
    meteredchargesenabled: boolean,
    syncedat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    pendingoperation?: BillingOperationSummary.AsObject,
    usageperiodstart?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    usageperiodend?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    supportedactionsList: Array<string>,
  }
}

export class PaymentMethodSummary extends jspb.Message {
  getBrand(): string;
  setBrand(value: string): void;

  getLast4(): string;
  setLast4(value: string): void;

  getExpmonth(): number;
  setExpmonth(value: number): void;

  getExpyear(): number;
  setExpyear(value: number): void;

  getType(): string;
  setType(value: string): void;

  getDisplaylabel(): string;
  setDisplaylabel(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentMethodSummary.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentMethodSummary): PaymentMethodSummary.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PaymentMethodSummary, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentMethodSummary;
  static deserializeBinaryFromReader(message: PaymentMethodSummary, reader: jspb.BinaryReader): PaymentMethodSummary;
}

export namespace PaymentMethodSummary {
  export type AsObject = {
    brand: string,
    last4: string,
    expmonth: number,
    expyear: number,
    type: string,
    displaylabel: string,
  }
}

export class BillingDetails extends jspb.Message {
  getEmail(): string;
  setEmail(value: string): void;

  getName(): string;
  setName(value: string): void;

  hasAddress(): boolean;
  clearAddress(): void;
  getAddress(): PostalAddress | undefined;
  setAddress(value?: PostalAddress): void;

  clearTaxidsList(): void;
  getTaxidsList(): Array<TaxIdSummary>;
  setTaxidsList(value: Array<TaxIdSummary>): void;
  addTaxids(value?: TaxIdSummary, index?: number): TaxIdSummary;

  getPhone(): string;
  setPhone(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingDetails.AsObject;
  static toObject(includeInstance: boolean, msg: BillingDetails): BillingDetails.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingDetails, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingDetails;
  static deserializeBinaryFromReader(message: BillingDetails, reader: jspb.BinaryReader): BillingDetails;
}

export namespace BillingDetails {
  export type AsObject = {
    email: string,
    name: string,
    address?: PostalAddress.AsObject,
    taxidsList: Array<TaxIdSummary.AsObject>,
    phone: string,
  }
}

export class PostalAddress extends jspb.Message {
  getLine1(): string;
  setLine1(value: string): void;

  getLine2(): string;
  setLine2(value: string): void;

  getCity(): string;
  setCity(value: string): void;

  getState(): string;
  setState(value: string): void;

  getPostalcode(): string;
  setPostalcode(value: string): void;

  getCountry(): string;
  setCountry(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PostalAddress.AsObject;
  static toObject(includeInstance: boolean, msg: PostalAddress): PostalAddress.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: PostalAddress, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PostalAddress;
  static deserializeBinaryFromReader(message: PostalAddress, reader: jspb.BinaryReader): PostalAddress;
}

export namespace PostalAddress {
  export type AsObject = {
    line1: string,
    line2: string,
    city: string,
    state: string,
    postalcode: string,
    country: string,
  }
}

export class TaxIdSummary extends jspb.Message {
  getType(): string;
  setType(value: string): void;

  getValue(): string;
  setValue(value: string): void;

  getVerification(): string;
  setVerification(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TaxIdSummary.AsObject;
  static toObject(includeInstance: boolean, msg: TaxIdSummary): TaxIdSummary.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TaxIdSummary, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TaxIdSummary;
  static deserializeBinaryFromReader(message: TaxIdSummary, reader: jspb.BinaryReader): TaxIdSummary;
}

export namespace TaxIdSummary {
  export type AsObject = {
    type: string,
    value: string,
    verification: string,
  }
}

export class UpcomingInvoice extends jspb.Message {
  hasSubtotal(): boolean;
  clearSubtotal(): void;
  getSubtotal(): Money | undefined;
  setSubtotal(value?: Money): void;

  hasTax(): boolean;
  clearTax(): void;
  getTax(): Money | undefined;
  setTax(value?: Money): void;

  hasTotal(): boolean;
  clearTotal(): void;
  getTotal(): Money | undefined;
  setTotal(value?: Money): void;

  hasExpectedat(): boolean;
  clearExpectedat(): void;
  getExpectedat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setExpectedat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  clearLinesList(): void;
  getLinesList(): Array<InvoiceLine>;
  setLinesList(value: Array<InvoiceLine>): void;
  addLines(value?: InvoiceLine, index?: number): InvoiceLine;

  getTaxstatus(): string;
  setTaxstatus(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpcomingInvoice.AsObject;
  static toObject(includeInstance: boolean, msg: UpcomingInvoice): UpcomingInvoice.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: UpcomingInvoice, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpcomingInvoice;
  static deserializeBinaryFromReader(message: UpcomingInvoice, reader: jspb.BinaryReader): UpcomingInvoice;
}

export namespace UpcomingInvoice {
  export type AsObject = {
    subtotal?: Money.AsObject,
    tax?: Money.AsObject,
    total?: Money.AsObject,
    expectedat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    linesList: Array<InvoiceLine.AsObject>,
    taxstatus: string,
  }
}

export class InvoiceLine extends jspb.Message {
  getDescription(): string;
  setDescription(value: string): void;

  hasAmount(): boolean;
  clearAmount(): void;
  getAmount(): Money | undefined;
  setAmount(value?: Money): void;

  hasPeriodstart(): boolean;
  clearPeriodstart(): void;
  getPeriodstart(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setPeriodstart(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasPeriodend(): boolean;
  clearPeriodend(): void;
  getPeriodend(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setPeriodend(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getProration(): boolean;
  setProration(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): InvoiceLine.AsObject;
  static toObject(includeInstance: boolean, msg: InvoiceLine): InvoiceLine.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: InvoiceLine, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): InvoiceLine;
  static deserializeBinaryFromReader(message: InvoiceLine, reader: jspb.BinaryReader): InvoiceLine;
}

export namespace InvoiceLine {
  export type AsObject = {
    description: string,
    amount?: Money.AsObject,
    periodstart?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    periodend?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    proration: boolean,
  }
}

export class OutstandingTotal extends jspb.Message {
  hasAmountremaining(): boolean;
  clearAmountremaining(): void;
  getAmountremaining(): Money | undefined;
  setAmountremaining(value?: Money): void;

  getInvoicecount(): number;
  setInvoicecount(value: number): void;

  getPaymentfailedcount(): number;
  setPaymentfailedcount(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): OutstandingTotal.AsObject;
  static toObject(includeInstance: boolean, msg: OutstandingTotal): OutstandingTotal.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: OutstandingTotal, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): OutstandingTotal;
  static deserializeBinaryFromReader(message: OutstandingTotal, reader: jspb.BinaryReader): OutstandingTotal;
}

export namespace OutstandingTotal {
  export type AsObject = {
    amountremaining?: Money.AsObject,
    invoicecount: number,
    paymentfailedcount: number,
  }
}

export class BillingOperationSummary extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getKind(): string;
  setKind(value: string): void;

  getState(): string;
  setState(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingOperationSummary.AsObject;
  static toObject(includeInstance: boolean, msg: BillingOperationSummary): BillingOperationSummary.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: BillingOperationSummary, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingOperationSummary;
  static deserializeBinaryFromReader(message: BillingOperationSummary, reader: jspb.BinaryReader): BillingOperationSummary;
}

export namespace BillingOperationSummary {
  export type AsObject = {
    id: string,
    kind: string,
    state: string,
  }
}

export class ListInvoicesRequest extends jspb.Message {
  hasPaginate(): boolean;
  clearPaginate(): void;
  getPaginate(): common_pb.Paginate | undefined;
  setPaginate(value?: common_pb.Paginate): void;

  clearCriteriasList(): void;
  getCriteriasList(): Array<common_pb.Criteria>;
  setCriteriasList(value: Array<common_pb.Criteria>): void;
  addCriterias(value?: common_pb.Criteria, index?: number): common_pb.Criteria;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListInvoicesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListInvoicesRequest): ListInvoicesRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListInvoicesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListInvoicesRequest;
  static deserializeBinaryFromReader(message: ListInvoicesRequest, reader: jspb.BinaryReader): ListInvoicesRequest;
}

export namespace ListInvoicesRequest {
  export type AsObject = {
    paginate?: common_pb.Paginate.AsObject,
    criteriasList: Array<common_pb.Criteria.AsObject>,
  }
}

export class Invoice extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getNumber(): string;
  setNumber(value: string): void;

  getStatus(): string;
  setStatus(value: string): void;

  getPlanname(): string;
  setPlanname(value: string): void;

  hasPeriodstart(): boolean;
  clearPeriodstart(): void;
  getPeriodstart(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setPeriodstart(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasPeriodend(): boolean;
  clearPeriodend(): void;
  getPeriodend(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setPeriodend(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasIssuedat(): boolean;
  clearIssuedat(): void;
  getIssuedat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setIssuedat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasDueat(): boolean;
  clearDueat(): void;
  getDueat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setDueat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasPaidat(): boolean;
  clearPaidat(): void;
  getPaidat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setPaidat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  hasSubtotal(): boolean;
  clearSubtotal(): void;
  getSubtotal(): Money | undefined;
  setSubtotal(value?: Money): void;

  hasTax(): boolean;
  clearTax(): void;
  getTax(): Money | undefined;
  setTax(value?: Money): void;

  hasTotal(): boolean;
  clearTotal(): void;
  getTotal(): Money | undefined;
  setTotal(value?: Money): void;

  hasAmountdue(): boolean;
  clearAmountdue(): void;
  getAmountdue(): Money | undefined;
  setAmountdue(value?: Money): void;

  hasAmountpaid(): boolean;
  clearAmountpaid(): void;
  getAmountpaid(): Money | undefined;
  setAmountpaid(value?: Money): void;

  hasAmountremaining(): boolean;
  clearAmountremaining(): void;
  getAmountremaining(): Money | undefined;
  setAmountremaining(value?: Money): void;

  getHostedinvoiceurl(): string;
  setHostedinvoiceurl(value: string): void;

  getInvoicepdfurl(): string;
  setInvoicepdfurl(value: string): void;

  getTaxstatus(): string;
  setTaxstatus(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Invoice.AsObject;
  static toObject(includeInstance: boolean, msg: Invoice): Invoice.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: Invoice, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Invoice;
  static deserializeBinaryFromReader(message: Invoice, reader: jspb.BinaryReader): Invoice;
}

export namespace Invoice {
  export type AsObject = {
    id: string,
    number: string,
    status: string,
    planname: string,
    periodstart?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    periodend?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    issuedat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    dueat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    paidat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    subtotal?: Money.AsObject,
    tax?: Money.AsObject,
    total?: Money.AsObject,
    amountdue?: Money.AsObject,
    amountpaid?: Money.AsObject,
    amountremaining?: Money.AsObject,
    hostedinvoiceurl: string,
    invoicepdfurl: string,
    taxstatus: string,
  }
}

export class ListInvoicesResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  clearDataList(): void;
  getDataList(): Array<Invoice>;
  setDataList(value: Array<Invoice>): void;
  addData(value?: Invoice, index?: number): Invoice;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  hasPaginated(): boolean;
  clearPaginated(): void;
  getPaginated(): common_pb.Paginated | undefined;
  setPaginated(value?: common_pb.Paginated): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListInvoicesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListInvoicesResponse): ListInvoicesResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: ListInvoicesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListInvoicesResponse;
  static deserializeBinaryFromReader(message: ListInvoicesResponse, reader: jspb.BinaryReader): ListInvoicesResponse;
}

export namespace ListInvoicesResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    dataList: Array<Invoice.AsObject>,
    error?: common_pb.Error.AsObject,
    paginated?: common_pb.Paginated.AsObject,
  }
}

export class CreateCheckoutSessionRequest extends jspb.Message {
  getPlanslug(): string;
  setPlanslug(value: string): void;

  getBillinginterval(): string;
  setBillinginterval(value: string): void;

  getIdempotencykey(): string;
  setIdempotencykey(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateCheckoutSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateCheckoutSessionRequest): CreateCheckoutSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateCheckoutSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateCheckoutSessionRequest;
  static deserializeBinaryFromReader(message: CreateCheckoutSessionRequest, reader: jspb.BinaryReader): CreateCheckoutSessionRequest;
}

export namespace CreateCheckoutSessionRequest {
  export type AsObject = {
    planslug: string,
    billinginterval: string,
    idempotencykey: string,
  }
}

export class CheckoutSession extends jspb.Message {
  getUrl(): string;
  setUrl(value: string): void;

  hasExpiresat(): boolean;
  clearExpiresat(): void;
  getExpiresat(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setExpiresat(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getOperationid(): string;
  setOperationid(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CheckoutSession.AsObject;
  static toObject(includeInstance: boolean, msg: CheckoutSession): CheckoutSession.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CheckoutSession, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CheckoutSession;
  static deserializeBinaryFromReader(message: CheckoutSession, reader: jspb.BinaryReader): CheckoutSession;
}

export namespace CheckoutSession {
  export type AsObject = {
    url: string,
    expiresat?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    operationid: string,
  }
}

export class CreateCheckoutSessionResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  hasData(): boolean;
  clearData(): void;
  getData(): CheckoutSession | undefined;
  setData(value?: CheckoutSession): void;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateCheckoutSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateCheckoutSessionResponse): CreateCheckoutSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateCheckoutSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateCheckoutSessionResponse;
  static deserializeBinaryFromReader(message: CreateCheckoutSessionResponse, reader: jspb.BinaryReader): CreateCheckoutSessionResponse;
}

export namespace CreateCheckoutSessionResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    data?: CheckoutSession.AsObject,
    error?: common_pb.Error.AsObject,
  }
}

export class CreateBillingManagementSessionRequest extends jspb.Message {
  getAction(): string;
  setAction(value: string): void;

  getIdempotencykey(): string;
  setIdempotencykey(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateBillingManagementSessionRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateBillingManagementSessionRequest): CreateBillingManagementSessionRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateBillingManagementSessionRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateBillingManagementSessionRequest;
  static deserializeBinaryFromReader(message: CreateBillingManagementSessionRequest, reader: jspb.BinaryReader): CreateBillingManagementSessionRequest;
}

export namespace CreateBillingManagementSessionRequest {
  export type AsObject = {
    action: string,
    idempotencykey: string,
  }
}

export class CreateBillingManagementSessionResponse extends jspb.Message {
  getCode(): number;
  setCode(value: number): void;

  getSuccess(): boolean;
  setSuccess(value: boolean): void;

  getUrl(): string;
  setUrl(value: string): void;

  hasError(): boolean;
  clearError(): void;
  getError(): common_pb.Error | undefined;
  setError(value?: common_pb.Error): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateBillingManagementSessionResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateBillingManagementSessionResponse): CreateBillingManagementSessionResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: CreateBillingManagementSessionResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateBillingManagementSessionResponse;
  static deserializeBinaryFromReader(message: CreateBillingManagementSessionResponse, reader: jspb.BinaryReader): CreateBillingManagementSessionResponse;
}

export namespace CreateBillingManagementSessionResponse {
  export type AsObject = {
    code: number,
    success: boolean,
    url: string,
    error?: common_pb.Error.AsObject,
  }
}

