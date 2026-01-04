import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArrowLeft, Bell, AlertTriangle, Clock, TrendingUp, Users, Video, Phone, Activity } from "lucide-react";

interface DoctorDashboardProps {
  onBack: () => void;
  onStartConsultation: () => void;
}

const priorityQueue = [
  {
    id: "1",
    name: "Priya Sharma",
    age: 28,
    condition: "Pregnancy - High BP",
    priority: "critical",
    waitTime: "2 min",
    riskScore: 78,
    referredBy: "ASHA Kavita"
  },
  {
    id: "2",
    name: "Radha Singh",
    age: 42,
    condition: "Hypertension Crisis",
    priority: "urgent",
    waitTime: "15 min",
    riskScore: 72,
    referredBy: "Self-referred"
  },
  {
    id: "3",
    name: "Geeta Yadav",
    age: 38,
    condition: "Diabetes + HTN",
    priority: "high",
    waitTime: "28 min",
    riskScore: 65,
    referredBy: "ASHA Kavita"
  },
  {
    id: "4",
    name: "Sunita Devi",
    age: 35,
    condition: "Diabetes Follow-up",
    priority: "routine",
    waitTime: "45 min",
    riskScore: 42,
    referredBy: "Follow-up"
  }
];

export function DoctorDashboard({ onBack, onStartConsultation }: DoctorDashboardProps) {
  const getPriorityBadge = (priority: string) => {
    const styles = {
      critical: "bg-red-600 text-white animate-pulse",
      urgent: "bg-red-100 text-red-700 border-red-300",
      high: "bg-amber-100 text-amber-700 border-amber-300",
      routine: "bg-green-100 text-green-700 border-green-300"
    };
    
    const labels = {
      critical: "CRITICAL",
      urgent: "URGENT",
      high: "HIGH",
      routine: "ROUTINE"
    };
    
    return (
      <Badge className={`${styles[priority as keyof typeof styles]} border`}>
        {labels[priority as keyof typeof labels]}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="font-semibold text-gray-900">Doctor Dashboard</h1>
                <p className="text-sm text-gray-600">Dr. Meera Singh • PHC Rampur</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Critical Alert */}
        <Card className="p-4 bg-red-50 border-red-300">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 animate-pulse" />
            <div className="flex-1">
              <p className="font-medium text-red-900">1 Critical Patient Waiting</p>
              <p className="text-sm text-red-700 mt-1">
                Priya Sharma - High-risk pregnancy with elevated BP
              </p>
            </div>
            <Button size="sm" className="bg-red-600 hover:bg-red-700">
              View Now
            </Button>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="p-4 bg-white">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">12</div>
                <div className="text-xs text-gray-600">In Queue</div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">3</div>
                <div className="text-xs text-gray-600">High Priority</div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">8</div>
                <div className="text-xs text-gray-600">Seen Today</div>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <Video className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">4</div>
                <div className="text-xs text-gray-600">Teleconsults</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="queue" className="w-full">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="queue">Patient Queue</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="queue" className="space-y-3 mt-4">
            <div className="flex items-center justify-between">
              <h2 className="font-medium text-gray-900">Priority-Sorted Queue</h2>
              <p className="text-sm text-gray-600">AI Triage Active</p>
            </div>

            {priorityQueue.map((patient) => (
              <Card 
                key={patient.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{patient.name}</h3>
                      <p className="text-sm text-gray-600">{patient.age} years</p>
                    </div>
                    {getPriorityBadge(patient.priority)}
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      Risk Score: {patient.riskScore}
                    </Badge>
                    <span className="text-sm text-gray-700">{patient.condition}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Waiting: {patient.waitTime}</span>
                    </div>
                    <span>Referred by: {patient.referredBy}</span>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                      onClick={onStartConsultation}
                    >
                      <Video className="w-4 h-4 mr-1" />
                      Start Video
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      View Profile
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4 mt-4">
            {/* Today's Summary */}
            <Card className="p-4 bg-white">
              <h3 className="font-medium text-gray-900 mb-4">Today's Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Consultations</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Wait Time</span>
                  <span className="font-semibold">18 mins</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Referrals Made</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Prescriptions Written</span>
                  <span className="font-semibold">9</span>
                </div>
              </div>
            </Card>

            {/* Weekly Trends */}
            <Card className="p-4 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-teal-600" />
                <h3 className="font-medium text-gray-900">This Week's Trends</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">High-Risk Pregnancies</span>
                    <span className="font-medium">8 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">NCD Management</span>
                    <span className="font-medium">12 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Routine Checkups</span>
                    <span className="font-medium">15 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* AI Insights */}
            <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50">
              <div className="flex items-start gap-3">
                <Activity className="w-5 h-5 text-teal-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-gray-900">AI Insights</h3>
                  <ul className="mt-2 space-y-2 text-sm text-gray-700">
                    <li>• 15% increase in hypertension cases this week</li>
                    <li>• 3 patients at risk of preeclampsia identified</li>
                    <li>• Average AI risk score accuracy: 89%</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
