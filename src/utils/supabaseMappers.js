const omitUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

export const mapCompanyFromDb = (row) => ({
  id: row.id,
  name: row.name,
  code: row.code,
  type: row.type,
  industry: row.industry ?? "",
  foundedAt: row.founded_at ?? null,
  address: row.address ?? {},
  email: row.email ?? "",
  phone: row.phone ?? "",
  registrationNumber: row.registration_number ?? "",
  taxId: row.tax_id ?? "",
  website: row.website ?? "",
  employeesCount: row.employees_count ?? 0,
  annualTurnover: row.annual_turnover ?? null,
  certifications: row.certifications ?? [],
  licenses: row.licenses ?? [],
  status: row.status ?? "Active",
  createdBy: row.created_by ?? null,
  isDeleted: row.is_deleted ?? false,
  deletedAt: row.deleted_at ?? null,
  deletedBy: row.deleted_by ?? null,
});

export const mapCompanyToDb = (company, isPartial = false) => {
  const payload = {
    name: company.name,
    code: company.code,
    type: company.type,
    industry: company.industry,
    founded_at: company.foundedAt,
    address: company.address,
    email: company.email,
    phone: company.phone,
    registration_number: company.registrationNumber,
    tax_id: company.taxId,
    website: company.website,
    employees_count: company.employeesCount,
    annual_turnover: company.annualTurnover,
    certifications: company.certifications,
    licenses: company.licenses,
    status: company.status,
  };
  if (isPartial) return omitUndefined(payload);
  return {
    ...omitUndefined(payload),
    address: company.address || {},
    employees_count: company.employeesCount ?? 0,
    certifications: company.certifications || [],
    licenses: company.licenses || [],
    status: company.status || "Active",
  };
};

export const mapWarehouseFromDb = (row) => ({
  id: row.id,
  name: row.name,
  code: row.code,
  companyId: row.company_id ?? null,
  type: row.type ?? "",
  capacity: Number(row.capacity ?? 0),
  status: row.status ?? "Active",
  address: row.address ?? {},
  managerName: row.manager_name ?? "",
  email: row.email ?? "",
  phone: row.phone ?? "",
  operationalSince: row.operational_since ?? null,
  temperatureControlled: row.temperature_controlled ?? false,
  zones: row.zones ?? [],
  createdBy: row.created_by ?? null,
  isDeleted: row.is_deleted ?? false,
  deletedAt: row.deleted_at ?? null,
  deletedBy: row.deleted_by ?? null,
});

export const mapWarehouseToDb = (warehouse, isPartial = false) => {
  const payload = {
    name: warehouse.name,
    code: warehouse.code,
    company_id: warehouse.companyId,
    type: warehouse.type,
    capacity: warehouse.capacity,
    status: warehouse.status,
    address: warehouse.address,
    manager_name: warehouse.managerName,
    email: warehouse.email,
    phone: warehouse.phone,
    operational_since: warehouse.operationalSince,
    temperature_controlled: warehouse.temperatureControlled,
    zones: warehouse.zones,
  };
  if (isPartial) return omitUndefined(payload);
  return {
    ...omitUndefined(payload),
    capacity: warehouse.capacity ?? 0,
    status: warehouse.status || "Active",
    address: warehouse.address || {},
    temperature_controlled: warehouse.temperatureControlled ?? false,
    zones: warehouse.zones || [],
  };
};

export const mapStatusFromDb = (row) => ({
  id: row.id,
  groupKey: row.group_key,
  groupName: row.group_name,
  code: row.code,
  label: row.label,
  color: row.color ?? "#2563EB",
  description: row.description ?? "",
  createdBy: row.created_by ?? null,
  isDeleted: row.is_deleted ?? false,
  deletedAt: row.deleted_at ?? null,
  deletedBy: row.deleted_by ?? null,
});

export const mapStatusToDb = (status, isPartial = false) => {
  const payload = {
    group_key: status.groupKey,
    group_name: status.groupName,
    code: status.code,
    label: status.label,
    color: status.color,
    description: status.description,
  };
  return isPartial ? omitUndefined(payload) : omitUndefined(payload);
};

export const mapProductFromDb = (row) => ({
  id: row.id,
  name: row.name,
  code: row.code,
  category: row.category,
  productType: row.product_type,
  description: row.description ?? "",
  unit: row.unit ?? "TON",
  bagWeightKg: row.bag_weight_kg ?? null,
  grade: row.grade ?? "",
  standard: row.standard ?? "",
  composition: row.composition ?? [],
  stockQuantity: Number(row.stock_quantity ?? 0),
  reorderLevel: Number(row.reorder_level ?? 0),
  costPrice: Number(row.cost_price ?? 0),
  sellingPrice: row.selling_price != null ? Number(row.selling_price) : null,
  currency: row.currency ?? "INR",
  wasteQuantity: Number(row.waste_quantity ?? 0),
  returnQuantity: Number(row.return_quantity ?? 0),
  refundDone: row.refund_done ?? false,
  companyId: row.company_id ?? null,
  status: row.status ?? "Active",
  createdBy: row.created_by ?? null,
  isDeleted: row.is_deleted ?? false,
  deletedAt: row.deleted_at ?? null,
  deletedBy: row.deleted_by ?? null,
});

export const mapProductToDb = (product, isPartial = false) => {
  const payload = {
    name: product.name,
    code: product.code,
    category: product.category,
    product_type: product.productType,
    description: product.description,
    unit: product.unit,
    bag_weight_kg: product.bagWeightKg,
    grade: product.grade,
    standard: product.standard,
    composition: product.composition,
    stock_quantity: product.stockQuantity,
    reorder_level: product.reorderLevel,
    cost_price: product.costPrice,
    selling_price: product.sellingPrice,
    currency: product.currency,
    waste_quantity: product.wasteQuantity,
    return_quantity: product.returnQuantity,
    refund_done: product.refundDone,
    company_id: product.companyId,
    status: product.status,
  };
  if (isPartial) return omitUndefined(payload);
  return {
    ...omitUndefined(payload),
    unit: product.unit || "TON",
    composition: product.composition || [],
    stock_quantity: product.stockQuantity ?? 0,
    reorder_level: product.reorderLevel ?? 0,
    currency: product.currency || "INR",
    waste_quantity: product.wasteQuantity ?? 0,
    return_quantity: product.returnQuantity ?? 0,
    refund_done: product.refundDone ?? false,
    status: product.status || "Active",
  };
};
