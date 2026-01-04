import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowLeft, 
  Bell, 
  TrendingUp, 
  TrendingDown,
  Users, 
  AlertTriangle, 
  Activity,
  MapPin,
  FileText,
  Download,
  Calendar
} from "lucide-react";

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const districtData = [
    { name: "Rampur", highRisk: 12, total: 145, referrals: 8, status: "critical" },
    { name: "Shivpur", highRisk: 8, total: 98, referrals: 5, status: "warning" },
    { name: "Madhavpur", highRisk: 5, total: 122, referrals: 3, status: "good" },
    { name: "Ganeshpur", highRisk: 15, total: 167, referrals: 11, status: "critical" }
  ];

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
                <h1 className="font-semibold text-gray-900">Health Program Dashboard</h1>
                <p className="text-sm text-gray-600">District: Kushinagar • UP</p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Date Range Selector */}
        <Card className="p-3 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span>Jan 1 - Jan 4, 2026</span>
            </div>
            <Button size="sm" variant="outline">
              Change Period
            </Button>
          </div>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-white">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Total Patients</p>
                <p className="text-2xl font-semibold text-gray-900">532</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-green-600">+12%</span>
                  <span className="text-gray-500">vs last week</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">High Risk Cases</p>
                <p className="text-2xl font-semibold text-gray-900">40</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className="w-3 h-3 text-red-600" />
                  <span className="text-red-600">+8%</span>
                  <span className="text-gray-500">vs last week</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Referrals Made</p>
                <p className="text-2xl font-semibold text-gray-900">27</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingDown className="w-3 h-3 text-green-600" />
                  <span className="text-green-600">-5%</span>
                  <span className="text-gray-500">vs last week</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-gray-600">ASHA Workers</p>
                <p className="text-2xl font-semibold text-gray-900">24</p>
                <div className="flex items-center gap-1 text-xs">
                  <Activity className="w-3 h-3 text-teal-600" />
                  <span className="text-teal-600">Active</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-teal-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="areas">By Area</TabsTrigger>
            <TabsTrigger value="outcomes">Outcomes</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-4">
            {/* High-Risk Pregnancy Stats */}
            <Card className="p-4 bg-white">
              <h3 className="font-medium text-gray-900 mb-4">High-Risk Pregnancy Statistics</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Hypertension</span>
                    <span className="font-medium">15 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '38%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Gestational Diabetes</span>
                    <span className="font-medium">8 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Anemia (Severe)</span>
                    <span className="font-medium">12 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Multiple Conditions</span>
                    <span className="font-medium">5 cases</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-700 h-2 rounded-full" style={{ width: '12%' }}></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* NCD Management */}
            <Card className="p-4 bg-white">
              <h3 className="font-medium text-gray-900 mb-4">NCD Management</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-semibold text-blue-900">142</p>
                  <p className="text-sm text-blue-700">Diabetes</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-2xl font-semibold text-red-900">186</p>
                  <p className="text-sm text-red-700">Hypertension</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-semibold text-purple-900">64</p>
                  <p className="text-sm text-purple-700">Both</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-2xl font-semibold text-green-900">89%</p>
                  <p className="text-sm text-green-700">On Treatment</p>
                </div>
              </div>
            </Card>

            {/* AI Performance */}
            <Card className="p-4 bg-gradient-to-br from-teal-50 to-blue-50">
              <h3 className="font-medium text-gray-900 mb-3">AI System Performance</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Risk Predictions Made</span>
                  <span className="font-medium">532</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Accuracy Rate</span>
                  <span className="font-medium text-green-600">89.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Early Warnings Issued</span>
                  <span className="font-medium">43</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">False Positives</span>
                  <span className="font-medium">12 (2.3%)</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="areas" className="space-y-3 mt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-900">Block-wise Health Data</h3>
              <Button size="sm" variant="outline">
                <MapPin className="w-4 h-4 mr-1" />
                Map View
              </Button>
            </div>

            {districtData.map((area) => {
              const riskPercentage = (area.highRisk / area.total) * 100;
              const statusColors = {
                critical: "border-red-300 bg-red-50",
                warning: "border-amber-300 bg-amber-50",
                good: "border-green-300 bg-green-50"
              };

              return (
                <Card 
                  key={area.name}
                  className={`p-4 border-2 ${statusColors[area.status as keyof typeof statusColors]}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{area.name} Block</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {area.total} patients • {area.referrals} referrals
                        </p>
                      </div>
                      <Badge 
                        className={
                          area.status === 'critical' ? 'bg-red-600 text-white' :
                          area.status === 'warning' ? 'bg-amber-600 text-white' :
                          'bg-green-600 text-white'
                        }
                      >
                        {area.highRisk} High Risk
                      </Badge>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Risk Level</span>
                        <span className="font-medium">{riskPercentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            area.status === 'critical' ? 'bg-red-600' :
                            area.status === 'warning' ? 'bg-amber-600' :
                            'bg-green-600'
                          }`}
                          style={{ width: `${riskPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="outcomes" className="space-y-4 mt-4">
            {/* Referral Outcomes */}
            <Card className="p-4 bg-white">
              <h3 className="font-medium text-gray-900 mb-4">Referral & Outcome Tracking</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Total Referrals (This Month)</span>
                  <span className="font-semibold">82</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Successfully Completed</span>
                  <span className="font-semibold text-green-700">68 (83%)</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                  <span className="text-sm text-gray-700">Pending Follow-up</span>
                  <span className="font-semibold text-amber-700">10 (12%)</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span className="text-sm text-gray-700">Lost to Follow-up</span>
                  <span className="font-semibold text-red-700">4 (5%)</span>
                </div>
              </div>
            </Card>

            {/* Positive Outcomes */}
            <Card className="p-4 bg-white">
              <h3 className="font-medium text-gray-900 mb-4">Positive Health Outcomes</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Safe Deliveries</p>
                    <p className="text-gray-600">42 institutional deliveries with no complications</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Activity className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">NCD Control Rate</p>
                    <p className="text-gray-600">78% of NCD patients showing improved vitals</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Early Detection</p>
                    <p className="text-gray-600">15 high-risk cases identified before complications</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Challenges */}
            <Card className="p-4 bg-amber-50 border-amber-200">
              <h3 className="font-medium text-amber-900 mb-3">Areas Needing Attention</h3>
              <ul className="space-y-2 text-sm text-amber-800">
                <li>• Ganeshpur block showing higher risk cases - need more ASHA support</li>
                <li>• 10 pregnant women missed routine checkups this week</li>
                <li>• Mobile connectivity issues in 3 villages affecting telemedicine</li>
              </ul>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Export Reports */}
        <Button className="w-full h-12 bg-teal-600 hover:bg-teal-700" variant="default">
          <Download className="w-4 h-4 mr-2" />
          Export Monthly Report (PDF)
        </Button>
      </div>
    </div>
  );
}
