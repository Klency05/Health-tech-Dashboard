import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Stethoscope, Users, Shield } from "lucide-react";

interface LoginScreenProps {
  onLogin: (role: 'asha' | 'doctor' | 'admin') => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
              <Stethoscope className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-semibold text-gray-900">ArogyaSakhi AI</h1>
          </div>
          <p className="text-gray-600">AI-Powered Clinical Decision Support & Telemedicine</p>
        </div>

        {/* Login Form */}
        <Card className="p-8 shadow-xl bg-white">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-6">Sign In</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input 
                    id="username" 
                    placeholder="Enter your username" 
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Enter your password"
                    className="h-12"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Role Selection */}
        <div>
          <h3 className="text-center text-gray-700 mb-4">Select Your Role</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* ASHA Worker Card */}
            <Card 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-teal-500"
              onClick={() => onLogin('asha')}
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">ASHA Worker</h4>
                  <p className="text-sm text-gray-600 mt-1">Frontline Health Worker</p>
                </div>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  Continue as ASHA
                </Button>
              </div>
            </Card>

            {/* Doctor Card */}
            <Card 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500"
              onClick={() => onLogin('doctor')}
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Stethoscope className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Doctor</h4>
                  <p className="text-sm text-gray-600 mt-1">Primary Health Center</p>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Continue as Doctor
                </Button>
              </div>
            </Card>

            {/* Admin Card */}
            <Card 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-500"
              onClick={() => onLogin('admin')}
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Administrator</h4>
                  <p className="text-sm text-gray-600 mt-1">Health Program Manager</p>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Continue as Admin
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Offline Indicator Demo */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Online - All data synced</span>
        </div>
      </div>
    </div>
  );
}
