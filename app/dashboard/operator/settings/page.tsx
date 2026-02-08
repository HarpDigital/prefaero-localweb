"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function OperatorSettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Operator Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your company profile and account settings.
        </p>
      </div>

      {/* Company Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Company Information</CardTitle>
          <CardDescription>This information is visible to customers viewing your quotes.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label>Company Name</Label>
              <Input defaultValue="Zenith Aviation Ltd" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>AOC Number</Label>
              <Input defaultValue="UK-AOC-1234" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label>Contact Email</Label>
                <Input type="email" defaultValue="ops@zenithaviation.co.uk" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Contact Phone</Label>
                <Input type="tel" defaultValue="+44 1234 567890" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Company Description</Label>
              <Textarea
                rows={3}
                defaultValue="Zenith Aviation is a UK-based private jet operator with over 15 years of experience in executive charter services."
              />
            </div>
            <Button className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Notifications</CardTitle>
          <CardDescription>Manage how you receive enquiry notifications.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex max-w-lg flex-col gap-4">
            {[
              { id: "enquiries", label: "New enquiries matching my fleet", defaultChecked: true },
              { id: "accept", label: "Quote acceptance notifications", defaultChecked: true },
              { id: "decline", label: "Quote decline notifications", defaultChecked: true },
              { id: "updates", label: "Platform updates and news", defaultChecked: false },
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
