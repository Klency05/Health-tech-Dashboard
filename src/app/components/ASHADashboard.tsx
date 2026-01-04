import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { PlusCircle, Search, AlertTriangle, Activity, Users, Calendar, ArrowLeft, Bell } from "lucide-react";

interface ASHADashboardProps {
  onSelectPatient: (patientId: string) => void;
  onBack: () => void;
}

const patients = [
  {
    id: "1",
    name: "Priya Sharma",
    age: 28,
    condition: "Pregnancy - 32 weeks",
    riskLevel: "high",
    lastVisit: "2 days ago",
    village: "Rampur"
  },
  {
    id: "2",
    name: "Sunita Devi",
    age: 35,
    condition: "Diabetes Type 2",
    riskLevel: "medium",
    lastVisit: "1 week ago",
    village: "Rampur"
  },
  {
    id: "3",
    name: "Meena Kumari",
    age: 24,
    condition: "Pregnancy - 18 weeks",
    riskLevel: "low",
    lastVisit: "3 days ago",
    village: "Shivpur"
  },
  {
    id: "4",
    name: "Radha Singh",
    age: 42,
    condition: "Hypertension",
    riskLevel: "high",
    lastVisit: "Today",
    village: "Rampur"
  },
  {
    id: "5",
    name: "Anjali Patel",
    age: 26,
    condition: "Pregnancy - 8 weeks",
    riskLevel: "low",
    lastVisit: "5 days ago",
    village: "Shivpur"
  },
  {
    id: "6",
    name: "Geeta Yadav",
    age: 38,
    condition: "Diabetes + Hypertension",
    riskLevel: "medium",
    lastVisit: "4 days ago",
    village: "Rampur"
  }
];

export function ASHADashboard({ onSelectPatient, onBack }: ASHADashboardProps) {
  const getRiskBadge = (level: string) => {
    const styles = {
      high: "bg-red-100 text-red-700 border-red-300",
      medium: "bg-amber-100 text-amber-700 border-amber-300",
      low: "bg-green-100 text-green-700 border-green-300"
    };
    
    const labels = {
      high: "High Risk",
      medium: "Medium Risk",
      low: "Low Risk"
    };
    
    return (
      <Badge className={`${styles[level as keyof typeof styles]} border`}>
        {labels[level as keyof typeof labels]}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="font-semibold text-gray-900">ASHA Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome, Kavita</p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input 
              placeholder="Search patients..." 
              className="pl-10 h-12"
            />
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 bg-white">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">12</div>
                <div className="text-xs text-gray-600">Today's Visits</div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">3</div>
                <div className="text-xs text-gray-600">High Risk</div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">48</div>
                <div className="text-xs text-gray-600">Total Patients</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Add New Visit Button */}
        <Button className="w-full h-14 bg-teal-600 hover:bg-teal-700 text-white">
          <PlusCircle className="w-5 h-5 mr-2" />
          Add New Patient Visit
        </Button>

        {/* Patient List */}
        <div>
          <h2 className="font-medium text-gray-900 mb-3">My Patients</h2>
          <div className="space-y-3">
            {patients.map(patient => (
              <Card 
                key={patient.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
                onClick={() => onSelectPatient(patient.id)}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{patient.name}</h3>
                      <p className="text-sm text-gray-600">{patient.age} years • {patient.village}</p>
                    </div>
                    {getRiskBadge(patient.riskLevel)}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{patient.condition}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Last visit: {patient.lastVisit}</span>
                    <span className="text-teal-600 font-medium">View Details →</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sync Status */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 py-4">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>All data synced • Last sync: 2 mins ago</span>
        </div>
      </div>
    </div>
  );
}
