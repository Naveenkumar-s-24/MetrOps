import { useState } from 'react';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Settings as SettingsIcon, User, Bell, Database, Shield } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    username: 'supervisor_001',
    refreshInterval: 30,
    punctualityTarget: 99.5,
    criticalAlerts: true,
    clearanceWarnings: true,
    maintenanceReminders: true,
    contractNotifications: true,
    twoFactorAuth: true,
    sessionTimeout: 60,
  });

  const handleUpdateProfile = () => {
    alert('Profile updated successfully!');
  };

  const handleSavePreferences = () => {
    alert('System preferences saved!');
  };

  const handleSaveNotifications = () => {
    alert('Notification settings saved!');
  };

  const handleChangePassword = () => {
    alert('Password change dialog would open here.');
  };

  const handleViewAuditLog = () => {
    alert('Audit log viewer would open here.');
  };

  const handleBackupData = () => {
    if (confirm('Are you sure you want to backup all system data?')) {
      alert('Data backup initiated. You will be notified when complete.');
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Configure MetroSync system preferences and operational parameters
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* User Profile Settings */}
        <Card data-testid="card-user-settings">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <User className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">User Profile</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                defaultValue="supervisor_001" 
                data-testid="input-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input 
                id="role" 
                defaultValue="Operations Supervisor" 
                readOnly 
                data-testid="input-role"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input 
                id="department" 
                defaultValue="KMRL Operations" 
                readOnly 
                data-testid="input-department"
              />
            </div>
            <Button variant="default" data-testid="button-update-profile" onClick={handleUpdateProfile}>
              Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* System Preferences */}
        <Card data-testid="card-system-preferences">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <SettingsIcon className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">System Preferences</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Dark Mode</Label>
                <div className="text-sm text-muted-foreground">
                  Toggle between light and dark themes
                </div>
              </div>
              <ThemeToggle />
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <Label htmlFor="refresh-interval">Auto Refresh Interval (seconds)</Label>
              <Input 
                id="refresh-interval" 
                type="number" 
                defaultValue="30" 
                data-testid="input-refresh-interval"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="punctuality-target">Punctuality Target (%)</Label>
              <Input 
                id="punctuality-target" 
                type="number" 
                defaultValue="99.5" 
                step="0.1"
                data-testid="input-punctuality-target"
              />
            </div>
            
            <Button variant="default" data-testid="button-save-preferences" onClick={handleSavePreferences}>
              Save Preferences
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card data-testid="card-notification-settings">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Notification Settings</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Critical Alerts</Label>
                <div className="text-sm text-muted-foreground">
                  Immediate notifications for critical issues
                </div>
              </div>
              <Switch defaultChecked data-testid="switch-critical-alerts" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Clearance Expiry Warnings</Label>
                <div className="text-sm text-muted-foreground">
                  Alerts when train clearances are expiring
                </div>
              </div>
              <Switch defaultChecked data-testid="switch-clearance-warnings" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Reminders</Label>
                <div className="text-sm text-muted-foreground">
                  Scheduled maintenance notifications
                </div>
              </div>
              <Switch defaultChecked data-testid="switch-maintenance-reminders" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Contract Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Advertisement contract updates
                </div>
              </div>
              <Switch defaultChecked data-testid="switch-contract-notifications" />
            </div>
            
            <Button variant="default" data-testid="button-save-notifications" onClick={handleSaveNotifications}>
              Save Notification Settings
            </Button>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card data-testid="card-system-info">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
            <Database className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">System Information</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm text-muted-foreground">Version</Label>
                <div className="font-medium" data-testid="text-version">v1.0.0</div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Last Updated</Label>
                <div className="font-medium" data-testid="text-last-updated">
                  {new Date().toLocaleDateString()}
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Database Status</Label>
                <Badge className="bg-chart-2 text-white" data-testid="badge-db-status">
                  Connected
                </Badge>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">API Status</Label>
                <Badge className="bg-chart-2 text-white" data-testid="badge-api-status">
                  Online
                </Badge>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <h4 className="font-medium">System Health</h4>
              <div className="grid grid-cols-1 gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Train Data Sync</span>
                  <Badge className="bg-chart-2 text-white text-xs">Active</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IoT Sensors</span>
                  <Badge className="bg-chart-2 text-white text-xs">Connected</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Maximo Integration</span>
                  <Badge className="bg-chart-2 text-white text-xs">Operational</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">UNS Data Feed</span>
                  <Badge className="bg-chart-2 text-white text-xs">Live</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Security Settings */}
      <Card data-testid="card-security-settings">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Security & Access</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" data-testid="button-change-password" onClick={handleChangePassword}>
              Change Password
            </Button>
            <Button variant="outline" data-testid="button-audit-log" onClick={handleViewAuditLog}>
              View Audit Log
            </Button>
            <Button variant="outline" data-testid="button-backup-data" onClick={handleBackupData}>
              Backup Data
            </Button>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Two-Factor Authentication</Label>
              <div className="text-sm text-muted-foreground">
                Enhanced security for critical operations
              </div>
            </div>
            <Switch defaultChecked data-testid="switch-2fa" />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Session Timeout</Label>
              <div className="text-sm text-muted-foreground">
                Auto-logout after inactivity
              </div>
            </div>
            <Input 
              className="w-24" 
              defaultValue="60" 
              type="number"
              data-testid="input-session-timeout"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}