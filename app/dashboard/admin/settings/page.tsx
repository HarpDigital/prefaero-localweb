"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function AdminSettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Platform Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure platform-wide settings and policies.
        </p>
      </div>

      {/* General */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">General Settings</CardTitle>
          <CardDescription>Platform-wide configuration options.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label>Platform Name</Label>
              <Input defaultValue="PrefAero" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Support Email</Label>
              <Input type="email" defaultValue="support@prefaero.com" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Quote Expiry (hours)</Label>
              <Input type="number" defaultValue="48" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Max Quotes Per Enquiry</Label>
              <Input type="number" defaultValue="10" />
            </div>
            <Button className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Commission */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Commission Settings</CardTitle>
          <CardDescription>Configure platform commission rates.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label>Platform Commission (%)</Label>
              <Input type="number" defaultValue="5" step="0.5" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Payment Processing Fee (%)</Label>
              <Input type="number" defaultValue="2.5" step="0.1" />
            </div>
            <Button className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Update Rates
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Admin Account */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Admin Account</CardTitle>
          <CardDescription>Manage your admin credentials.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label>Admin Email</Label>
              <Input type="email" defaultValue="admin@prefaero.com" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>New Password</Label>
              <Input type="password" placeholder="Leave blank to keep current" />
            </div>
            <Button className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Update Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
