-- Employee number is the preferred stable import key inside a tenant.
CREATE UNIQUE INDEX "employees_tenant_id_employee_number_key" ON "employees"("tenant_id", "employee_number");
