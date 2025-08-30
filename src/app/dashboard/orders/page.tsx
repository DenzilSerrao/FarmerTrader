import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function OrdersPage() {
  const activeOrders = [
    { id: 'ORD001', customer: 'John Doe', crop: 'Tomatoes', date: '2023-10-26', status: 'Processing', total: '$45.00' },
    { id: 'ORD002', customer: 'Jane Smith', crop: 'Carrots', date: '2023-10-25', status: 'Shipped', total: '$22.50' },
  ];
  const completedOrders = [
    { id: 'ORD003', customer: 'Bob Johnson', crop: 'Corn', date: '2023-09-15', status: 'Delivered', total: '$30.00' },
  ];

  const renderTable = (orders: typeof activeOrders) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Crop</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">{order.id}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.crop}</TableCell>
            <TableCell>{order.date}</TableCell>
            <TableCell>
              <Badge 
                variant={order.status === 'Delivered' ? 'secondary' : order.status === 'Shipped' ? 'outline' : 'default'}
              >
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">{order.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
        <p className="text-muted-foreground">View and manage your incoming and past orders.</p>
      </div>
      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          <Card>
            <CardHeader>
              <CardTitle>Active Orders</CardTitle>
              <CardDescription>These are orders that are currently in progress.</CardDescription>
            </CardHeader>
            <CardContent>
              {renderTable(activeOrders)}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="completed">
          <Card>
            <CardHeader>
              <CardTitle>Completed Orders</CardTitle>
              <CardDescription>A history of all your completed orders.</CardDescription>
            </CardHeader>
            <CardContent>
              {renderTable(completedOrders)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
