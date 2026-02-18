import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Clients = () => {
  const clients = [
    {
      name: 'Client A',
      ip: '192.168.1.10',
      lastSeen: '2 hours ago',
      status: 'Online',
    },
    {
      name: 'Client B',
      ip: '192.168.1.12',
      lastSeen: '1 day ago',
      status: 'Offline',
    },
    {
      name: 'Client C',
      ip: '192.168.1.15',
      lastSeen: '5 minutes ago',
      status: 'Online',
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Clients</h2>
      <Card>
        <CardHeader>
          <CardTitle>Manage Clients</CardTitle>
          <CardDescription>
            Overview and management of all connected backup clients.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <Input
              type="text"
              placeholder="Search clients..."
              className="max-w-sm"
            />
            <Button>Add New Client</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Name</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Last Seen</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.name}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.ip}</TableCell>
                  <TableCell>{client.lastSeen}</TableCell>
                  <TableCell>
                    <span
                      className={
                        client.status === 'Online'
                          ? 'text-green-500'
                          : 'text-red-500'
                      }
                    >
                      {client.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Clients;
