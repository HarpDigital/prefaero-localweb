"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function CustomerSettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Account Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile and preferences.</p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Profile Information</CardTitle>
          <CardDescription>Update your personal details.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label>First Name</Label>
                <Input defaultValue="John" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Last Name</Label>
                <Input defaultValue="Doe" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Email</Label>
              <Input type="email" defaultValue="john@example.com" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Phone</Label>
              <Input type="tel" defaultValue="+44 7700 900000" />
            </div>
            <Button className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Password */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Change Password</CardTitle>
          <CardDescription>Update your account password.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label>Current Password</Label>
              <Input type="password" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>New Password</Label>
              <Input type="password" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Confirm New Password</Label>
              <Input type="password" />
            </div>
            <Button className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Update Password
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Notifications</CardTitle>
          <CardDescription>Choose how you want to be notified.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-4">
            {[
              { id: "quotes", label: "New quotes on my enquiries", defaultChecked: true },
              { id: "expiry", label: "Quote expiry reminders", defaultChecked: true },
              { id: "booking", label: "Booking confirmations", defaultChecked: true },
              { id: "marketing", label: "Marketing and offers", defaultChecked: false },
            ].map((pref) => (
              <div key={pref.id} className="flex items-center gap-3">
                <Checkbox id={pref.id} defaultChecked={pref.defaultChecked} />
                <Label htmlFor={pref.id} className="text-sm font-normal text-card-foreground">
                  {pref.label}
                </Label>
              </div>
            ))}
            <Button className="mt-2 self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Save Preferences
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
