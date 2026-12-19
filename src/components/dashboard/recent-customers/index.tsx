import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/card";
import CustomersTable from "@/components/customers/customers-table";
import type { Customer } from "@/types/customers";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RecentCustomers({
  customers,
}: {
  customers: readonly Customer[];
}) {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Recent Customers</CardTitle>
        <CardAction>
          <Button
            className="min-h-10 lg:min-h-8"
            variant="outline"
            size="sm"
            asChild
          >
            <Link href="/dashboard/customers">
              View all<span className="sr-only sm:not-sr-only"> customers</span>
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <CustomersTable variant="recent" customers={customers} />
      </CardContent>
    </Card>
  );
}
