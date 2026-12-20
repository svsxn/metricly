import {
  Card,
  CardActionLabel,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import CustomersTable from "@/components/customers/customers-table";
import type { Customer } from "@/types/customers";

import Link from "next/link";

export default function RecentCustomers({
  customers,
}: {
  customers: readonly Customer[];
}) {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Recent customers</CardTitle>
        <Link
          className="flex min-h-8 items-center rounded-sm"
          href="/dashboard/customers"
        >
          <CardActionLabel>
            View all<span className="sr-only"> customers</span>
          </CardActionLabel>
        </Link>
      </CardHeader>
      <CardContent>
        <CustomersTable variant="recent" customers={customers} />
      </CardContent>
    </Card>
  );
}
